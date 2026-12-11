import { useEffect, useMemo, useRef, useState } from 'react';
import { Chessboard } from 'react-chessboard';
import { themeOf } from './books.js';
import { ensureOnlinePlayer } from './firebase.js';
import { useChessboardTaps } from './useChessboardTaps.js';
import {
  chessPosition, findOpponent, playOnlineMove, presenceCount,
  resignOnlineGame, updateTicket, watchGame, watchTicket,
} from './onlineChess.js';

const PROMOTION = { q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight' };

function MatchBoard({ match, uid, gameId, settings, onEnd }) {
  const chess = useMemo(() => {
    try { return chessPosition(match); } catch { return null; }
  }, [match]);
  const [selected, setSelected] = useState(null);
  const [promotion, setPromotion] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const theme = themeOf(settings);
  const isWhite = match.white === uid;
  let result = '';
  if (!chess) result = 'The game stopped because a move was invalid.';
  else if (match.resignedBy) result = match.resignedBy === uid ? 'You resigned.' : 'Your opponent resigned. You win!';
  else if (chess.isCheckmate()) result = match.turn === uid ? 'Checkmate. Your opponent wins.' : 'Checkmate. You win!';
  else if (chess.isDraw()) result = 'Draw.';
  const myTurn = !result && match.turn === uid;
  const canMove = myTurn && !busy && !promotion;

  async function sendMove(move) {
    setPromotion(null);
    setSelected(null);
    setBusy(true);
    setError('');
    try { await playOnlineMove(gameId, uid, match.ply, move); }
    catch { setError('Move could not be sent. Try again.'); }
    finally { setBusy(false); }
  }

  function tryMove(from, to) {
    if (!canMove || !to) return false;
    const moves = chess.moves({ square: from, verbose: true }).filter((move) => move.to === to);
    if (!moves.length) return false;
    if (moves[0].promotion) setPromotion(moves);
    else void sendMove(moves[0]);
    return false; // Use the position acknowledged by Firestore.
  }

  function selectSquare(square) {
    if (!canMove) return;
    if (selected && chess.moves({ square: selected, verbose: true }).some((move) => move.to === square)) {
      tryMove(selected, square);
      return;
    }
    setSelected(chess.get(square)?.color === chess.turn() && selected !== square ? square : null);
  }
  const { onSquareClick, touchHandlers } = useChessboardTaps(selectSquare);

  async function resign() {
    setBusy(true);
    setError('');
    try { await resignOnlineGame(gameId, uid); }
    catch { setError('Resignation could not be sent. Try again.'); }
    finally { setBusy(false); }
  }

  return (
    <>
      <p className="online-status" role="status">
        {result || (busy ? 'Sending your move…' : `${myTurn ? 'Your turn' : 'Opponent’s turn'} · You play ${isWhite ? 'White' : 'Black'}`)}
      </p>
      {chess && (
        <div className="online-board" {...touchHandlers}>
          <Chessboard options={{
            id: 'online-board',
            position: chess.fen(),
            boardOrientation: isWhite ? 'white' : 'black',
            onSquareClick,
            onPieceDrop: ({ sourceSquare, targetSquare }) => tryMove(sourceSquare, targetSquare),
            allowDragging: canMove,
            canDragPiece: ({ piece }) => piece.pieceType[0] === chess.turn(),
            showNotation: settings.coords,
            showAnimations: settings.animation,
            darkSquareStyle: { backgroundColor: theme.dark },
            lightSquareStyle: { backgroundColor: theme.light },
            squareStyles: selected ? { [selected]: { boxShadow: 'inset 0 0 0 4px #81b64c' } } : {},
          }} />
        </div>
      )}
      {promotion && (
        <div className="online-actions" role="group" aria-label="Pawn promotion">
          {promotion.map((move) => (
            <button key={move.promotion} onClick={() => sendMove(move)}>{PROMOTION[move.promotion]}</button>
          ))}
          <button onClick={() => setPromotion(null)}>Cancel</button>
        </div>
      )}
      {error && <p role="alert">{error}</p>}
      <div className="online-actions">
        {result ? <button onClick={onEnd}>Find another opponent</button> :
          <button disabled={busy} onClick={resign}>Resign</button>}
      </div>
    </>
  );
}

export default function OnlineGame({ settings, onHome }) {
  const [uid, setUid] = useState(null);
  const [ticket, setTicket] = useState(undefined);
  const [match, setMatch] = useState(null);
  const [count, setCount] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const mounted = useRef(false);
  const matchId = ticket?.matchId;

  useEffect(() => {
    mounted.current = true;
    let current = true;
    let unsubscribe;
    let timer;
    const reportError = () => {
      if (current) setError('Online chess is temporarily unavailable.');
    };
    ensureOnlinePlayer().then(async (player) => {
      if (!current) return;
      const heartbeat = async () => {
        await updateTicket(player.uid);
        const online = await presenceCount();
        if (current) setCount(online);
      };
      await heartbeat();
      if (!current) return;
      setUid(player.uid);
      unsubscribe = watchTicket(player.uid, setTicket, reportError);
      timer = setInterval(() => heartbeat().catch(reportError), 20000);
    }).catch(reportError);
    return () => {
      mounted.current = false;
      current = false;
      unsubscribe?.();
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!uid || !ticket?.waitingAt || matchId) return;
    let busyFinding = false;
    let active = true;
    const search = async () => {
      if (busyFinding) return;
      busyFinding = true;
      try { await findOpponent(uid); }
      catch { if (active) setError('Could not find a match yet. Retrying…'); }
      finally { busyFinding = false; }
    };
    void search();
    const timer = setInterval(search, 4000);
    return () => { active = false; clearInterval(timer); };
  }, [uid, ticket?.waitingAt, matchId]);

  useEffect(() => {
    if (!matchId) return;
    return watchGame(matchId, (game) => setMatch({ id: matchId, game }),
      () => setError('The game connection was interrupted.'));
  }, [matchId]);

  async function changeTicket(action) {
    if (!uid) return;
    setBusy(true);
    setError('');
    try { await updateTicket(uid, action); }
    catch { if (mounted.current) setError('Could not update matchmaking. Try again.'); }
    finally { if (mounted.current) setBusy(false); }
  }

  function goHome() {
    if (uid) void updateTicket(uid, 'leave').catch(() => {});
    onHome();
  }

  return (
    <main className="online-game">
      <header>
        <button className="home-btn" onClick={goHome}>← Home</button>
        <h1>Play Online</h1>
      </header>
      <p className="online-status">{count === null ? 'Checking who’s online…' : `${count} online in matchmaking`}</p>
      {error && <p role="alert">{error}</p>}
      {matchId ? (
        match?.id === matchId && match.game
          ? <MatchBoard key={matchId} match={match.game} uid={uid} gameId={matchId} settings={settings} onEnd={() => changeTicket('next-game')} />
          : <p role="status">Opening your game…</p>
      ) : (
        <div className="online-actions">
          {ticket?.waitingAt ? (
            <>
              <p role="status">Waiting for a random opponent…</p>
              <button disabled={busy} onClick={() => changeTicket('cancel')}>Cancel search</button>
            </>
          ) : (
            <button disabled={!uid || busy} onClick={() => changeTicket('find-game')}>Find an opponent</button>
          )}
        </div>
      )}
    </main>
  );
}
