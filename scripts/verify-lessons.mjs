// Checks every lesson: FEN is legal, solutions are legal moves, mate puzzles really have a mate in one.
import { Chess } from 'chess.js';
import { allLessons } from '../src/lessons.js';

let failures = 0;
const fail = (l, msg) => {
  failures++;
  console.log(`FAIL ${l.chapterId}/${l.id}: ${msg}`);
};

const uci = (m) => ({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });

for (const l of allLessons()) {
  let g;
  try {
    g = new Chess(l.fen);
  } catch (e) {
    fail(l, `bad FEN: ${e.message}`);
    continue;
  }
  const side = l.playerColor === 'black' ? 'b' : 'w';
  // Illegal position: the side that is NOT to move is in check (Stockfish crashes on these).
  {
    const parts = l.fen.split(' ');
    parts[1] = parts[1] === 'w' ? 'b' : 'w';
    parts[3] = '-';
    try {
      if (new Chess(parts.join(' ')).inCheck()) fail(l, 'illegal position: the side that just moved is in check');
    } catch {
      /* chess.js may refuse the flipped FEN; ignore */
    }
  }
  // In puzzles the player always moves first; in games Stockfish may open.
  if (g.turn() !== side && l.type === 'puzzle') fail(l, 'player is not the side to move');
  if (l.goal === 'build') {
    for (const b of l.build) if (!/^[a-h][1-8]$/.test(b.square) || !/^[wb][pnbrqk]$/.test(b.piece)) fail(l, `bad build entry ${JSON.stringify(b)}`);
  }
  if (g.isGameOver()) fail(l, 'position is already over');

  if (l.type === 'puzzle' && l.goal === 'line') {
    for (const m of l.solution) {
      try {
        g.move(uci(m));
      } catch {
        fail(l, `illegal solution move ${m}`);
        break;
      }
    }
  }
  if (l.type === 'puzzle' && l.goal === 'line' && l.notes && l.notes.length !== l.solution.length) {
    fail(l, `notes has ${l.notes.length} entries but solution has ${l.solution.length}`);
  }
  if (l.type === 'puzzle' && l.goal === 'any') {
    const check = (list, what) => {
      for (const m of Object.keys(list || {})) {
        try {
          new Chess(l.fen).move(uci(m));
        } catch {
          fail(l, `illegal ${what} move ${m}`);
        }
      }
    };
    check(l.accept, 'accepted');
    check(l.wrong, 'wrong-answer');
    for (const m of Object.keys(l.wrong || {})) {
      const t = new Chess(l.fen);
      try { t.move(uci(m)); } catch { continue; }
      const mateNext = t.moves({ verbose: true }).filter((r) => { const u = new Chess(t.fen()); u.move(r); return u.isCheckmate(); });
      if (mateNext.length) console.log(`     note: wrong move ${m} allows mate (${mateNext.map((r) => r.san).join(', ')})`);
    }
    for (const m of Object.keys(l.accept)) {
      const t = new Chess(l.fen);
      t.move(uci(m));
      const mateNext = t.moves({ verbose: true }).some((r) => { const u = new Chess(t.fen()); u.move(r); return u.isCheckmate(); });
      if (mateNext) fail(l, `accepted move ${m} allows a mate in one!`);
    }
  }
  if (l.type === 'puzzle' && l.goal === 'mate') {
    const mates = g.moves({ verbose: true }).filter((m) => {
      const t = new Chess(l.fen);
      t.move(m);
      return t.isCheckmate();
    });
    if (mates.length === 0) fail(l, 'no mate in one exists');
    else console.log(`ok   ${l.chapterId}/${l.id}: mates = ${mates.map((m) => m.san).join(', ')}`);
    continue;
  }
  console.log(`ok   ${l.chapterId}/${l.id}`);
}
console.log(failures ? `\n${failures} problem(s)` : '\nAll lessons valid.');
process.exit(failures ? 1 : 0);
