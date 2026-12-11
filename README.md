# Chess Coach

**[Play Chess Coach online](https://aeroanshrit.github.io/chess-coach/)**

A practice-first chess trainer: lessons follow the chapters of Levy Rozman's *How to Win at Chess*, but every lesson is
something you **play**: puzzles and games against Stockfish, with a coach that grades each move.

Built from open-source parts:
- **Stockfish 19** (WASM, runs in the browser): `public/stockfish/`
- **chess.js**: rules, legal moves, checkmate/draw detection
- **react-chessboard**: the board UI

## Run it
```
npm install
npm run dev        # open http://localhost:5173
npm run verify     # checks every lesson puzzle is legal and solvable
npm run voices     # records every coach line (Mira: af_heart, Kai: am_michael) with the free Kokoro AI voice (only new lines; ~10 s per line)
```

## Files
| File | What it is |
|---|---|
| `src/lessons.js` | The course: chapters → lessons. **Add new lessons here.** |
| `src/engine.js` | Stockfish wrapper: `analyze(fen)` and `playMove(fen, level)` |
| `src/App.jsx` | Board, coach panel, puzzle + play logic, move grading |
| `scripts/verify-lessons.mjs` | Validates lessons (run after editing `lessons.js`) |
| `src/voice.js` | Mira's voice: plays pre-recorded AI clips, falls back to browser voices |
| `src/phrases.js` | Mira's reactions ("Best move!", "That is a blunder!"...) |
| `scripts/make-voices.mjs` | Records every lesson line + reaction into `public/voice/af_heart/` |

After adding or changing lesson text, run `npm run voices` so Mira can say the new lines.

## Optional Google sign-in

1. Create or select a Firebase project on Spark, register a web app, and copy its API key, auth domain, project ID, and app ID into `.env.local` using `.env.example` as a template.
2. Enable Google and Anonymous under Authentication → Sign-in method. Anonymous sessions let guests play online without a Google account. Add `localhost` under Authentication → Settings → Authorized domains for local testing.
3. Create the default Cloud Firestore database and deploy the checked-in rules with `firebase deploy --only firestore:rules --project YOUR_PROJECT_ID`. A Firebase CLI installation and Google sign-in with project access are required.
4. Restart Vite. Open Lesson Progress on the home screen and sign in with Google.

The first account used on a browser imports its existing guest progress. Future progress in that account syncs automatically. Guest play works with or without Firebase configuration.

Online matchmaking shows players active in the lobby or a game in the last minute.

## Deployment

GitHub Actions validates the lessons, builds the app for the GitHub Pages project URL, and deploys it on updates to `main`.

## Stockfish license

The bundled Stockfish.js 19.0.1 Lite single-threaded engine is distributed under the [GNU GPL v3](public/stockfish/Copying.txt). Its [corresponding source and build instructions](https://github.com/nmrugg/stockfish.js/tree/v19.0.1) are available from Stockfish.js.

## Lesson format
```js
{ id, title, type: 'puzzle', goal: 'mate' | 'line', fen, solution: ['e2e4', ...], intro, hint, success }
{ id, title, type: 'play',   goal: 'checkmate' | 'win', level: 0-4, fen, intro, hint, success }
```
- `goal: 'mate'`: any checkmating move is correct.
- `goal: 'line'`: must play `solution` (UCI moves; yours and the opponent's alternate).
- `goal: 'win'`: Stockfish resigns when your winning chances reach 97%.
- `playerColor: 'black'`: play as Black (in games Stockfish moves first if White is to move).
- `goal: 'build'`: game where you must place every piece in `build` ([{square, piece: 'bn', label}]).

Lesson text is written in our own words. Positions come from the book's diagrams (read from the PDF pages), checked with `npm run verify` and `node scripts/sf-analyze.mjs "<fen>"`.

## Roadmap
1. ✅ Board, Stockfish opponent, move grading, eval bar, hints, take-back, progress saving
2. ✅ Basics + Chapters 1–15 (145 lessons), coaches Mira and Kai (pick in the app) (browser voice, `src/voice.js`; picture `public/coach.jpg`)
3. ✅ Each chapter links to Levy's own free companion lessons on Chessly
4. ⬜ MCP server so Claude/Codex can see the board and coach live in chat
5. ⬜ Game review: replay a finished game with the coach explaining the 3 biggest mistakes
6. 🟡 King's Indian Defence (Sam Collins, Move by Move): second course in `src/kid.js`, all 29 games in `src/kidGames.js` (checked with chess.js) with Lichess replay links. Chapters 1–4 done (67 lessons); Chapters 5–6 next. Puzzles replay the moves that lead to their position first (with Skip)
