// Thin wrapper around the open-source Stockfish 19 (WASM build) running in a Web Worker.
// All requests are queued so analysis and engine moves never overlap.

const ENGINE_URL = `${import.meta.env.BASE_URL}stockfish/stockfish-19-lite-single.js`;

// Engine strength presets used by lessons ("level" 0 = weakest).
export const LEVELS = [
  { skill: 0, depth: 1, label: 'Beginner' },
  { skill: 3, depth: 3, label: 'Novice' },
  { skill: 8, depth: 6, label: 'Club' },
  { skill: 14, depth: 10, label: 'Strong' },
  { skill: 20, depth: 14, label: 'Max' },
];

class Engine {
  constructor() {
    this.listeners = new Set();
    this.queue = Promise.resolve();
    this.start();
  }

  // (Re)start the worker. If Stockfish ever crashes (e.g. on an impossible position),
  // every waiting request gets '__crash__' instead of hanging, and a fresh engine starts.
  start() {
    this.worker?.terminate();
    this.worker = new Worker(ENGINE_URL);
    this.worker.onmessage = (e) => {
      const line = typeof e.data === 'string' ? e.data : '';
      this.listeners.forEach((fn) => fn(line));
    };
    this.worker.onerror = () => {
      this.listeners.forEach((fn) => fn('__crash__'));
      this.start();
    };
    this.ready = this.send('uci', (l) => l === 'uciok').then(() => this.isReady());
  }

  // Send a command; resolve when a line satisfies `done` (or immediately if no `done`).
  send(cmd, done) {
    return new Promise((resolve) => {
      if (!done) {
        this.worker.postMessage(cmd);
        resolve();
        return;
      }
      const fn = (line) => {
        if (line === '__crash__' || done(line)) {
          this.listeners.delete(fn);
          resolve(line);
        }
      };
      this.listeners.add(fn);
      this.worker.postMessage(cmd);
    });
  }

  isReady() {
    return this.send('isready', (l) => l === 'readyok');
  }

  // Run one search. Returns { bestMove, scoreWhite, mateWhite, pv }.
  // scoreWhite: centipawns from White's point of view. mateWhite: +N White mates in N, -N Black mates.
  search(fen, { depth = 12, skill = 20 } = {}) {
    const job = async () => {
      await this.ready;
      const whiteToMove = fen.split(' ')[1] === 'w';
      let last = { score: 0, mate: null, pv: [] };
      const onInfo = (line) => {
        if (!line.startsWith('info') || !line.includes(' pv ')) return;
        const cp = line.match(/score cp (-?\d+)/);
        const mate = line.match(/score mate (-?\d+)/);
        const pv = line.split(' pv ')[1].trim().split(' ');
        last = {
          score: cp ? parseInt(cp[1], 10) : mate ? (parseInt(mate[1], 10) > 0 ? 100000 : -100000) : last.score,
          mate: mate ? parseInt(mate[1], 10) : null,
          pv,
        };
      };
      this.listeners.add(onInfo);
      await this.send(`setoption name Skill Level value ${skill}`);
      await this.send('ucinewgame');
      await this.isReady();
      await this.send(`position fen ${fen}`);
      const bestLine = await this.send(`go depth ${depth}`, (l) => l.startsWith('bestmove'));
      this.listeners.delete(onInfo);
      if (bestLine === '__crash__') return { bestMove: null, scoreWhite: 0, mateWhite: null, pv: [] };
      const bestMove = bestLine.split(' ')[1];
      const sign = whiteToMove ? 1 : -1;
      return {
        bestMove: bestMove && bestMove !== '(none)' ? bestMove : null,
        scoreWhite: last.score * sign,
        mateWhite: last.mate === null ? null : last.mate * sign,
        pv: last.pv,
      };
    };
    const result = this.queue.then(job, job);
    this.queue = result.catch(() => {});
    return result;
  }

  // Full-strength analysis of a position.
  analyze(fen, depth = 12) {
    return this.search(fen, { depth, skill: 20 });
  }

  // Pick a move for the computer opponent at a given level.
  async playMove(fen, level = 0) {
    const L = LEVELS[Math.max(0, Math.min(LEVELS.length - 1, level))];
    const r = await this.search(fen, { depth: L.depth, skill: L.skill });
    return r.bestMove;
  }
}

let instance = null;
export function getEngine() {
  if (!instance) instance = new Engine();
  return instance;
}
