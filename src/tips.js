// Opening-principle coaching (Chapter 2 ideas: center, develop, castle).
// Called after each of the player's moves in play mode. Returns tips in priority order;
// the app shows only the first tip it has not given yet this game.
// All texts live in TIPS so `npm run voices` can pre-record them in Mira's voice.

export const TIPS = {
  castled: 'Nice, you castled! Your king is safe and your rook is joining the game.',
  'early-queen':
    'Careful with the early queen moves. Your opponent can attack her with knights and bishops and gain time. Develop your minor pieces first.',
  'knight-rim': 'A knight on the rim is dim! On the edge it controls only half as many squares. Knights love the center.',
  'f-pawn': "Moving the f-pawn early weakens the diagonal to your own king. Remember the Fool's Mate?",
  'edge-pawn': 'Edge pawn moves do not help much in the opening. Focus on the center pawns and developing pieces.',
  'same-piece': 'You moved the same piece twice in the opening. Usually it is better to bring out a new piece each move.',
  'king-walk': 'Moving your king by hand loses the right to castle. Try to castle instead!',
  'castle-late': 'You have not castled yet. Get your king to safety soon. Center, develop, castle!',
  develop: 'Six moves in and most of your knights and bishops are still at home. Bring them out!',
};

const tip = (id) => ({ id, text: TIPS[id] });

export function openingTips(game, move, playerColor) {
  const hist = game.history({ verbose: true });
  const mine = hist.filter((m) => m.color === playerColor);
  const n = mine.length; // how many moves the player has made, including this one
  if (n > 12) return [];
  const tips = [];
  const file = move.to[0];
  const isCastle = move.san.startsWith('O-O');

  if (isCastle) return [tip('castled')];
  if (move.piece === 'q' && n <= 4 && !move.captured) tips.push(tip('early-queen'));
  if (move.piece === 'n' && (file === 'a' || file === 'h')) tips.push(tip('knight-rim'));
  if (move.piece === 'p' && move.from[0] === 'f' && n <= 6) tips.push(tip('f-pawn'));
  if (move.piece === 'p' && (file === 'a' || file === 'h') && n <= 5) tips.push(tip('edge-pawn'));
  if (move.piece !== 'p' && move.piece !== 'k' && !move.captured && n <= 8) {
    if (mine.slice(0, -1).some((m) => m.to === move.from)) tips.push(tip('same-piece'));
  }
  if (move.piece === 'k' && n <= 12) tips.push(tip('king-walk'));
  if (n >= 9) {
    const castled = mine.some((m) => m.san.startsWith('O-O'));
    const rights = game.getCastlingRights(playerColor);
    if (!castled && rights && (rights.k || rights.q)) tips.push(tip('castle-late'));
  }
  if (n === 6) {
    const home = playerColor === 'w' ? ['b1', 'g1', 'c1', 'f1'] : ['b8', 'g8', 'c8', 'f8'];
    const stillHome = home.filter((sq) => {
      const p = game.get(sq);
      return p && p.color === playerColor && (p.type === 'n' || p.type === 'b');
    });
    if (stillHome.length >= 3) tips.push(tip('develop'));
  }
  return tips;
}
