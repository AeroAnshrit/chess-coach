import { useRef, useState } from 'react';
import { Chess, DEFAULT_POSITION } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { useChessboardTaps } from './useChessboardTaps.js';
import { themeOf } from './books.js';

const INITIAL_POSITION = { fen: DEFAULT_POSITION, turn: 'w', check: false, result: null, move: null };
const PROMOTION_PIECES = { q: 'Queen', r: 'Rook', b: 'Bishop', n: 'Knight' };
const sideName = (color) => (color === 'w' ? 'White' : 'Black');

export default function FriendGame({ settings, onHome }) {
  const gameRef = useRef(null);
  if (gameRef.current === null) gameRef.current = new Chess();

  const [position, setPosition] = useState(INITIAL_POSITION);
  const [selection, setSelection] = useState(null);
  const [promotion, setPromotion] = useState(null);
  const theme = themeOf(settings);
  const canMove = !position.result && !promotion;

  const playMove = (move) => {
    const game = gameRef.current;
    game.move(move);
    const turn = game.turn();
    let result = null;
    if (game.isCheckmate()) result = `${sideName(move.color)} wins by checkmate.`;
    else if (game.isStalemate()) result = 'Draw by stalemate.';
    else if (game.isDraw()) result = 'The game is a draw.';

    setPosition({ fen: game.fen(), turn, check: game.inCheck(), result, move });
    setSelection(null);
    setPromotion(null);
  };

  const tryMove = (from, to) => {
    if (!canMove || !to) return false;
    const moves = gameRef.current.moves({ square: from, verbose: true }).filter((move) => move.to === to);
    if (!moves.length) return false;
    if (moves[0].promotion) {
      setPromotion(moves);
      setSelection(null);
      return false;
    }
    playMove(moves[0]);
    return true;
  };

  const selectSquare = (square) => {
    if (!canMove) return;
    if (selection?.moves.some((move) => move.to === square)) {
      tryMove(selection.square, square);
      return;
    }

    const game = gameRef.current;
    if (selection?.square === square || game.get(square)?.color !== game.turn()) {
      setSelection(null);
      return;
    }
    setSelection({ square, moves: game.moves({ square, verbose: true }) });
  };

  const { onSquareClick, touchHandlers } = useChessboardTaps(selectSquare);

  const reset = () => {
    gameRef.current.reset();
    setPosition(INITIAL_POSITION);
    setSelection(null);
    setPromotion(null);
  };

  const squareStyles = {};
  if (position.move) {
    for (const square of [position.move.from, position.move.to]) {
      squareStyles[square] = { backgroundColor: 'rgba(255,255,0,0.35)' };
    }
  }
  if (selection) {
    squareStyles[selection.square] = { backgroundColor: 'rgba(20,85,30,0.5)' };
    if (settings.legalDots) {
      for (const move of selection.moves) {
        squareStyles[move.to] = {
          ...squareStyles[move.to],
          backgroundImage: move.captured
            ? 'radial-gradient(transparent 58%, rgba(0,0,0,0.25) 60%)'
            : 'radial-gradient(rgba(0,0,0,0.22) 22%, transparent 24%)',
        };
      }
    }
  }

  return (
    <main className="friend-game">
      <header className="friend-header">
        <button className="home-btn" onClick={onHome}>← Home</button>
        <h1>Play a Friend</h1>
        <button className="home-btn" onClick={reset}>New game</button>
      </header>
      <p className="friend-status" role="status">
        {position.result || (promotion ? `${sideName(position.turn)} chooses a promotion piece.` :
          `${sideName(position.turn)} to move${position.check ? ' · Check' : ''}`)}
      </p>
      <div className="friend-board" {...touchHandlers}>
        <Chessboard
          options={{
            id: 'friend-board',
            position: position.fen,
            onPieceDrop: ({ sourceSquare, targetSquare }) => tryMove(sourceSquare, targetSquare),
            onSquareClick,
            allowDragging: canMove,
            canDragPiece: ({ piece }) => piece.pieceType[0] === position.turn,
            squareStyles,
            animationDurationInMs: settings.animation ? 200 : 0,
            showAnimations: settings.animation,
            showNotation: settings.coords,
            darkSquareStyle: { backgroundColor: theme.dark },
            lightSquareStyle: { backgroundColor: theme.light },
            darkSquareNotationStyle: { color: theme.light },
            lightSquareNotationStyle: { color: theme.dark },
          }}
        />
      </div>
      {promotion && (
        <div className="friend-promotion" role="group" aria-label="Pawn promotion">
          {promotion.map((move) => (
            <button className="home-btn" key={move.promotion} onClick={() => playMove(move)}>
              {PROMOTION_PIECES[move.promotion]}
            </button>
          ))}
          <button className="home-btn" onClick={() => setPromotion(null)}>Cancel</button>
        </div>
      )}
    </main>
  );
}
