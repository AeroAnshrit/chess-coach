// Stockfish from the command line, for checking lesson positions.
//   node scripts/sf-analyze.mjs "<fen>" ["<fen>" ...] [--depth 18]
// Prints the best move, the score (mate in N or centipawns, from the side to move) and the main line.
import { spawn } from 'node:child_process';
import { Chess } from 'chess.js';

const args = process.argv.slice(2);
const di = args.indexOf('--depth');
const depth = di >= 0 ? Number(args.splice(di, 2)[1]) : 18;

export function analyze(fen, d = depth) {
  return new Promise((resolve) => {
    const sf = spawn(process.execPath, ['node_modules/stockfish/bin/stockfish-19-lite-single.js']);
    let buf = '';
    let last = '';
    sf.stdout.on('data', (chunk) => {
      buf += chunk;
      const lines = buf.split('\n');
      buf = lines.pop();
      for (const l of lines) {
        if (l.startsWith('info') && l.includes(' pv ')) last = l;
        if (l.startsWith('bestmove')) {
          sf.kill();
          const mate = last.match(/score mate (-?\d+)/);
          const cp = last.match(/score cp (-?\d+)/);
          const pv = last.split(' pv ')[1].trim().split(' ');
          const g = new Chess(fen);
          const san = [];
          for (const m of pv.slice(0, 8)) {
            try {
              san.push(g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] }).san);
            } catch {
              break;
            }
          }
          resolve({ best: l.split(' ')[1], score: mate ? `#${mate[1]}` : `${cp[1]}cp`, line: san.join(' ') });
        }
      }
    });
    sf.stdin.write(`uci\nposition fen ${fen}\ngo depth ${d}\n`);
  });
}

// Only act as a command-line tool when run directly (not when imported by another script).
if (args.length && (process.argv[1] || '').split(String.fromCharCode(92)).join('/').endsWith('scripts/sf-analyze.mjs')) {
  for (const fen of args) {
    const r = await analyze(fen);
    console.log(`${r.score.padEnd(8)} ${r.line}   [${fen}]`);
  }
}
