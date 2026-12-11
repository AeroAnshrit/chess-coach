import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { Chessboard } from 'react-chessboard';
import { useChessboardTaps } from './useChessboardTaps.js';
import { COURSES, allLessons } from './lessons.js';
import { getEngine, LEVELS } from './engine.js';
import { speak, stopSpeaking, listVoices, onVoicesReady, COACHES } from './voice.js';
import { REACTIONS, MESSAGES, pick } from './phrases.js';
import { openingTips } from './tips.js';
import { DEFAULT_SETTINGS, themeOf, CHESSLY_LINKS } from './books.js';

const PIECE_NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
const SILENT_KINDS = new Set(['engine']);
import './App.css';

const LESSONS_BY_BOOK = Object.fromEntries(Object.keys(COURSES).map((b) => [b, allLessons(b)]));

const toUci = (m) => m.from + m.to + (m.promotion || '');
const sameMove = (a, b) => a.slice(0, 4) === b.slice(0, 4) && (a[4] || 'q') === (b[4] || 'q');
const clampEval = (r) => (r.mateWhite !== null ? (r.mateWhite > 0 ? 1500 : -1500) : Math.max(-1500, Math.min(1500, r.scoreWhite)));
const fmtEval = (r) => {
  if (!r) return '0.0';
  if (r.mateWhite !== null) return `M${Math.abs(r.mateWhite)}`;
  const v = r.scoreWhite / 100;
  return (v > 0 ? '+' : '') + v.toFixed(1);
};

// Stockfish 19 scores are win-probability-normalized (not "pawns"), so the coach talks in
// winning chances. Same logistic curve Lichess uses for its accuracy model.
const winPct = (r) => 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * clampEval(r))) - 1);

// `loss` = drop in the player's winning chances, in percentage points.
function gradeMove(loss) {
  if (loss <= 3) return { label: 'Best', cls: 'best', icon: '★' };
  if (loss <= 8) return { label: 'Good', cls: 'good', icon: '✓' };
  if (loss <= 15) return { label: 'Inaccuracy', cls: 'inacc', icon: '?!' };
  if (loss <= 28) return { label: 'Mistake', cls: 'mistake', icon: '?' };
  return { label: 'Blunder', cls: 'blunder', icon: '??' };
}

const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
// Material balance from `color`'s point of view.
function material(game, color) {
  let s = 0;
  for (const p of game.board().flat()) if (p) s += (p.color === color ? 1 : -1) * VALUE[p.type];
  return s;
}

function uciToSan(fen, uci) {
  try {
    const g = new Chess(fen);
    return g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' }).san;
  } catch {
    return uci;
  }
}

// A free game against Stockfish, dressed up as a 'play' lesson so the same machinery runs it.
function freeGameLesson({ color, level }) {
  return {
    id: 'free-play',
    free: true,
    chapterId: null,
    type: 'play',
    goal: 'win',
    level,
    playerColor: color === 'b' ? 'black' : 'white',
    fen: new Chess().fen(),
    title: `Free game vs Stockfish ${LEVELS[level].label}`,
    intro: MESSAGES.freePlay,
    hint: MESSAGES.freePlayHint,
    success: MESSAGES.freePlayWin,
  };
}

export default function App({ settings = DEFAULT_SETTINGS, freePlay = null, book = 'how-to-win', currentLesson, progress, onLessonChange, onComplete, onHome, onNewGame }) {
  const engine = useMemo(() => getEngine(), []);
  const COURSE = COURSES[book];
  const LESSONS = LESSONS_BY_BOOK[book];
  const [lessonId, setLessonId] = useState(() => currentLesson || LESSONS[0].id);
  const freeLesson = useMemo(() => (freePlay ? freeGameLesson(freePlay) : null), [freePlay]);
  const lesson = freeLesson || LESSONS.find((l) => l.id === lessonId) || LESSONS[0];
  const theme = themeOf(settings);
  // Sidebar: one chapter open at a time (the current lesson's chapter, until you open another).
  const [openChapter, setOpenChapter] = useState(lesson.chapterId);
  const [prevChapter, setPrevChapter] = useState(lesson.chapterId);
  if (prevChapter !== lesson.chapterId) {
    setPrevChapter(lesson.chapterId);
    setOpenChapter(lesson.chapterId);
  }
  const playerColor = lesson.playerColor === 'black' ? 'b' : 'w';

  const gameRef = useRef(new Chess(lesson.fen));
  const [fen, setFen] = useState(lesson.fen);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [status, setStatus] = useState('playing'); // playing | solved | failed
  const [thinking, setThinking] = useState(false);
  const [evalInfo, setEvalInfo] = useState(null);
  const [selected, setSelected] = useState(null);
  const [arrows, setArrows] = useState([]);
  const [lastMove, setLastMove] = useState(null);
  const solIdx = useRef(0);
  const runId = useRef(0);
  const preAnalysis = useRef(null); // { fen, promise } for the position before the player's move
  const feedRef = useRef(null);
  const tipsGiven = useRef(new Set());
  const buildDone = useRef(new Set()); // 'build' lessons: setup squares already announced
  const engineReplyRef = useRef(null); // latest engineReply, so startLesson can let Stockfish move first
  const [autoNext, setAutoNext] = useState(() => localStorage.getItem('chess-coach-autonext') !== 'off');
  const [stayHere, setStayHere] = useState(false);
  const [hintSquare, setHintSquare] = useState(null);
  const hintLevel = useRef(0); // 1st Hint click: highlight the piece + idea; 2nd: show the arrow

  // ---------- Voice ----------
  const [voiceOn, setVoiceOn] = useState(() => localStorage.getItem('chess-coach-voice') !== 'off');
  const [coachId, setCoachId] = useState(() => localStorage.getItem('chess-coach-coach') || 'mira');
  const coach = COACHES.find((c) => c.id === coachId) || COACHES[0];
  // 'ai' = the coach's AI voice; otherwise the name of a browser voice.
  const [voiceName, setVoiceName] = useState(() => localStorage.getItem('chess-coach-voice-name') || 'ai');
  const [, setVoicesLoaded] = useState(0);
  const voices = listVoices(coach.gender);
  const [talking, setTalking] = useState(false);
  const voiceRef = useRef({ on: voiceOn, name: voiceName, coach });
  voiceRef.current = { on: voiceOn, name: voiceName, coach };

  useEffect(() => {
    onVoicesReady(() => setVoicesLoaded((n) => n + 1));
  }, []);

  const talk = useCallback((text, interrupt = false) => {
    const v = voiceRef.current;
    if (!v.on) return;
    speak(text, { voice: v.name === 'ai' ? 'ai:' : v.name, coach: v.coach, interrupt, onTalking: setTalking });
  }, []);

  const chooseCoach = (id) => {
    const c = COACHES.find((x) => x.id === id);
    setCoachId(id);
    setVoiceName('ai');
    localStorage.setItem('chess-coach-coach', id);
    localStorage.setItem('chess-coach-voice-name', 'ai');
    speak(c.hello, { voice: 'ai:', coach: c, interrupt: true, onTalking: setTalking });
  };

  // say(text): show + speak. say(text, kind, spoken): speak a different line (null = silent).
  const say = useCallback(
    (text, kind = 'coach', spoken) => {
      setMessages((m) => [...m, { text, kind, id: Math.random() }]);
      const line = spoken === undefined ? text : spoken;
      if (line && !SILENT_KINDS.has(kind)) talk(line);
    },
    [talk]
  );

  const prefetchAnalysis = useCallback(
    (f) => {
      preAnalysis.current = { fen: f, promise: engine.analyze(f, 12) };
      preAnalysis.current.promise.then((r) => setEvalInfo(r));
    },
    [engine]
  );

  // Before a puzzle, replay the moves that lead to its position (from the book's game), so you see how it arose.
  const [replay, setReplay] = useState(null); // { san, n, total } while replaying
  const skipReplay = useRef(null);
  const REPLAY_MIN = 4; // shorter setups are obvious; start straight away
  const REPLAY_MS = 450;

  // Load / reset a lesson.
  const startLesson = useCallback(
    (l, { replayMoves = true } = {}) => {
      runId.current++;
      const myRun = runId.current;
      const moves = l.setup || [];
      if (replayMoves && l.type === 'puzzle' && moves.length >= REPLAY_MIN) {
        const g = new Chess(l.startFen);
        gameRef.current = g;
        setFen(g.fen());
        setStatus('replaying');
        setThinking(false);
        setSelected(null);
        setArrows([]);
        setLastMove(null);
        setHintSquare(null);
        setMessages([{ text: '▶ Showing how this position arose. Watch the moves, or press Skip.', kind: 'hint', id: Math.random() }]);
        let i = 0;
        let timer;
        const finish = () => {
          clearTimeout(timer);
          skipReplay.current = null;
          setReplay(null);
          if (runId.current === myRun) startLesson(l, { replayMoves: false });
        };
        skipReplay.current = finish;
        const step = () => {
          if (runId.current !== myRun) return;
          if (i >= moves.length) return void (timer = setTimeout(finish, 600));
          const m = moves[i];
          const r = g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
          i++;
          setFen(g.fen());
          setLastMove([r.from, r.to]);
          const no = Math.floor((g.history().length - 1) / 2) + 1;
          setReplay({ san: r.color === 'w' ? `${no}.${r.san}` : `${no}...${r.san}`, n: i, total: moves.length });
          timer = setTimeout(step, Math.min(REPLAY_MS, 10000 / moves.length)); // long games: about 10 s in total
        };
        timer = setTimeout(step, 400);
        return;
      }
      const g = new Chess(l.fen);
      gameRef.current = g;
      solIdx.current = 0;
      setFen(g.fen());
      setStatus('playing');
      setThinking(false);
      setSelected(null);
      setArrows([]);
      setLastMove(null);
      setEvalInfo(null);
      setMessages([{ text: l.intro, kind: 'coach', id: Math.random() }]);
      tipsGiven.current = new Set();
      buildDone.current = new Set();
      setStayHere(false);
      setHintSquare(null);
      hintLevel.current = 0;
      talk(l.intro, true);
      if (!l.free) onLessonChange(l.id);
      if (l.type === 'play') {
        const me = l.playerColor === 'black' ? 'b' : 'w';
        // Playing Black from a position where White is to move: Stockfish opens.
        if (g.turn() !== me) engineReplyRef.current?.(runId.current);
        else prefetchAnalysis(g.fen());
      }
    },
    [onLessonChange, prefetchAnalysis, talk]
  );

  useEffect(() => {
    startLesson(lesson);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  useEffect(() => {
    feedRef.current?.scrollTo({ top: feedRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const succeed = useCallback(() => {
    setStatus('solved');
    if (!lesson.free) onComplete([lesson.id]);
    say(lesson.success, 'success');
    const ch = COURSE.find((c) => c.id === lesson.chapterId);
    const last = ch && ch.lessons[ch.lessons.length - 1].id === lesson.id;
    if (last && CHESSLY_LINKS[ch.id])
      say("🎓 Chapter finished! For more, open Levy's own lessons for this chapter (link in the lesson list).", 'hint', null);
    else if (last && ch.links)
      say('🎓 Chapter finished! Replay the complete games from this chapter: the links are in the lesson list.', 'hint', null);
  }, [lesson, onComplete, say, COURSE]);

  const applyMove = (uci) => {
    const g = gameRef.current;
    const m = g.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] || 'q' });
    setFen(g.fen());
    setLastMove([m.from, m.to]);
    return m;
  };

  // ---------- Puzzle flow ----------
  const handlePuzzleMove = (move, fenBefore) => {
    const g = gameRef.current;
    const myRun = runId.current;
    const revert = (msg, spoken, kind = 'warn', delay = 900) => {
      say(msg, kind, spoken);
      setThinking(true);
      setTimeout(() => {
        if (runId.current !== myRun) return;
        g.load(fenBefore);
        setFen(fenBefore);
        setLastMove(null);
        setArrows([]);
        setThinking(false);
      }, delay);
    };

    if (lesson.goal === 'mate') {
      if (g.isCheckmate()) return succeed();
      if (g.isStalemate()) return revert(`✖ ${move.san} is STALEMATE: a draw, not a win! ${MESSAGES.stalemate}`, MESSAGES.stalemate, 'warn', 2500);
      return revert(
        g.inCheck() ? `✖ ${move.san} is check, but not checkmate. The king can escape. Try again!` : `✖ ${move.san} is not checkmate. Try again!`,
        pick(REACTIONS.notMate)
      );
    }

    if (lesson.goal === 'any') {
      // Several good answers; each may carry its own explanation.
      const key = Object.keys(lesson.accept).find((k) => sameMove(toUci(move), k));
      if (!key) {
        const known = lesson.wrong?.[toUci(move).slice(0, 4)];
        if (known) return revert(`✖ ${move.san} is incorrect. ${known}`, known);
        return explainWrong(move, fenBefore, false, revert);
      }
      if (lesson.accept[key]) say(`✔ ${move.san} is correct. ${lesson.accept[key]}`, 'good', lesson.accept[key]);
      return succeed();
    }

    // goal: line (notes[i] explains solution[i])
    const expected = lesson.solution[solIdx.current];
    // Any checkmate ends a line, even if it is not the book's mating move.
    if (!sameMove(toUci(move), expected) && gameRef.current.isCheckmate()) {
      say(`✔ ${move.san} is checkmate! (The book's move was also mate.)`, 'good');
      return succeed();
    }
    if (!sameMove(toUci(move), expected)) return explainWrong(move, fenBefore, true, revert);
    const myNote = lesson.notes?.[solIdx.current];
    solIdx.current++;
    if (solIdx.current >= lesson.solution.length) {
      if (myNote) say(`✔ ${move.san}: ${myNote}`, 'good', myNote);
      return succeed();
    }
    say(myNote ? `✔ ${move.san}: ${myNote}` : `✔ ${move.san} is correct!`, 'good', myNote || pick(REACTIONS.correct));
    setThinking(true);
    setTimeout(() => {
      if (runId.current !== myRun) return;
      const reply = applyMove(lesson.solution[solIdx.current]);
      const note = lesson.notes?.[solIdx.current];
      say(note ? `Opponent plays ${reply.san}: ${note}` : `Opponent plays ${reply.san}.`, note ? 'coach' : 'engine', note || null);
      solIdx.current++;
      setThinking(false);
      if (solIdx.current >= lesson.solution.length) succeed();
    }, 700);
  };

  // Unexpected move in a puzzle: ask Stockfish WHY it is wrong (chess.com style),
  // or recognise it as a good alternative.
  const explainWrong = async (move, fenBefore, isLine, revert) => {
    const g = gameRef.current;
    const myRun = runId.current;
    const fenAfter = g.fen();
    setThinking(true);
    const [before, after] = await Promise.all([engine.analyze(fenBefore, 12), engine.analyze(fenAfter, 12)]);
    if (runId.current !== myRun) return;
    const isWhite = playerColor === 'w';
    const mine = (r) => (isWhite ? winPct(r) : 100 - winPct(r));
    const loss = mine(before) - mine(after);

    if (loss <= 6) {
      if (mine(before) > 90) return revert(`✖ ${move.san} is legal, but not what we want here. ${lesson.hint}`, pick(REACTIONS.tryAgain));
      return isLine
        ? revert(`↻ ${move.san} is an alternative. It is a fine move, but in this drill we are learning the main line. Try again!`, pick(REACTIONS.lineAlternative), 'alt', 1200)
        : revert(`↻ ${move.san} is an alternative. Not bad, but there is a stronger move here. Try to find it!`, pick(REACTIONS.alternative), 'alt', 1200);
    }

    // Incorrect: show the opponent's best answer and what it does.
    const { why, spoken, arrow } = whyBad(before, after, fenAfter, pick(REACTIONS.incorrect));
    if (arrow) setArrows([arrow]);
    revert(`✖ ${move.san} is incorrect. ${why} Try again!`, spoken, 'warn', 2200);
  };

  // Explain in words what goes wrong after a bad move, using Stockfish's best line:
  // a checkmate, a piece that gets captured, or just the drop in winning chances.
  const whyBad = (before, after, fenAfter, spokenDefault) => {
    const isWhite = playerColor === 'w';
    const them = isWhite ? 'Black' : 'White';
    const mine = (r) => (isWhite ? winPct(r) : 100 - winPct(r));
    const reply = after.bestMove;
    const replySan = reply ? uciToSan(fenAfter, reply) : '';
    const arrow = reply ? { startSquare: reply.slice(0, 2), endSquare: reply.slice(2, 4), color: 'rgba(220,60,50,0.85)' } : null;
    const theyMate = after.mateWhite !== null && (isWhite ? after.mateWhite < 0 : after.mateWhite > 0);
    if (theyMate) {
      const n = Math.abs(after.mateWhite);
      const why = n === 1 ? `${them} answers ${replySan} and it is CHECKMATE.` : `${them} answers ${replySan} and has a forced checkmate in ${n} moves.`;
      return { why, spoken: pick(REACTIONS.allowsMate), arrow };
    }
    // Play out Stockfish's best line a few moves, count material, and name the first piece of ours it takes.
    const t = new Chess(fenAfter);
    const start = material(t, playerColor);
    let firstLoss = null;
    for (const m of (after.pv || []).slice(0, 5)) {
      try {
        const mv = t.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] || 'q' });
        if (!firstLoss && mv.captured && mv.color !== playerColor) firstLoss = mv;
      } catch {
        break;
      }
    }
    const lost = start - material(t, playerColor);
    if (lost >= 2) {
      const what = firstLoss
        ? ` ${firstLoss.san === replySan ? 'It' : `Then ${firstLoss.san}`} takes your ${PIECE_NAMES[firstLoss.captured]} on ${firstLoss.to}.`
        : '';
      return {
        why: `${them} answers ${replySan} (red arrow).${what} You lose about ${lost} point${lost > 1 ? 's' : ''} of material.`,
        spoken: pick(REACTIONS.losesMaterial),
        arrow,
      };
    }
    return {
      why: `After ${replySan} (red arrow), ${them} gets the better game: your winning chances drop from ${Math.round(mine(before))}% to ${Math.round(mine(after))}%.`,
      spoken: spokenDefault,
      arrow,
    };
  };

  // ---------- Play-vs-Stockfish flow ----------
  const checkGameOver = (g, moverIsPlayer) => {
    if (g.isCheckmate()) {
      if (moverIsPlayer) {
        say(`🎉 ${MESSAGES.checkmate}`, 'success', MESSAGES.checkmate);
        succeed();
      } else {
        setStatus('failed');
        say(MESSAGES.gotMated, 'warn');
      }
      return true;
    }
    if (g.isDraw()) {
      setStatus('failed');
      const why = g.isStalemate()
        ? MESSAGES.stalemate
        : g.isThreefoldRepetition()
          ? MESSAGES.repetition
          : g.isInsufficientMaterial()
            ? MESSAGES.insufficient
            : MESSAGES.fifty;
      say(why, 'warn');
      return true;
    }
    return false;
  };

  const handlePlayMove = async (move, fenBefore) => {
    const g = gameRef.current;
    const myRun = runId.current;
    const isWhite = playerColor === 'w';
    let bigMistake = false;
    setThinking(true);

    // 1) Grade the player's move: compare evaluation before vs after.
    const beforeP = preAnalysis.current?.fen === fenBefore ? preAnalysis.current.promise : engine.analyze(fenBefore, 12);
    const fenAfter = g.fen();
    const over = checkGameOver(g, true);
    const [before, after] = await Promise.all([beforeP, over ? Promise.resolve(null) : engine.analyze(fenAfter, 12)]);
    if (runId.current !== myRun) return;

    if (after) {
      setEvalInfo(after);
      const mine = (r) => (isWhite ? winPct(r) : 100 - winPct(r));
      const loss = mine(before) - mine(after);
      const isBest = before.bestMove && sameMove(toUci(move), before.bestMove);
      const grade = isBest ? gradeMove(0) : gradeMove(loss);
      let text = `${grade.icon} ${move.san}: ${grade.label}.`;
      bigMistake = !isBest && before.bestMove && loss > 15;
      if (!isBest && before.bestMove && loss > 8) {
        const better = uciToSan(fenBefore, before.bestMove);
        const { why, arrow } = whyBad(before, after, fenAfter, '');
        text += ` ${why} Better was ${better} (green arrow).`;
        const green = { startSquare: before.bestMove.slice(0, 2), endSquare: before.bestMove.slice(2, 4), color: 'rgba(80,170,90,0.75)' };
        // red = the opponent's strongest answer now, green = what you could have played instead.
        setArrows(arrow ? [arrow, green] : [green]);
      } else setArrows([]);
      say(text, `grade ${grade.cls}`, pick(REACTIONS[grade.cls]));

      // Opening-principle tips (each tip only once per game).
      for (const tip of openingTips(g, move, playerColor)) {
        if (tipsGiven.current.has(tip.id)) continue;
        tipsGiven.current.add(tip.id);
        say(tip.text, 'hint');
        break;
      }

      // 'build' lessons: announce each piece of the target setup as it lands; all in place = success.
      if (lesson.goal === 'build') {
        const ok = (b) => {
          const p = g.get(b.square);
          return p && p.color + p.type === b.piece;
        };
        const placed = lesson.build.filter(ok);
        const fresh = placed.find((b) => !buildDone.current.has(b.square));
        if (fresh) {
          buildDone.current.add(fresh.square);
          if (placed.length < lesson.build.length) say(`✔ ${fresh.label}: ${placed.length} of ${lesson.build.length} building blocks in place.`, 'good', pick(REACTIONS.build));
        }
        if (placed.length === lesson.build.length) {
          succeed();
          setThinking(false);
          return;
        }
      }

      // Resignation (only in "win" lessons): engine gives up when hopelessly lost.
      if (lesson.goal === 'win' && mine(after) >= 97 && g.history().length >= 10) {
        say(MESSAGES.resigns, 'success');
        succeed();
        setThinking(false);
        return;
      }
    }
    if (over) {
      setThinking(false);
      return;
    }

    // 2) Engine replies. After a mistake, wait a moment so the arrows can be read first.
    if (bigMistake) await new Promise((r) => setTimeout(r, 2500));
    if (runId.current !== myRun) return;
    await engineReply(myRun);
  };

  const engineReply = async (myRun) => {
    const g = gameRef.current;
    setThinking(true);
    const reply = await engine.playMove(g.fen(), lesson.level ?? 0);
    if (runId.current !== myRun) return;
    if (reply) {
      const m = applyMove(reply);
      setArrows([]);
      say(`Stockfish plays ${m.san}.`, 'engine');
    }
    if (checkGameOver(g, false)) {
      setThinking(false);
      return;
    }
    setThinking(false);
    prefetchAnalysis(g.fen());
  };

  engineReplyRef.current = engineReply;

  // ---------- Input ----------
  const canMove = status === 'playing' && !thinking && gameRef.current.turn() === playerColor;

  const tryMove = (from, to) => {
    if (!canMove) return false;
    const g = gameRef.current;
    const fenBefore = g.fen();
    let move;
    try {
      move = g.move({ from, to, promotion: 'q' });
    } catch {
      return false;
    }
    stopSpeaking();
    setHintSquare(null);
    hintLevel.current = 0;
    setFen(g.fen());
    setLastMove([move.from, move.to]);
    setSelected(null);
    setArrows([]);
    if (lesson.type === 'puzzle') handlePuzzleMove(move, fenBefore);
    else handlePlayMove(move, fenBefore);
    return true;
  };

  const selectSquare = (square) => {
    if (!canMove) return;
    const g = gameRef.current;
    if (selected && selected !== square) {
      const legal = g.moves({ square: selected, verbose: true }).some((m) => m.to === square);
      if (legal) {
        tryMove(selected, square);
        return;
      }
    }
    if (g.get(square)?.color === playerColor) setSelected(square === selected ? null : square);
    else setSelected(null);
  };

  const { onSquareClick, touchHandlers } = useChessboardTaps(selectSquare);

  // Hints follow the CURRENT position: first the piece (and the idea), then the exact move.
  const showHint = async () => {
    if (status !== 'playing' || thinking) return;
    const g = gameRef.current;
    if (g.turn() !== playerColor) return;
    let move = null; // uci of the move we are hinting at
    let idea = null; // explanation that does not give the move away completely
    if (lesson.type === 'puzzle' && lesson.goal === 'line') {
      move = lesson.solution[solIdx.current];
      idea = lesson.notes?.[solIdx.current] || null;
      if (solIdx.current === 0 && !idea) idea = lesson.hint;
    } else if (lesson.type === 'puzzle' && lesson.goal === 'any') {
      move = Object.keys(lesson.accept)[0];
      idea = lesson.hint;
    } else if (lesson.type === 'puzzle' && lesson.goal === 'mate') {
      const mate = g.moves({ verbose: true }).find((m) => {
        const t = new Chess(g.fen());
        t.move(m);
        return t.isCheckmate();
      });
      move = mate ? toUci(mate) : null;
      idea = lesson.hint;
    } else {
      setThinking(true);
      const r = await engine.analyze(g.fen(), 14);
      setThinking(false);
      move = r.bestMove;
    }
    if (!move) return;
    const level = ++hintLevel.current;
    if (level === 1) {
      const piece = g.get(move.slice(0, 2));
      setHintSquare(move.slice(0, 2));
      const pieceText = `Use your ${PIECE_NAMES[piece?.type] || 'piece'} on ${move.slice(0, 2)}.`;
      say(idea ? `💡 Hint: ${pieceText} Idea: ${idea}` : `💡 Hint: ${pieceText}`, 'hint', idea || pick(REACTIONS.hintPiece));
    } else {
      setHintSquare(null);
      setArrows([{ startSquare: move.slice(0, 2), endSquare: move.slice(2, 4), color: 'rgba(255,170,0,0.85)' }]);
      say(`💡 The move is ${uciToSan(g.fen(), move)}. Follow the arrow.`, 'hint', pick(REACTIONS.hintArrow));
    }
  };

  const takeBack = () => {
    const g = gameRef.current;
    if (thinking || g.history().length < 2) return;
    runId.current++;
    g.undo();
    g.undo();
    setFen(g.fen());
    setStatus('playing');
    setArrows([]);
    setLastMove(null);
    say(MESSAGES.takeBack, 'coach');
    prefetchAnalysis(g.fen());
  };

  const idx = LESSONS.findIndex((l) => l.id === lesson.id);
  const nextLesson = lesson.free ? null : LESSONS[idx + 1];
  const chapter = COURSE.find((c) => c.id === lesson.chapterId);
  const chIdx = chapter ? chapter.lessons.findIndex((l) => l.id === lesson.id) : 0;
  const chDone = chapter ? chapter.lessons.filter((l) => progress.has(l.id)).length : 0;

  // Auto-advance (like chess.com): once the lesson is solved and Mira has finished talking, move on.
  const willAdvance = status === 'solved' && autoNext && !stayHere && !!nextLesson;
  useEffect(() => {
    if (!willAdvance || talking) return;
    const t = setTimeout(() => setLessonId(nextLesson.id), lesson.type === 'play' ? 5000 : 2200);
    return () => clearTimeout(t);
  }, [willAdvance, talking, nextLesson, lesson.type]);

  // ---------- Board styling ----------
  const squareStyles = {};
  if (lastMove) lastMove.forEach((s) => (squareStyles[s] = { background: 'rgba(255,255,0,0.35)' }));
  if (selected) {
    squareStyles[selected] = { background: 'rgba(20,85,30,0.5)' };
    if (settings.legalDots) gameRef.current.moves({ square: selected, verbose: true }).forEach((m) => {
      squareStyles[m.to] = {
        ...(squareStyles[m.to] || {}),
        backgroundImage: m.captured
          ? 'radial-gradient(transparent 58%, rgba(0,0,0,0.25) 60%)'
          : 'radial-gradient(rgba(0,0,0,0.22) 22%, transparent 24%)',
      };
    });
  }
  if (gameRef.current.inCheck()) {
    const g = gameRef.current;
    const kingSq = g.board().flat().find((p) => p && p.type === 'k' && p.color === g.turn())?.square;
    if (kingSq) squareStyles[kingSq] = { ...(squareStyles[kingSq] || {}), background: 'radial-gradient(rgba(255,0,0,0.8), transparent 70%)' };
  }

  if (hintSquare) squareStyles[hintSquare] = { ...(squareStyles[hintSquare] || {}), boxShadow: 'inset 0 0 0 4px rgba(255,170,0,0.95)', background: 'rgba(255,170,0,0.35)' };

  const evalPct = evalInfo ? winPct(evalInfo) : 50;

  return (
    <div className="app">
      <header className="mobile-trainer-nav">
        <button className="home-btn" onClick={onHome}>← Home</button>
        <strong>{lesson.title}</strong>
        <button
          className="home-btn"
          aria-expanded={mobileMenuOpen}
          aria-controls="trainer-navigation"
          onClick={() => setMobileMenuOpen((open) => !open)}
        >
          {freePlay ? 'Game options' : 'Lessons'}
        </button>
      </header>
      <aside id="trainer-navigation" className={`sidebar ${mobileMenuOpen ? 'is-open' : ''}`}>
        <button className="home-btn" onClick={onHome}>
          ← Home
        </button>
        <h1>♞ Chess Coach</h1>
        {freePlay ? (
          <div className="free-side">
            <div className="chapter-title">Free game</div>
            <p className="soon">
              You play {freePlay.color === 'w' ? 'White' : 'Black'} against Stockfish {LEVELS[freePlay.level].label} (level {freePlay.level + 1}).
            </p>
            <div className="chapter-title">New game</div>
            {LEVELS.map((L, i) => (
              <button key={L.label} className={`lesson-btn ${i === freePlay.level ? 'active' : ''}`} onClick={() => onNewGame(freePlay.color, i)}>
                <span className="tick">{i + 1}</span>
                {L.label}
              </button>
            ))}
            <button className="lesson-btn" onClick={() => onNewGame(freePlay.color === 'w' ? 'b' : 'w', freePlay.level)}>
              <span className="tick">⇅</span>
              Switch sides
            </button>
          </div>
        ) : (
          <div className="progress-line">
            {LESSONS.filter((l) => progress.has(l.id)).length} / {LESSONS.length} lessons done
          </div>
        )}
        {!freePlay && COURSE.map((ch) => {
          const open = openChapter === ch.id;
          const nDone = ch.lessons.filter((l) => progress.has(l.id)).length;
          return (
          <div key={ch.id} className={`chapter ${ch.lessons.length ? '' : 'locked'} ${open ? 'open' : ''}`}>
            <button
              className="chapter-title"
              title={ch.summary}
              disabled={!ch.lessons.length}
              onClick={() => setOpenChapter(open ? null : ch.id)}
            >
              <span className="chev">{ch.lessons.length ? (open ? '▾' : '▸') : ''}</span>
              <span className="ch-name">{ch.title}</span>
              <span className="ch-count">{ch.lessons.length ? `${nDone}/${ch.lessons.length}` : 'soon'}</span>
            </button>
            {open && ch.lessons.map((l) => (
              <button key={l.id} className={`lesson-btn ${l.id === lesson.id ? 'active' : ''}`} onClick={() => { setLessonId(l.id); setMobileMenuOpen(false); }}>
                <span className="tick">{progress.has(l.id) ? '✔' : l.type === 'play' ? '⚔' : '◇'}</span>
                {l.title}
              </button>
            ))}
            {(open || !ch.lessons.length) && CHESSLY_LINKS[ch.id] && (
              <a className="chessly-link" href={CHESSLY_LINKS[ch.id]} target="_blank" rel="noreferrer">
                🎓 Levy's own lessons for this chapter ↗
              </a>
            )}
            {open && ch.links && (
              <div className="game-links">
                <div className="game-links-title">📖 Full games from this chapter</div>
                {ch.links.map((g) => (
                  <a key={g.url} className="chessly-link" href={g.url} target="_blank" rel="noreferrer">{g.label} ↗</a>
                ))}
              </div>
            )}
          </div>
          );
        })}
      </aside>

      <main className="board-area">
        <div className="board-row">
          {lesson.type === 'play' && (
            <div className="evalbar" title={fmtEval(evalInfo)}>
              <div className="evalbar-white" style={{ height: `${evalPct}%`, ...(playerColor === 'w' ? { bottom: 0 } : { top: 0 }) }} />
              <span className="evalbar-text">{fmtEval(evalInfo)}</span>
            </div>
          )}
          <div className="board" {...touchHandlers}>
            <Chessboard
              options={{
                id: 'coach-board',
                position: fen,
                boardOrientation: playerColor === 'w' ? 'white' : 'black',
                onPieceDrop: ({ sourceSquare, targetSquare }) => (targetSquare ? tryMove(sourceSquare, targetSquare) : false),
                onSquareClick,
                allowDragging: canMove,
                arrows,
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
        </div>
        <div className="turn-line">
          {status === 'replaying'
            ? <>How we got here: {replay ? `${replay.san} (${replay.n}/${replay.total})` : 'starting position'}{' '}
                <button className="skip-btn" onClick={() => skipReplay.current?.()}>Skip ⏭</button></>
            : status === 'solved'
            ? lesson.free
              ? 'You won!'
              : 'Lesson complete!'
            : status === 'failed'
              ? 'Game over'
              : thinking
                ? lesson.type === 'puzzle'
                  ? 'Checking your move…'
                  : 'Stockfish is thinking…'
                : `Your move (${playerColor === 'w' ? 'White' : 'Black'})`}
          {lesson.type === 'play' && <span className="level"> · Opponent: Stockfish {LEVELS[lesson.level ?? 0].label}</span>}
        </div>
      </main>

      <section className="coach">
        <div className="coach-head">
          <div className={`avatar ${talking ? 'talking' : ''}`}>
            <img src={coach.img} alt={coach.name} />
          </div>
          <div className="coach-meta">
            <div className="coach-name">
              {coach.name} {talking && <span className="speaking-dots"><i /><i /><i /></span>}
            </div>
            <div className="coach-lesson">{lesson.title}</div>
          </div>
          <div className="voice-ctl">
            <button
              className="icon-btn"
              title={voiceOn ? 'Mute coach' : 'Unmute coach'}
              onClick={() => {
                const on = !voiceOn;
                setVoiceOn(on);
                localStorage.setItem('chess-coach-voice', on ? 'on' : 'off');
                if (!on) {
                  stopSpeaking();
                  setTalking(false);
                }
              }}
            >
              {voiceOn ? '🔊' : '🔇'}
            </button>
            <select value={coach.id} title="Choose your coach" onChange={(e) => chooseCoach(e.target.value)}>
              {COACHES.map((c) => (
                <option key={c.id} value={c.id}>
                  Coach: {c.name}
                </option>
              ))}
            </select>
            {voiceOn && (
              <select
                value={voiceName}
                title="Coach voice"
                onChange={(e) => {
                  setVoiceName(e.target.value);
                  localStorage.setItem('chess-coach-voice-name', e.target.value);
                  speak(coach.hello, { voice: e.target.value === 'ai' ? 'ai:' : e.target.value, coach, interrupt: true, onTalking: setTalking });
                }}
              >
                <option value="ai">{coach.name} (AI voice)</option>
                {voices.map((v) => (
                  <option key={v.name} value={v.name}>
                    {v.name.replace(/^(Microsoft|Google)\s*/, '').replace(/\s*-\s*English.*$/, '')}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
        <div className="feed" ref={feedRef}>
          {messages.map((m) => (
            <div key={m.id} className={`msg ${m.kind}`}>
              {m.text}
            </div>
          ))}
        </div>
        {willAdvance && (
          <div className="advance-banner">
            <span>Next: {nextLesson.title}…</span>
            <button onClick={() => setStayHere(true)}>Stay here</button>
          </div>
        )}
        {chapter && (
        <div className="chapter-progress">
          <div className="cp-row">
            <span className="cp-title">
              Lesson {chIdx + 1}/{chapter.lessons.length}
            </span>
            <label className="auto-toggle" title="Go to the next lesson automatically">
              <input
                type="checkbox"
                checked={autoNext}
                onChange={(e) => {
                  setAutoNext(e.target.checked);
                  localStorage.setItem('chess-coach-autonext', e.target.checked ? 'on' : 'off');
                }}
              />
              Auto-next
            </label>
          </div>
          <div className="cp-bar">
            <div className="cp-fill" style={{ width: `${(chDone / chapter.lessons.length) * 100}%` }} />
          </div>
        </div>
        )}
        <div className="actions">
          <button onClick={showHint} disabled={status !== 'playing' || thinking}>
            💡 Hint
          </button>
          {lesson.type === 'play' && (
            <button onClick={takeBack} disabled={thinking}>
              ↶ Take back
            </button>
          )}
          <button onClick={() => (lesson.free ? onNewGame(freePlay.color, freePlay.level) : startLesson(lesson, { replayMoves: false }))}>
            {lesson.free ? '⟲ New game' : '⟲ Retry'}
          </button>
          {nextLesson && (
            <button className={`primary ${status === 'solved' ? 'pulse' : ''}`} onClick={() => setLessonId(nextLesson.id)}>
              Next ➜
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
