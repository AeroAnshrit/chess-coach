import { Chess } from 'chess.js';
import {
  collection, doc, getCountFromServer, getDocs, limit, onSnapshot,
  query, runTransaction, serverTimestamp, Timestamp, where,
} from 'firebase/firestore';
import { firestore } from './firebase.js';

const tickets = collection(firestore, 'onlineChessTickets');
const games = collection(firestore, 'onlineChessGames');
const ticketRef = (uid) => doc(tickets, uid);
const liveSince = () => Timestamp.fromMillis(Date.now() - 60000);
const fresh = (ticket) => ticket?.waitingAt?.toMillis() >= Date.now() - 60000;

export function presenceCount() {
  return getCountFromServer(query(tickets, where('seenAt', '>=', liveSince())))
    .then((snapshot) => snapshot.data().count);
}

export function watchTicket(uid, onChange, onError) {
  return onSnapshot(ticketRef(uid), (snapshot) => onChange(snapshot.data()), onError);
}

export function watchGame(gameId, onChange, onError) {
  return onSnapshot(doc(games, gameId), (snapshot) => onChange(snapshot.data()), onError);
}

export function updateTicket(uid, action = 'heartbeat') {
  return runTransaction(firestore, async (transaction) => {
    const ref = ticketRef(uid);
    const previous = (await transaction.get(ref)).data();
    let matchId = previous?.matchId ?? null;
    let waitingAt = previous?.waitingAt ? serverTimestamp() : null;
    if (action === 'find-game') waitingAt = matchId ? null : serverTimestamp();
    if (action === 'cancel') waitingAt = null;
    if (action === 'next-game') {
      matchId = null;
      waitingAt = serverTimestamp();
    }
    if (action === 'leave') waitingAt = null;
    transaction.set(ref, { matchId, waitingAt, seenAt: action === 'leave' ? null : serverTimestamp() });
  });
}

export async function findOpponent(uid) {
  const available = await getDocs(query(tickets, where('waitingAt', '>=', liveSince()), limit(12)));
  const options = available.docs.filter((entry) => entry.id !== uid);
  if (!options.length) return;
  const opponent = options[Math.floor(Math.random() * options.length)].ref;
  const player = ticketRef(uid);
  const gameRef = doc(games);
  const white = Math.random() < 0.5 ? uid : opponent.id;
  const black = white === uid ? opponent.id : uid;

  await runTransaction(firestore, async (transaction) => {
    const [myTicket, theirTicket] = await Promise.all([transaction.get(player), transaction.get(opponent)]);
    if (!fresh(myTicket.data()) || !fresh(theirTicket.data())) return;
    transaction.set(gameRef, { white, black, turn: white, moves: {}, ply: 0, resignedBy: null });
    for (const entry of [player, opponent]) {
      transaction.update(entry, { matchId: gameRef.id, waitingAt: null });
    }
  });
}

export function chessPosition(match) {
  const chess = new Chess();
  for (let ply = 0; ply < match.ply; ply++) {
    const move = match.moves[ply];
    chess.move({ from: move.slice(0, 2), to: move.slice(2, 4), promotion: move[4] });
  }
  return chess;
}

export function playOnlineMove(gameId, uid, ply, move) {
  return runTransaction(firestore, async (transaction) => {
    const ref = doc(games, gameId);
    const match = (await transaction.get(ref)).data();
    if (!match || match.resignedBy || match.turn !== uid || match.ply !== ply) {
      throw new Error('The position changed. Try again.');
    }
    const chess = chessPosition(match);
    if (chess.isGameOver()) throw new Error('The game is over.');
    chess.move(move);
    const uci = move.from + move.to + (move.promotion || '');
    transaction.update(ref, {
      [`moves.${ply}`]: uci,
      ply: ply + 1,
      turn: uid === match.white ? match.black : match.white,
    });
  });
}

export function resignOnlineGame(gameId, uid) {
  return runTransaction(firestore, async (transaction) => {
    const ref = doc(games, gameId);
    const match = (await transaction.get(ref)).data();
    if (match && !match.resignedBy) transaction.update(ref, { resignedBy: uid });
  });
}
