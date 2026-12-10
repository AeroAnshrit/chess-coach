// Everything Mira says that is not lesson text. Each line is pre-recorded by `npm run voices`
// (AI voice), so keep them short and fixed: move names go in the on-screen text, not in speech.

export const REACTIONS = {
  best: ['Best move!', 'Excellent! That is the best move.', 'Perfect!', 'Yes! Just like a grandmaster.'],
  good: ['Good move.', 'Nice, that works.', 'Solid move.'],
  inacc: ['Hmm, that is an inaccuracy. There was something better.', 'Not the best. Look at the green arrow.'],
  mistake: ['That is a mistake. Look at the green arrow.', 'Oops, a mistake. The arrow shows a better move.'],
  blunder: ['Oh no, that is a blunder!', 'Ouch! That is a blunder. Look at the arrow.'],
  correct: ['Correct!', 'Yes, that is right!', 'Well done!'],
  tryAgain: ['That is not it. Try again!', 'Not quite. Give it another try!'],
  notMate: ['That is not checkmate. The king can still escape. Try again!'],
  alternative: [
    'That is a good alternative, but there is an even stronger move. Try to find it!',
    'Not bad at all! But there is something better here. Try again.',
  ],
  lineAlternative: ['That move is fine too, but in this drill we are learning the main line. Try again!'],
  incorrect: [
    'That move is incorrect. Read what your opponent can do, then try again.',
    'Careful! That move has a problem. Read why, and try again.',
  ],
  allowsMate: ['No! That move allows checkmate. Try again.'],
  losesMaterial: ['That move loses material. Read why, then try again.'],
  build: ['Building block in place!', 'Another block in place. Keep going!'],
  nextSoon: ['Great job! On to the next lesson.', 'Lesson complete! Let us keep going.'],
  hintPiece: ['Look at the highlighted piece. What can it do?', 'Here is a clue: use the highlighted piece.'],
  hintArrow: ['Follow the arrow.', 'Here is the move. Follow the arrow.'],
};

// Fixed messages shown on screen AND spoken word for word.
export const MESSAGES = {
  checkmate: 'Checkmate! You win!',
  gotMated: 'You got checkmated. Press Retry, or take back a few moves and look for a better plan.',
  stalemate:
    'Stalemate! The king is not in check but has no legal move, so the game is a draw. When you are winning, always leave the enemy king a square to move to until you can deliver mate.',
  repetition: 'Draw by repetition: the same position happened three times.',
  insufficient: 'Draw: neither side has enough pieces left to checkmate.',
  fifty: 'Draw by the fifty-move rule.',
  resigns: 'Stockfish resigns! It is hopelessly lost. A resignation is a win for you!',
  takeBack: 'Took back your last move. Try something better!',
  freePlay: 'New game! I will grade every move you make, and warn you when something is hanging. Good luck!',
  freePlayHint: 'Look for checks, captures and threats first.',
  freePlayWin: 'You won the game! Well played. Try a stronger level next.',
};

export function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}
