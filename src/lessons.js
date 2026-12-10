// Course structure follows the chapter order of the user's book.
// Lesson text is written fresh for this app (practice-first), not copied from the book.
//
import { Chess } from 'chess.js';

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

// Lesson types:
//   puzzle  - find the right move(s).
//             goal 'mate'   : any move that gives checkmate is correct.
//             goal 'line'   : must play `solution` (UCI moves, yours and the opponent's alternating).
//                             notes[i] (optional) is what the coach says about solution[i].
//             goal 'any'    : any move in `accept` ({uci: explanation}) is correct; `wrong` ({uci: message}) for common errors.
//   Position: `fen` and/or `setup` (UCI moves played from `fen`, or from the starting position).
//   play    - play it out against Stockfish (if Stockfish is to move first, it opens).
//             goal 'build'     : place every piece listed in `build` ({square, piece: 'bn', label}).
//             goal 'checkmate' : you must checkmate (engine never resigns).
//             goal 'win'       : checkmate, or the engine resigns when hopelessly lost.
//
// Every puzzle is checked by `npm run verify` (scripts/verify-lessons.mjs).

export const COURSE = [
  {
    id: 'basics',
    title: 'The Basics of Chess',
    summary: 'How every piece moves, plus the three special moves.',
    lessons: [
      {
        id: 'rook',
        title: 'The Rook',
        type: 'puzzle',
        goal: 'line',
        fen: '4k3/p7/8/8/8/8/8/R3K3 w - - 0 1',
        solution: ['a1a7'],
        intro:
          'The rook moves in straight lines: up, down, left or right, as far as it likes, as long as nothing is in the way. Capture the black pawn with your rook.',
        hint: 'Slide the rook straight up the a-file.',
        success: 'Rooks love open lines. An open file is a highway for your rook.',
      },
      {
        id: 'bishop',
        title: 'The Bishop',
        type: 'puzzle',
        goal: 'line',
        fen: '4k3/8/7n/8/8/8/8/2B1K3 w - - 0 1',
        solution: ['c1h6'],
        intro:
          'The bishop moves diagonally, any distance. A bishop stays on the same colour of square for the whole game. Capture the knight.',
        hint: 'Follow the diagonal from c1 up towards the right edge.',
        success: 'Long diagonals let a bishop hit things from far away.',
      },
      {
        id: 'queen',
        title: 'The Queen',
        type: 'puzzle',
        goal: 'line',
        fen: '4k3/8/8/7r/8/8/8/3QK3 w - - 0 1',
        solution: ['d1h5'],
        intro:
          'The queen moves like a rook AND a bishop combined. She is your most powerful piece (worth about 9 pawns). Win the black rook.',
        hint: 'The rook is on a diagonal with your queen.',
        success: 'You just won a rook (5 points) for free. Always look for undefended pieces!',
      },
      {
        id: 'knight',
        title: 'The Knight',
        type: 'puzzle',
        goal: 'line',
        fen: '6k1/8/8/8/8/8/PPPp4/1N4K1 w - - 0 1',
        solution: ['b1d2'],
        intro:
          'The knight moves in an "L": two squares one way, then one square sideways. It is the only piece that can jump over others. That black pawn is about to become a queen. Stop it with your knight!',
        hint: 'From b1, the knight can jump over your pawns to d2.',
        success: 'Knights are tricky because they jump. Beginners often forget to watch them.',
      },
      {
        id: 'promotion',
        title: 'Pawn Promotion',
        type: 'puzzle',
        goal: 'line',
        fen: '8/4P3/8/8/8/8/k7/4K3 w - - 0 1',
        solution: ['e7e8q'],
        intro:
          'Pawns move forward one square (two on their first move) and capture diagonally. When a pawn reaches the last rank it PROMOTES, usually to a queen. Promote your pawn!',
        hint: 'Push the pawn to e8.',
        success: 'A new queen! This is why pushing pawns in the endgame is so powerful.',
      },
      {
        id: 'castling',
        title: 'Castling',
        type: 'puzzle',
        goal: 'line',
        fen: '4k3/8/8/8/8/8/5PPP/4K2R w K - 0 1',
        solution: ['e1g1'],
        intro:
          'Castling moves your king to safety and brings your rook into play in ONE move. Move the king two squares towards the rook, and the rook jumps over. Castle kingside!',
        hint: 'Drag your king from e1 to g1.',
        success:
          'Rules: you cannot castle out of check, through check, or if the king or that rook has already moved.',
      },
      {
        id: 'en-passant',
        title: 'En Passant',
        type: 'puzzle',
        goal: 'line',
        fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1',
        solution: ['e5d6'],
        intro:
          'Black just moved a pawn two squares, from d7 to d5, landing right beside your pawn. You may capture it "in passing" (en passant) as if it had moved only one square. Only allowed right now, on this move!',
        hint: 'Move your e5 pawn diagonally to d6.',
        success: 'En passant: the move everyone forgets exists. Now you know it.',
      },
    ],
  },
  {
    id: 'ch1',
    title: 'Ch 1: How to (Literally) Win at Chess',
    summary: 'Checkmate, resignation, timeouts: the ways a game is won.',
    lessons: [
      {
        id: 'mate-queen',
        title: 'Checkmate with the Queen',
        type: 'puzzle',
        goal: 'mate',
        fen: '7k/Q7/6K1/8/8/8/8/8 w - - 0 1',
        intro:
          'CHECKMATE means the king is attacked and has no way out: it cannot move, block or capture. That wins the game. Your queen and king work together here. Checkmate in one move!',
        hint: 'Put the queen right next to the black king, where your own king protects her.',
        success: 'Queen + king teamwork. The king protects the queen so the enemy king cannot take her.',
      },
      {
        id: 'mate-rook',
        title: 'Checkmate with the Rook',
        type: 'puzzle',
        goal: 'mate',
        fen: '7k/8/6K1/8/8/8/8/R7 w - - 0 1',
        intro:
          'Your king takes away the escape squares on the 7th rank. Your rook just needs to give check along the edge. Checkmate in one!',
        hint: 'Which rank is the black king stuck on?',
        success: 'The enemy king on the edge of the board is easy to mate. Push kings to the edge!',
      },
      {
        id: 'back-rank',
        title: 'Back-Rank Mate',
        type: 'puzzle',
        goal: 'mate',
        fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1',
        intro:
          "Black's own pawns are trapping the king on the back rank. This is one of the most common checkmates in real games. Find it!",
        hint: 'A rook on the 8th rank...',
        success:
          'Back-rank mate! Defensive tip for YOUR games: give your king a little air (a pawn move like h3) when the time is right.',
      },
      {
        id: 'smothered',
        title: 'Smothered Mate',
        type: 'puzzle',
        goal: 'mate',
        fen: '6rk/6pp/8/4N3/8/8/8/6K1 w - - 0 1',
        intro:
          'The black king is surrounded by its own pieces. Only one piece can give check by jumping in. Checkmate in one!',
        hint: 'Knights jump. Which square attacks h8?',
        success: 'Smothered mate: the king suffocated by its own army. A beautiful pattern.',
      },
      {
        id: 'fools-mate',
        title: "Fool's Mate (as Black)",
        type: 'puzzle',
        goal: 'mate',
        playerColor: 'black',
        fen: 'rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq g3 0 2',
        intro:
          'White opened with f3 and g4, two terrible moves that open the diagonal to their king. You are Black. Win the game in ONE move: the fastest checkmate possible.',
        hint: 'Your queen can reach the e1-h4 diagonal.',
        success: 'Lesson: never weaken the pawns in front of your king early. Develop your pieces instead.',
      },
      {
        id: 'two-rooks',
        title: 'Ladder Mate (Two Rooks)',
        type: 'play',
        goal: 'checkmate',
        level: 4,
        fen: '4k3/8/8/8/8/8/8/RR4K1 w - - 0 1',
        intro:
          'Now do it for real against Stockfish at full strength. Use the "ladder": one rook cuts off a rank, the other gives check, and they take turns climbing up the board. Push the king to the 8th rank and mate it.',
        hint: 'Rook 1 guards a rank, rook 2 checks on the next rank. Keep rooks far from the king so it cannot attack them.',
        success: 'Ladder mate mastered. You can now win any game where you have two rooks vs a bare king.',
      },
      {
        id: 'first-win',
        title: 'Win Your First Game',
        type: 'play',
        goal: 'win',
        level: 0,
        fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
        intro:
          'A full game against Stockfish on its weakest level. Win by checkmate, or play so well that it RESIGNS (gives up when hopelessly lost; that also counts as a win). Your coach grades every move.',
        hint: 'Control the center, develop knights and bishops, castle. Then look for free pieces.',
        success: 'Your first win! Every win counts the same: checkmate, resignation or timeout.',
      },
    ],
  },
  {
    id: 'ch2',
    title: 'Ch 2: Starting the Game with White',
    summary: 'Center, develop, castle. e4 and d4 openings, and Scholar\'s Mate.',
    lessons: [
      {
        id: 'center',
        title: 'Principle 1: The Center',
        type: 'puzzle',
        goal: 'any',
        setup: [],
        accept: {
          e2e4: 'The King\'s Pawn. It grabs the center and opens lines for your queen and bishop.',
          d2d4: 'The Queen\'s Pawn. It grabs the center and is already protected by your queen.',
        },
        intro:
          'Every good opening follows three rules: CENTER, DEVELOP, CASTLE. The four center squares (e4, d4, e5, d5) are the most important on the board: pieces there control the most squares. Make your first move: grab the center with a pawn!',
        hint: 'Push a center pawn two squares: the e-pawn or the d-pawn.',
        success: 'Rule 1 done: you own a piece of the center. The two most popular first moves in chess history are exactly these.',
      },
      {
        id: 'develop-knight',
        title: 'Principle 2: Develop Knights',
        type: 'puzzle',
        goal: 'any',
        setup: ['e2e4', 'e7e5'],
        accept: {
          g1f3: 'Perfect. The knight develops toward the center AND attacks Black\'s e5 pawn. Developing with a threat gains time.',
          b1c3: 'Good. The knight develops toward the center and protects your e4 pawn.',
        },
        wrong: {
          g1h3: 'Knight on the rim is dim! From h3 it controls only a few squares. Bring it toward the center instead.',
          b1a3: 'Knight on the rim is dim! From a3 it controls only a few squares. Bring it toward the center instead.',
          d1h5: 'Bringing the queen out this early lets Black attack her with gain of time. Develop a knight first.',
        },
        intro:
          'DEVELOP means bringing your pieces off the back rank so they can fight. Knights usually come out first because they need just one move to reach good squares. Develop a knight toward the center.',
        hint: 'Knights belong on f3 and c3: they point at the center.',
        success: 'Rule of thumb: knights before bishops, and always toward the center.',
      },
      {
        id: 'develop-bishop',
        title: 'Principle 2: Develop Bishops',
        type: 'puzzle',
        goal: 'any',
        setup: ['e2e4', 'e7e5', 'g1f3', 'b8c6'],
        accept: {
          f1c4: 'The Italian bishop. It aims straight at f7, the weakest square in Black\'s camp (only the king defends it).',
          f1b5: 'The Spanish bishop (Ruy Lopez). It pressures the knight that defends e5.',
        },
        wrong: {
          f1e2: 'Be2 is safe but passive. Find a more active square for the bishop.',
          f1d3: 'On d3 the bishop blocks your own d-pawn, so your other pieces get stuck. Find a better square.',
        },
        intro:
          'Your e-pawn opened a diagonal for your light-squared bishop. Develop it to an ACTIVE square where it puts pressure on Black.',
        hint: 'Look at the diagonals toward f7, or toward the knight on c6.',
        success: 'Your kingside is almost empty now. And that means you are ready for rule 3...',
      },
      {
        id: 'castle-now',
        title: 'Principle 3: Castle!',
        type: 'puzzle',
        goal: 'any',
        setup: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5'],
        accept: { e1g1: 'Castled! Your king hides behind pawns and your rook comes toward the center files.' },
        intro:
          'Center: done. Develop: knight and bishop out. Now CASTLE: tuck your king into safety before the fighting starts in the middle.',
        hint: 'Drag your king two squares toward the h1 rook.',
        success: 'CENTER, DEVELOP, CASTLE. If you only remember one thing about openings, remember these three words.',
      },
      {
        id: 'italian-drill',
        title: 'Opening Drill: Italian Game',
        type: 'puzzle',
        goal: 'line',
        setup: [],
        solution: ['e2e4', 'e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'e1g1', 'g8f6', 'd2d3'],
        notes: [
          'Center pawn. Rule 1.',
          'Black mirrors you and claims the center too.',
          'Knight develops and attacks e5.',
          'Black defends e5 with a developing move. Good chess from both sides!',
          'The Italian bishop, eyeing f7.',
          'Black copies: the bishop eyes YOUR f2 square.',
          'King safety first. Rule 3 done.',
          'Black attacks your e4 pawn.',
          'Calm and solid: d3 protects e4 and opens a path for your dark-squared bishop.',
        ],
        intro:
          'Time to learn a real opening: the Italian Game, one of the oldest and best openings for beginners. I will play Black. Play White\'s moves and I will explain each one. Start with the King\'s Pawn.',
        hint: 'Follow the plan: center pawn, knight to f3, bishop to c4, castle, d3.',
        success: 'You know the Italian Game! Notice every move followed CENTER, DEVELOP, CASTLE.',
      },
      {
        id: 'qg-drill',
        title: "Opening Drill: Queen's Gambit",
        type: 'puzzle',
        goal: 'line',
        setup: [],
        solution: ['d2d4', 'd7d5', 'c2c4', 'e7e6', 'b1c3', 'g8f6', 'c1g5', 'f8e7', 'e2e3', 'e8g8', 'g1f3'],
        notes: [
          'The Queen\'s Pawn: center, already protected by your queen.',
          'Black claims the center too.',
          'The Queen\'s Gambit! You offer a pawn to pull Black\'s d-pawn away from the center.',
          'Black declines the gambit and keeps a strong center. This is the Queen\'s Gambit Declined.',
          'Knight develops and adds pressure on d5.',
          'Black develops and defends d5 again.',
          'The bishop pins the f6 knight to the queen. Now that knight cannot help defend d5.',
          'Black breaks the pin and gets ready to castle.',
          'Opens the path for your other bishop.',
          'Black castles. King safe.',
          'Develop the last minor piece. Next you castle too.',
        ],
        intro:
          'Now an opening that starts with the d-pawn: the Queen\'s Gambit, a favourite of world champions. I play Black. Begin with the Queen\'s Pawn two squares.',
        hint: 'd4, then c4 (the gambit), then knights and bishops toward the center.',
        success: 'Queen\'s Gambit learned! d4 openings are slower and more strategic than e4 openings, but the rules are the same.',
      },
      {
        id: 'scholars-mate',
        title: "Scholar's Mate (Attack)",
        type: 'puzzle',
        goal: 'mate',
        setup: ['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5', 'g8f6'],
        intro:
          'This is Scholar\'s Mate, the trap that wins more beginner games than any other. Your queen and bishop both aim at f7. Black just attacked your queen with Nf6... but missed something huge. Checkmate in one!',
        hint: 'f7 is attacked twice and defended only by the king.',
        success:
          'Scholar\'s Mate! Queen + bishop on f7. It works against beginners, but strong players defend easily. Next lesson: how to stop it.',
      },
      {
        id: 'stop-scholars',
        title: "Stopping Scholar's Mate",
        type: 'puzzle',
        goal: 'any',
        playerColor: 'black',
        setup: ['e2e4', 'e7e5', 'f1c4', 'b8c6', 'd1h5'],
        accept: {
          g7g6: 'The best defence. It blocks the queen\'s path to f7 AND attacks her, so White loses time. Just watch out for Qf3 next, hitting f7 again; then answer Nf6.',
          d8e7: 'Solid. The queen guards f7, and your e5 pawn too.',
          d8f6: 'It guards f7, but the queen blocks your knight\'s best square. g6 was even better.',
        },
        wrong: {
          g8f6: 'NO! That attacks the queen but leaves f7 undefended: Qxf7 is CHECKMATE. That is the exact trap from the last lesson.',
          f8c5: 'The bishop develops, but f7 is still undefended: Qxf7 is CHECKMATE!',
        },
        intro:
          'Now you are Black, and White is going for Scholar\'s Mate: queen on h5 and bishop on c4 both aim at f7. The queen is ALSO attacking your e5 pawn. Find a move that stops the checkmate threat.',
        hint: 'Either guard f7, or block the queen\'s path and attack her at the same time.',
        success: 'Threat stopped. Always ask: "What does my opponent want to do next?" before you move.',
      },
      {
        id: 'opening-game',
        title: 'Practice Game: Play the Opening',
        type: 'play',
        goal: 'win',
        level: 1,
        setup: [],
        intro:
          'A full game against Stockfish, one level stronger than before. Focus on the opening: center, develop, castle. I will warn you when you break an opening rule, and grade every move.',
        hint: 'Center pawn, knights out, bishops out, castle. Then look for free pieces and checks.',
        success: 'You won with good opening play! Strong openings make the rest of the game so much easier.',
      },
    ],
  },
  {
    id: 'ch3',
    title: 'Ch 3: Starting the Game with Black',
    summary: 'Traditional, setup-based and building-block openings.',
    lessons: [
      {
        id: 'answer-e4',
        title: 'Answering 1.e4',
        type: 'puzzle',
        goal: 'any',
        playerColor: 'black',
        setup: ['e2e4'],
        accept: {
          e7e5: 'The classical answer. You claim your share of the center right away, exactly like White did.',
          c7c5: 'The Sicilian Defence! You fight for d4 from the side. Sharp and very popular.',
          e7e6: 'The French Defence. You prepare d5 to hit White\'s e4 pawn next move.',
          c7c6: 'The Caro-Kann. Like the French, but your light-squared bishop stays free.',
          d7d5: 'The Scandinavian. You hit e4 immediately. We will study it in Chapter 11.',
        },
        wrong: {
          f7f6: 'This weakens your king badly and takes the best square from your knight. Remember Fool\'s Mate!',
          g7g5: 'This weakens your kingside and does nothing for the center.',
          h7h5: 'Edge pawn moves do not fight for the center. Claim e5 or d5.',
          a7a5: 'Edge pawn moves do not fight for the center. Claim e5 or d5.',
          g8h6: 'Knight on the rim is dim! Try a center pawn first.',
          b8a6: 'Knight on the rim is dim! Try a center pawn first.',
        },
        intro:
          'Playing Black is different: White moves first, so you REACT. The good news is the same three rules apply: center, develop, castle. White opened with 1.e4. Answer it by fighting for the center.',
        hint: 'The simplest answer copies White: push your e-pawn two squares.',
        success: 'Black\'s first job is to make sure White cannot take the whole center for free.',
      },
      {
        id: 'answer-d4',
        title: 'Answering 1.d4',
        type: 'puzzle',
        goal: 'any',
        playerColor: 'black',
        setup: ['d2d4'],
        accept: {
          d7d5: 'The classical answer. You stop White from playing e4 easily and take your share of the center.',
          g8f6: 'A flexible move. The knight develops AND stops e4. This is how the King\'s Indian Defence begins!',
        },
        wrong: {
          g7g5: 'This weakens your kingside and does nothing for the center.',
          h7h5: 'Edge pawn moves do not fight for the center.',
          a7a5: 'Edge pawn moves do not fight for the center.',
          b8a6: 'Knight on the rim is dim!',
          g8h6: 'Knight on the rim is dim!',
        },
        intro: 'Now White opened with 1.d4, the Queen\'s Pawn. How do you fight for the center against it?',
        hint: 'Copy White with your d-pawn, or develop the knight that controls e4.',
        success: 'Against d4, Black\'s key square is e4: if White gets both e4 and d4 easily, White is happy.',
      },
      {
        id: 'black-italian',
        title: 'Traditional: Italian as Black',
        type: 'puzzle',
        goal: 'line',
        playerColor: 'black',
        setup: ['e2e4'],
        solution: ['e7e5', 'g1f3', 'b8c6', 'f1c4', 'f8c5', 'c2c3', 'g8f6', 'd2d3', 'd7d6', 'e1g1', 'e8g8'],
        notes: [
          'Center pawn. You mirror White.',
          'White develops and attacks e5.',
          'You defend e5 with a developing move. Never just defend with a pawn when a piece can do it.',
          'White\'s bishop aims at f7.',
          'Your bishop aims right back at f2.',
          'White prepares d4 to build a big center.',
          'You develop and hit e4. Make White defend!',
          'White defends calmly.',
          'Solid: e5 is protected and your other bishop can come out.',
          'White castles.',
          'You castle too. Center, develop, castle: complete!',
        ],
        intro:
          'TRADITIONAL openings: Black meets White head-on in the center and copies the good ideas. You already know this opening from the White side. Now play it as Black. White opened 1.e4.',
        hint: 'Mirror White: e5, Nc6, Bc5, Nf6, d6, castle.',
        success: 'You can now play the Italian from BOTH sides. Traditional openings follow the principles directly.',
      },
      {
        id: 'black-qgd',
        title: "Traditional: Queen's Gambit Declined",
        type: 'puzzle',
        goal: 'line',
        playerColor: 'black',
        setup: ['d2d4'],
        solution: ['d7d5', 'c2c4', 'e7e6', 'b1c3', 'g8f6', 'c1g5', 'f8e7', 'e2e3', 'e8g8'],
        notes: [
          'Claim the center.',
          'The Queen\'s Gambit: White offers a pawn.',
          'You decline. e6 makes your d5 pawn rock solid.',
          'More pressure on d5.',
          'Develop and defend d5 a second time.',
          'White pins your knight to the queen.',
          'Break the pin and prepare to castle. Two goals with one move.',
          'White opens a path for the other bishop.',
          'Castled. Your position is solid as a rock: this is why world champions trust the QGD.',
        ],
        intro:
          'Another traditional opening: Black\'s side of the Queen\'s Gambit. You played it as White in Chapter 2. Now defend it as Black. White opened 1.d4.',
        hint: 'd5, then e6 to support it, then knight, bishop and castle.',
        success: 'Solid and simple. A great choice when you want a calm game against 1.d4.',
      },
      {
        id: 'kid-setup',
        title: "Setup: King's Indian Defence",
        type: 'puzzle',
        goal: 'line',
        playerColor: 'black',
        setup: ['d2d4'],
        solution: ['g8f6', 'c2c4', 'g7g6', 'b1c3', 'f8g7', 'e2e4', 'd7d6', 'g1f3', 'e8g8', 'f1e2', 'e7e5'],
        notes: [
          'The knight develops and controls e4.',
          'White grabs more space.',
          'You prepare to put the bishop on g7. This is called a FIANCHETTO.',
          'White develops and eyes e4.',
          'The King\'s Indian bishop. From g7 it watches the whole long diagonal toward the center.',
          'White builds a huge center with pawns on c4, d4 and e4. You let it happen on purpose!',
          'Your pawn takes control of e5 and opens the way for your other bishop.',
          'White develops.',
          'King safe behind the fianchetto.',
          'White develops the last minor piece.',
          'NOW you strike! e5 hits White\'s big center. This is the heart of the King\'s Indian.',
        ],
        intro:
          'SETUP-BASED openings: Black builds the same formation almost no matter what White does. The most famous is the King\'s Indian Defence, the opening from your book! Black lets White take the center, then attacks it. White opened 1.d4.',
        hint: 'Knight f6, pawn g6, bishop g7, pawn d6, castle, then e5.',
        success:
          'That is the King\'s Indian setup. Remember the idea: give White the center, then strike it with e5 (or c5). The bishop on g7 is your most important piece.',
      },
      {
        id: 'pirc-setup',
        title: 'Setup: Same Setup vs 1.e4',
        type: 'puzzle',
        goal: 'line',
        playerColor: 'black',
        setup: ['e2e4'],
        solution: ['d7d6', 'd2d4', 'g8f6', 'b1c3', 'g7g6', 'g1f3', 'f8g7', 'f1e2', 'e8g8'],
        notes: [
          'A quiet start that stops White\'s pawn from ever coming to e5.',
          'White takes the center with two pawns.',
          'The knight develops and attacks e4.',
          'White defends e4.',
          'Fianchetto time, just like the King\'s Indian.',
          'White develops.',
          'The same powerful bishop on g7.',
          'White develops.',
          'Castled. Look at your pieces: it is the SAME setup as the King\'s Indian!',
        ],
        intro:
          'The beauty of a setup-based opening: you can use it against almost anything. Against 1.e4 the King\'s Indian setup is called the Pirc Defence. Build the same formation: pawn d6, knight f6, pawn g6, bishop g7, castle.',
        hint: 'Pawn d6, knight f6, pawn g6, bishop g7, then castle.',
        success: 'One setup, two openings. That saves a lot of memorising when you are starting out.',
      },
      {
        id: 'build-kid',
        title: 'Building Blocks: Build Your Setup',
        type: 'play',
        goal: 'build',
        level: 1,
        playerColor: 'black',
        setup: [],
        build: [
          { square: 'f6', piece: 'bn', label: 'Knight on f6' },
          { square: 'g6', piece: 'bp', label: 'Pawn on g6' },
          { square: 'g7', piece: 'bb', label: 'Bishop on g7' },
          { square: 'd6', piece: 'bp', label: 'Pawn on d6' },
          { square: 'g8', piece: 'bk', label: 'King castled on g8' },
          { square: 'f8', piece: 'br', label: 'Rook on f8' },
        ],
        intro:
          'BUILDING BLOCKS: now Stockfish plays White and can play ANY opening. Your job is to build the King\'s Indian setup one block at a time: knight f6, pawn g6, bishop g7, pawn d6, and castle. But stay alert: if White threatens something, deal with it first! I will grade every move.',
        hint: 'Place one building block per move, but first check: is anything of mine attacked?',
        success: 'Setup complete! You can reach your favourite formation against any opening. Now you are ready to fight.',
      },
      {
        id: 'black-game',
        title: 'Practice Game as Black',
        type: 'play',
        goal: 'win',
        level: 1,
        playerColor: 'black',
        setup: [],
        intro:
          'A full game as Black against Stockfish. It moves first. Use any opening from this chapter: traditional or your King\'s Indian setup. I will grade every move and remind you of the opening rules.',
        hint: 'Center, develop, castle. Then look for loose pieces and checks.',
        success: 'You won with the Black pieces! Black is harder because White moves first, so this win counts double.',
      },
    ],
  },
  {
    id: 'ch4',
    title: 'Ch 4: Endgames I',
    summary: 'Ladder mate, king + queen mate, king + rook mate.',
    lessons: [
      {
        id: 'ladder-1',
        title: 'Ladder Mate: The Final Step',
        type: 'puzzle',
        goal: 'mate',
        fen: '4k3/R7/8/8/8/8/8/1R4K1 w - - 0 1',
        intro:
          'Endgames are where games are won. First pattern: the LADDER MATE. Two heavy pieces take turns: one guards a rank, the other gives check on the next rank. Your rook on a7 already guards the 7th rank, so the king is stuck on the edge. Finish it!',
        hint: 'One rook holds the 7th rank. The other gives check on the 8th.',
        success: 'Ladder mate! One rook holds the line, the other checks. That teamwork is the whole idea.',
      },
      {
        id: 'ladder-step',
        title: 'Ladder Mate: Climb a Step',
        type: 'puzzle',
        goal: 'any',
        fen: '8/8/8/4k3/R7/8/8/1R4K1 w - - 0 1',
        accept: {
          b1b5: 'Check on the 5th rank while the a4 rook keeps holding the 4th. The king must climb up to the 6th rank.',
        },
        intro:
          'The ladder in action. Your a4 rook is a wall on the 4th rank: the king cannot come down. Now use the OTHER rook to give check one rank higher and push the king up the board.',
        hint: 'Check on the rank right above your wall.',
        success: 'Step by step, rank by rank, the king is pushed to the edge. Next step: the rooks swap jobs.',
      },
      {
        id: 'ladder-switch',
        title: 'Ladder Mate: Rook in Danger',
        type: 'puzzle',
        goal: 'any',
        fen: '8/8/2k5/1R6/R7/8/8/6K1 w - - 0 1',
        accept: {
          b5h5: 'Perfect. The rook runs to the far side but still guards the 5th rank. The king cannot catch it now.',
          b5g5: 'Good. Far from the king and still guarding the 5th rank.',
          b5f5: 'Good. Far enough from the king, and the 5th rank is still blocked.',
          b5e5: 'That works: the king cannot reach e5, and the 5th rank is still blocked.',
        },
        wrong: {
          a4a6: 'Check, but the king simply takes your b5 rook. Save the attacked rook first!',
          b5b6: 'Check, but the king just takes the rook on b6. Keep your rooks far from the king.',
        },
        intro:
          'The most common mistake in the ladder: the enemy king walks up to your rook and attacks it. Here the king on c6 is attacking your b5 rook. Save it, but keep the 5th rank blocked!',
        hint: 'Slide the attacked rook far away along the same rank.',
        success: 'Rule: when the king comes close, move your rook to the OTHER side of the board. Then continue the ladder.',
      },
      {
        id: 'qr-ladder',
        title: 'Ladder Mate: Queen + Rook',
        type: 'play',
        goal: 'checkmate',
        level: 4,
        fen: '8/8/8/3k4/8/8/8/QR4K1 w - - 0 1',
        intro:
          'Now the full ladder with a queen and a rook against Stockfish at full strength. Same method: one piece builds the wall, the other checks one rank further. Push the king to the edge and mate it. Keep your pieces away from the enemy king!',
        hint: 'Wall, check, wall, check. If the king attacks a piece, move it to the far side of the board.',
        success: 'Queen and rook ladder done. With this much power you should never fail to mate.',
      },
      {
        id: 'kq-mate-1',
        title: 'King + Queen: The Final Blow',
        type: 'puzzle',
        goal: 'mate',
        fen: 'k7/8/1K6/8/8/8/8/5Q2 w - - 0 1',
        intro:
          'Now with just ONE heavy piece. With a king and queen against a bare king, your king must help: it takes away escape squares, and the queen gives the final check. The black king is in the corner. Checkmate in one!',
        hint: 'Your king guards a7 and b7. Which queen check also covers b8?',
        success: 'King and queen working together. The queen cannot mate alone. She needs her king.',
      },
      {
        id: 'kq-stalemate',
        title: 'King + Queen: Beware Stalemate!',
        type: 'puzzle',
        goal: 'mate',
        fen: '7k/5K2/8/8/8/8/8/6Q1 w - - 0 1',
        intro:
          'DANGER! The biggest trap in this endgame is STALEMATE: if the enemy king is not in check but has no legal move, the game is a DRAW, and you throw away your win. Find the checkmate here, and do NOT stalemate!',
        hint: 'Your move must give CHECK. A quiet queen move that only blocks squares is a stalemate.',
        success: 'Always ask before you move: "Does the enemy king still have a move?" If not, it had better be check!',
      },
      {
        id: 'kq-play',
        title: 'King + Queen Mate vs Stockfish',
        type: 'play',
        goal: 'checkmate',
        level: 4,
        fen: '8/8/8/4k3/8/8/8/3QK3 w - - 0 1',
        intro:
          'Now the whole thing against Stockfish at full strength. Method: 1) Shrink the box: place your queen a knight\'s move away from the king to trap it in a smaller and smaller area. 2) Once it is on the edge, bring YOUR king closer. 3) Mate with the queen protected by your king. And watch out for stalemate!',
        hint: 'Keep the queen a knight\'s move away from the enemy king. When it is stuck on the edge, walk your king over.',
        success: 'King and queen mate mastered! This comes up in real games all the time after a pawn promotes.',
      },
      {
        id: 'kr-mate-1',
        title: 'King + Rook: The Final Blow',
        type: 'puzzle',
        goal: 'mate',
        fen: '4k3/8/4K3/8/8/8/8/R7 w - - 0 1',
        intro:
          'King and rook against a bare king. The rook is weaker than the queen, so the kings must face each other first: this is called OPPOSITION. Your king on e6 faces the black king on e8 and takes away the 7th rank. Checkmate in one!',
        hint: 'The 7th rank is covered by your king. Check along the 8th.',
        success: 'King and rook mate: the kings face each other, and the rook checks along the edge.',
      },
      {
        id: 'kr-play',
        title: 'King + Rook Mate vs Stockfish',
        type: 'play',
        goal: 'checkmate',
        level: 4,
        fen: '8/8/8/4k3/8/8/8/R3K3 w - - 0 1',
        intro:
          'The hardest basic mate, against Stockfish at full strength. Method: 1) Use the rook to cut the king off on one side. 2) Walk your king toward it. 3) When the kings face each other, check with the rook to push it back a rank. 4) If the kings do not face each other, make a waiting move with the rook. Repeat until the edge, then mate. Remember the 50-move rule!',
        hint: 'Rook cuts off, your king approaches. Check only when the kings stand face to face.',
        success: 'King and rook mate done. Now you can convert every basic winning endgame!',
      },
    ],
  },
  {
    id: 'ch5',
    title: 'Ch 5: Endgames II',
    summary: 'Middlegame checkmates: solo acts, two-piece mates, removing the defender.',
    lessons: [
      {
        id: 'solo-backrank',
        title: 'Solo Act: Back-Rank Mate',
        type: 'puzzle',
        goal: 'mate',
        fen: '6k1/1p3ppp/b1n2r2/8/8/5P2/5KPP/4R3 w - - 0 1',
        intro:
          'Checkmates are not only for the endgame. Look for them at EVERY move, even with lots of pieces around. A "solo act" is a mate delivered by a single piece. You are way behind in material here, but Black\'s king is locked in by its own pawns. Checkmate in one!',
        hint: 'Black\'s king cannot leave the 8th rank in time.',
        success: 'Back-rank mate! Material means nothing once the king is checkmated. Always check whether the enemy king has an escape square.',
      },
      {
        id: 'solo-diagonal',
        title: 'Solo Act: The Diagonal',
        type: 'puzzle',
        goal: 'mate',
        fen: 'r1q1rnbk/pp5p/1bpp2p1/4p1B1/2P5/P1N2N2/1PPQ1PPP/R4RK1 w - - 0 1',
        intro:
          'Black\'s king sits in the corner, surrounded by its own pieces. That looks safe, but those pieces take away all its squares. One bishop move ends the game. Checkmate in one!',
        hint: 'The g7 square is empty. Which diagonal leads to h8?',
        success: 'A lone bishop mates because the king\'s own pieces boxed it in.',
      },
      {
        id: 'smothered',
        title: 'Solo Act: Smothered Mate',
        type: 'puzzle',
        goal: 'mate',
        fen: 'r5rk/pb4pp/1pq5/2p3N1/P7/1P3PQ1/2P3PP/3RR1K1 w - - 0 1',
        intro:
          'The funniest mate in chess: the SMOTHERED mate. The king is completely surrounded by its own pieces, and a knight jumps in for the kill. Checkmate in one!',
        hint: 'A knight check cannot be blocked. Look at f7.',
        success: 'Smothered mate! The king choked on its own pieces. Knights love cramped kings in the corner.',
      },
      {
        id: 'battery-g7',
        title: 'Two Pieces: The Battery',
        type: 'puzzle',
        goal: 'mate',
        fen: '3rr1k1/5pp1/6np/8/8/2Q4P/1B3PP1/6K1 w - - 0 1',
        intro:
          'Most real checkmates use TWO pieces. Here your queen and bishop stand on the same diagonal, one behind the other. That is called a BATTERY. The queen strikes, and the bishop behind her protects her.',
        hint: 'Queen in front, bishop behind, both aiming at g7.',
        success: 'The king cannot take the queen because the bishop protects her. Batteries are deadly!',
      },
      {
        id: 'q-bishop-b7',
        title: 'Two Pieces: Queen + Bishop',
        type: 'puzzle',
        goal: 'mate',
        fen: '1k5r/ppp2p2/5npq/8/8/1QP3P1/PP3PBP/5RK1 w - - 0 1',
        intro:
          'The two pieces do not have to stand in a line. Your bishop on g2 watches the whole long diagonal from far away. Careful: Black also threatens mate on h2! Strike first.',
        hint: 'The bishop on g2 sees all the way to b7.',
        success: 'Mate on b7, with the bishop guarding from across the board. Notice Black was about to do the same thing on h2!',
      },
      {
        id: 'q-knight-g7',
        title: 'Two Pieces: Queen + Knight',
        type: 'puzzle',
        goal: 'mate',
        fen: '3rr1k1/5pp1/6np/5N2/8/2Q4P/5PP1/6K1 w - - 0 1',
        intro:
          'Same position as the battery, but now a knight is the helper instead of the bishop. A good question to train your eyes: "If I could put a knight anywhere, where would it help my queen mate?" Here it is already standing on the perfect square.',
        hint: 'The knight on f5 protects g7.',
        success: 'A knight on f5 next to a queen aiming at g7 is a killer team. Knights on h5 work too.',
      },
      {
        id: 'q-knight-b7',
        title: 'Two Pieces: Queen + Knight Again',
        type: 'puzzle',
        goal: 'mate',
        fen: '1k5r/ppp2p2/5npq/N7/8/1QP3P1/PP3P1P/5RK1 w - - 0 1',
        intro:
          'The queen-and-bishop position from before, but your bishop is gone. Luckily a knight has jumped to the rescue on a5. Checkmate in one!',
        hint: 'Which square near the king does the a5 knight protect?',
        success: 'The knight protects b7, so the queen lands there safely. A knight on c5 would do the same job.',
      },
      {
        id: 'r-bishop-1',
        title: 'Two Pieces: Rook + Bishop',
        type: 'puzzle',
        goal: 'mate',
        fen: '6k1/7p/5RpB/5p2/8/8/6K1/8 w - - 0 1',
        intro:
          'Now the rook gives check and the bishop protects it. The bishop on h6 guards the squares around Black\'s king. Checkmate in one!',
        hint: 'Which square on the 8th rank does the h6 bishop protect?',
        success: 'The rook checks, the bishop protects it and also controls g7. Teamwork!',
      },
      {
        id: 'r-bishop-2',
        title: 'Two Pieces: Rook + Far Bishop',
        type: 'puzzle',
        goal: 'mate',
        fen: '6k1/5pp1/5q1p/8/8/3B2P1/5PKP/4R3 w - - 0 1',
        intro:
          'Black made "luft", an escape square on h7 for the king. But your bishop on d3 is aiming right at h7. Use your rook. Checkmate in one!',
        hint: 'If the bishop takes away h7, the back rank is weak again.',
        success: 'The bishop took away the escape square, the rook did the rest. Luft only helps if the square is safe!',
      },
      {
        id: 'n-bishop',
        title: 'Two Pieces: Knight + Bishop',
        type: 'puzzle',
        goal: 'mate',
        fen: '5rk1/5p1p/5Bp1/8/6N1/8/6K1/8 w - - 0 1',
        intro:
          'Your bishop on f6 already guards g7 and h8. Now the knight just needs to give check. Checkmate in one!',
        hint: 'The knight on g4 can jump to a square that checks g8.',
        success: 'The knight checks, the bishop covers the escape squares. Remember this pattern around a castled king.',
      },
      {
        id: 'remove-defender',
        title: 'Next Level: Remove the Defender',
        type: 'puzzle',
        goal: 'any',
        fen: '3r1rk1/p1pq1pp1/1p2p2p/5n2/8/1PQP2P1/PBP4P/2KR1R2 w - - 0 1',
        accept: {
          f1f5: 'Removing the defender! Giving a rook (5 points) for a knight (3 points) is normally bad, but that knight was the only guard of g7. If Black takes back, Qxg7 is checkmate.',
        },
        wrong: {
          c3g7: 'Your queen and bishop aim at g7, but the knight on f5 simply takes your queen. Get rid of that knight first!',
        },
        intro:
          'Your queen and bishop form a battery on g7. But if you take on g7 right now, the knight on f5 captures your queen. When one piece is stopping your attack, attack or capture THAT piece first. This is called REMOVING THE DEFENDER.',
        hint: 'Which of your pieces can capture the knight on f5?',
        success: 'Remove the defender, then strike. It is worth giving up material when it leads to checkmate.',
      },
      {
        id: 'remove-defender-2',
        title: 'Next Level: Finish the Job',
        type: 'puzzle',
        goal: 'mate',
        fen: '3r1rk1/p1pq1pp1/1p2p2p/5n2/8/1PQP2P1/PBP4P/2KR1R2 w - - 0 1',
        setup: ['f1f5', 'e6f5'],
        intro: 'Black took your rook back, and the guard of g7 is gone. Finish it: checkmate in one!',
        hint: 'Queen and bishop, both aimed at the same square.',
        success: 'Two moves: remove the defender, then mate. That is how real attacks work.',
      },
      {
        id: 'forced-mate',
        title: 'Next Level: Forcing Moves',
        type: 'puzzle',
        goal: 'line',
        fen: '8/5p1k/4q1p1/5b2/8/P1B2P2/1PP2QP1/6K1 w - - 0 1',
        solution: ['f2h4', 'h7g8', 'h4h8'],
        notes: [
          'Check! The bishop on c3 controls g7, so the king has only one square.',
          'Black is forced to play Kg8.',
          'Checkmate! The bishop guards h8, so the king cannot take the queen.',
        ],
        intro:
          'Your bishop on c3 is like a laser aimed at h8, just missing the king. Can you FORCE the king onto that line? Use checks: they leave the opponent no choice. Mate in two!',
        hint: 'Start with a queen check on the h-file.',
        success: 'Check, forced reply, checkmate. Checks are the most forcing moves, so always look at them first.',
      },
      {
        id: 'mate-hunt',
        title: 'Practice Game: Hunt for Checkmates',
        type: 'play',
        goal: 'win',
        level: 2,
        setup: [],
        intro:
          'A full game against Stockfish. Use everything from this chapter: weak back ranks, batteries, queen plus helper, and removing defenders. Before every move ask: "Do I have a check? Is there a mate?"',
        hint: 'Look at all your checks first. Is the enemy king short of squares?',
        success: 'You won! Hunting for checkmates at every move is how strong players think.',
      },
    ],
  },
  {
    id: 'ch6',
    title: 'Ch 6: Endgames III',
    summary: 'Draws: repetition, stalemate, insufficient material. Save lost games!',
    lessons: [
      {
        id: 'perpetual',
        title: 'Repetition: Perpetual Check',
        type: 'puzzle',
        goal: 'line',
        fen: 'r4r1k/1pbb1p1p/p1q1p3/2n3Q1/2Pn4/1P4P1/P4P1P/6K1 w - - 0 1',
        solution: ['g5f6', 'h8g8', 'f6g5', 'g8h8', 'g5f6', 'h8g8', 'f6g5', 'g8h8'],
        notes: [
          'Check! The king has only one square.',
          'Black must play Kg8.',
          'Check again from g5!',
          'Black must go back to h8.',
          'And again...',
          'Kg8, forced.',
          'And again!',
          'The same position for the third time: draw by repetition!',
        ],
        intro:
          'You are down a LOT of material. You cannot win this, but you can still save the game! If the same position appears three times, the game is a draw. Black\'s king cannot escape your queen checks. Find a check that leaves only one reply, and keep repeating it.',
        hint: 'Check from f6. The king can only shuffle between h8 and g8.',
        success: 'Draw by threefold repetition! When you are losing, look for endless checks: a draw is much better than a loss.',
      },
      {
        id: 'perpetual-bishops',
        title: 'Repetition: Bishops Chase the King',
        type: 'puzzle',
        goal: 'line',
        playerColor: 'black',
        fen: 'rn1Nk2r/pp2p2p/3p2p1/1bp5/3b1Pn1/2N5/PPP3PP/R1BQK2R b - - 0 1',
        solution: ['d4f2', 'e1d2', 'f2e3', 'd2e1', 'e3f2', 'e1d2', 'f2e3', 'd2e1'],
        notes: [
          'Check! The knight on g4 protects the bishop, and the b5 bishop guards e2 and f1.',
          'White\'s only move: Kd2.',
          'Check again!',
          'White must go back to e1.',
          'And again...',
          'Kd2, forced.',
          'Be3+ once more!',
          'Same position three times: draw!',
        ],
        intro:
          'You are Black. White just grabbed your queen with the knight on d8, so you are losing big. But your two bishops and knight are right next to White\'s king. Can you check it forever?',
        hint: 'Your dark-squared bishop can check from f2.',
        success: 'Draw by repetition! White won a queen and still could not win. Never give up while you have checks.',
      },
      {
        id: 'stalemate-1',
        title: 'Stalemate: Mate, Don\'t Stalemate!',
        type: 'puzzle',
        goal: 'mate',
        fen: '7k/8/4Q2K/8/8/8/8/8 w - - 0 1',
        intro:
          'STALEMATE: the player to move is NOT in check but has no legal move. That is a draw, a heartbreaking way to throw away a win. Many queen moves here stalemate Black. Find the checkmate instead!',
        hint: 'Black\'s king must be in CHECK at the end. Use the 8th rank.',
        success: 'Checkmate, not stalemate! Before your move, always ask: "Does my opponent still have a move?"',
      },
      {
        id: 'stalemate-2',
        title: 'Stalemate: Two Queens',
        type: 'puzzle',
        goal: 'mate',
        fen: '8/2Q3K1/8/8/3k4/5Q2/8/8 w - - 0 1',
        intro:
          'Two queens! You would think anything wins. But careless moves take away every square from Black\'s king WITHOUT giving check, and that is stalemate. Find the one move that checkmates.',
        hint: 'One queen gives check, the other one already guards the escape squares.',
        success: 'Exactly! With extra queens, stalemate is the biggest danger. Slow down and count the king\'s squares.',
      },
      {
        id: 'stalemate-3',
        title: 'Stalemate: The Trap Position',
        type: 'puzzle',
        goal: 'mate',
        fen: '3N1Rnk/p5p1/Pp4P1/1Pp5/2P4P/3P4/4Q1K1/8 w - - 0 1',
        intro:
          'Look closely at Black. Every pawn is blocked, the knight on g8 is pinned by your rook, and the king has no squares. If you make a "normal" move, Black has no legal move: STALEMATE. Almost 30 of your moves throw away the win! Find a checkmate.',
        hint: 'A knight check from f7, or a queen check on the h-file.',
        success: 'Phew! In positions like this, only a CHECK keeps the game going. Always check if your opponent has a move left.',
      },
      {
        id: 'insufficient',
        title: 'Insufficient Material',
        type: 'puzzle',
        goal: 'any',
        fen: '8/8/5kn1/8/4p3/5K2/8/8 w - - 0 1',
        accept: {
          f3e4: 'Kxe4! Now Black has only a king and a knight. A knight alone can never checkmate, so the game is drawn immediately.',
        },
        intro:
          'Some pieces can NEVER checkmate on their own: a lone king, king + knight, or king + bishop. If neither side has enough to mate, the game is a draw on the spot. Black\'s pawn is checking you, and it could become a queen. Can you save the game?',
        hint: 'Your king can capture something.',
        success: 'Draw by insufficient material! Kill the last pawn and a knight alone can do nothing.',
      },
      {
        id: 'two-queens-play',
        title: 'Practice: Mate Without Stalemate',
        type: 'play',
        goal: 'checkmate',
        level: 5,
        fen: '8/8/8/3k4/8/8/8/QQ4K1 w - - 0 1',
        intro:
          'Two queens against a king, and Stockfish is defending. Checkmate quickly, but WITHOUT stalemating. Tip: use the queens like a ladder, and before each move check that the king still has a move or is in check.',
        hint: 'Roll the queens up rank by rank, one guarding while the other checks.',
        success: 'Checkmate without stalemate. You now know all the ways a game can end in a draw, and how to avoid them!',
      },
    ],
  },
  {
    id: 'ch7',
    title: 'Ch 7: Attacking, Defending & Capturing',
    summary: 'The 4 ways to defend, then tactics: forks, pins, skewers, discovered attacks.',
    lessons: [
      {
        id: 'attack-queen',
        title: 'Attack: Hit the Queen',
        type: 'puzzle',
        goal: 'any',
        fen: '2kr4/pp3r1p/1bp1q1p1/5p2/8/1P1NP3/PB2QPPP/R5K1 w - - 0 1',
        accept: {
          d3f4: 'Nf4 attacks the queen from a safe square. Black must spend a move dealing with it, and your knight stands on a great square.',
        },
        wrong: {
          d3c5: 'Nc5 attacks the queen too, but the bishop on b6 simply captures your knight. Attack from a SAFE square!',
        },
        intro:
          'Every piece "sees" squares: empty ones, enemy pieces and its own pieces. When there are no checks or captures, look for ATTACKS: make a piece see an enemy piece. Attack Black\'s queen with your knight, from a square where it cannot be taken.',
        hint: 'Your knight on d3 has two squares that hit e6. Only one of them is safe.',
        success: 'Attacking the most valuable piece forces your opponent to react. That gives YOU the initiative.',
      },
      {
        id: 'defend-capture',
        title: 'Defend #1: Capture the Attacker',
        type: 'puzzle',
        goal: 'any',
        playerColor: 'black',
        fen: '2kr4/pp3r1p/1bp1q1p1/5p2/8/1P1NP3/PB2QPPP/R5K1 w - - 0 1',
        setup: ['d3c5'],
        accept: {
          b6c5: 'Bxc5! The best defense is often to simply take the attacker. You win a knight for free.',
        },
        intro:
          'Now YOU are Black, and White\'s knight on c5 attacks your queen. There are 4 ways to defend an attacked piece: MOVE it, CAPTURE the attacker, PROTECT it, or BLOCK the attack. Moving the queen works, but there is something much better here.',
        hint: 'Which of your pieces can capture the knight?',
        success: 'Capturing the attacker is the first defense to look for. Why run when you can win material?',
      },
      {
        id: 'attack-bishop',
        title: 'Attack While Developing',
        type: 'puzzle',
        goal: 'any',
        fen: 'r3r1k1/1p3ppp/4p3/p1b5/P3PP2/5N2/6PP/R3R2K w - - 0 1',
        accept: {
          a1c1: 'Rac1 attacks the bishop AND brings your sleeping rook into the game. Two jobs with one move!',
          e1c1: 'Rec1 attacks the bishop too. Rac1 is slightly more natural because the a1 rook was doing nothing, but this works.',
        },
        intro:
          'The best attacks also improve your position. Your rook on a1 is not doing much. Can you attack Black\'s bishop on c5 with a rook?',
        hint: 'The c-file leads straight to the bishop.',
        success: 'Attacking with tempo: your opponent must react, and your piece became more active at the same time.',
      },
      {
        id: 'defend-protect',
        title: 'Defend #2: Protect It',
        type: 'puzzle',
        goal: 'any',
        playerColor: 'black',
        fen: 'r3r1k1/1p3ppp/4p3/p1b5/P3PP2/5N2/6PP/R3R2K w - - 0 1',
        setup: ['a1c1'],
        accept: {
          b7b6: 'b6 protects the bishop with a pawn. Now if the rook takes on c5, the pawn takes back, and White loses a rook (5) for a bishop (3).',
          a8c8: 'Rac8 protects the bishop with your rook. If White takes, you take back and the trade is equal.',
        },
        intro:
          'You are Black. White\'s rook attacks your bishop. Instead of running away, you can PROTECT it. When a more valuable piece (a rook) attacks a less valuable one (a bishop), protecting is often enough: taking would be a bad trade for White.',
        hint: 'A pawn or a rook can guard c5.',
        success: 'Protected! A rook will not take a protected bishop, because it would lose 2 points of material.',
      },
      {
        id: 'defend-block-check',
        title: 'Defend #3: Block the Check',
        type: 'puzzle',
        goal: 'any',
        playerColor: 'black',
        setup: ['e2e4', 'c7c5', 'g1f3', 'd7d6', 'f1b5'],
        accept: {
          c8d7: 'Bd7 blocks the check, and your bishop challenges White\'s bishop. If they trade, it is an equal trade.',
          b8c6: 'Nc6 blocks the check and develops a knight toward the center. Very natural!',
          b8d7: 'Nd7 blocks the check. It works, but it gets in the way of your bishop on c8.',
        },
        intro:
          'Sicilian Defense, move 3. White\'s bishop on b5 gives check. Your king should not move (you would lose the right to castle) and nothing can capture the bishop. So the fourth defense: BLOCK by putting a piece in between.',
        hint: 'Put a knight or the bishop on the line between b5 and e8.',
        success: 'Blocking works best when the blocking piece is protected or even attacks back.',
      },
      {
        id: 'attack-bc3',
        title: 'Attack the Queen with a Bishop',
        type: 'puzzle',
        goal: 'any',
        fen: '4r1k1/ppb2p1p/2p2qp1/8/8/P5P1/1PQB1P1P/2KR4 w - - 0 1',
        accept: {
          d2c3: 'Bc3 attacks the queen. Black cannot take the bishop, because your queen on c2 protects it: Qxc3 would lose the queen for a bishop.',
        },
        intro:
          'Black\'s queen sits on the long diagonal. Attack it with your bishop, on a square where it is protected.',
        hint: 'Your bishop on d2 can step onto the a1-h8 diagonal.',
        success: 'The queen must react. Now let us look at how Black can defend.',
      },
      {
        id: 'defend-block-attack',
        title: 'Defend #4: Block and Hit Back',
        type: 'puzzle',
        goal: 'any',
        playerColor: 'black',
        fen: '4r1k1/ppb2p1p/2p2qp1/8/8/P5P1/1PQB1P1P/2KR4 w - - 0 1',
        setup: ['d2c3'],
        accept: {
          c7e5: 'Be5 blocks the attack, and your bishop now attacks White\'s bishop in return. A block that also threatens something is the best kind.',
          f6e7: 'Moving the queen to e7 is perfectly good too. But try the block: it is the idea of this lesson!',
        },
        intro:
          'You are Black and your queen is attacked by the bishop on c3. You could move the queen, but there is a block: put a piece between the bishop and your queen. Best if that piece also attacks back!',
        hint: 'Your bishop on c7 can step onto the c3-f6 diagonal.',
        success: 'Move, capture, protect, block: you now know all four ways to defend. Next: TACTICS, the ways to win material.',
      },
      {
        id: 'fork-queen',
        title: 'Tactic: The Queen Fork',
        type: 'puzzle',
        goal: 'any',
        fen: 'r1bqk2r/ppp2ppp/4pn2/3p4/1bPP4/2NBP3/PP3PPP/R1BQ1RK1 w kq - 0 1',
        accept: {
          d1a4: 'Qa4+! Check AND an attack on the bishop on b4. Black must deal with the check, and then you take the bishop.',
        },
        intro:
          'A FORK is one piece attacking two (or more) things at once. The opponent can only save one. Where can your queen go to attack Black\'s king and the bishop on b4 at the same time?',
        hint: 'A check on the a4-e8 diagonal.',
        success: 'A fork with check is the strongest kind: the opponent has no time to save the other piece.',
      },
      {
        id: 'fork-knight',
        title: 'Tactic: The Knight Fork',
        type: 'puzzle',
        goal: 'any',
        fen: 'r2r3k/ppp2pp1/2nq1n1p/4N3/8/1P6/PBQ2PPP/R3R1K1 w - - 0 1',
        accept: {
          e5f7: 'Nxf7+! The knight checks the king and attacks the queen on d6. After the king moves, Nxd6 wins the queen.',
        },
        intro:
          'Knights are the best forkers: nothing they attack can attack them back the same way. Look at Black\'s king and queen. Is there one knight jump that hits both?',
        hint: 'f7 is attacked by your knight. What does a knight on f7 see?',
        success: 'A royal fork! King and queen at once. Always check where your knights can jump.',
      },
      {
        id: 'pin-exploit',
        title: 'Tactic: Use the Pin',
        type: 'puzzle',
        goal: 'any',
        playerColor: 'black',
        fen: 'r4rk1/pppq1ppp/2n5/4p3/4P1b1/P1N2NP1/1PP1QP1P/2R1R1K1 b - - 0 1',
        accept: {
          c6d4: 'Nd4! Your knight attacks the queen, and the knight on f3 cannot take it: it is PINNED. If Nxd4, your bishop takes the queen on e2.',
        },
        intro:
          'A PIN: a piece cannot move because a more valuable piece stands behind it. Your bishop on g4 pins White\'s knight on f3 to the queen on e2. A pinned piece is a bad defender. Attack the queen!',
        hint: 'Your knight on c6 can jump to a square next to the pinned knight.',
        success: 'The pinned knight could not help. Pins freeze pieces: pile up on them!',
      },
      {
        id: 'skewer-bishop',
        title: 'Tactic: The Skewer',
        type: 'puzzle',
        goal: 'any',
        fen: '5r2/p4p2/1p1k2p1/8/4P3/1PB2PP1/P1K5/8 w - - 0 1',
        accept: {
          c3b4: 'Bb4+! The king must move off the diagonal, and then your bishop takes the rook on f8.',
        },
        intro:
          'A SKEWER is a reversed pin: you attack a valuable piece (often the king), it moves away, and you capture the piece BEHIND it. Black\'s king and rook are on the same diagonal...',
        hint: 'Check the king from b4.',
        success: 'Skewered! The king had to step aside and the rook fell.',
      },
      {
        id: 'skewer-rook',
        title: 'Tactic: Skewer the Queen',
        type: 'puzzle',
        goal: 'any',
        fen: '8/pp2q2p/6p1/4k3/2P5/1P4P1/P5K1/2R5 w - - 0 1',
        accept: {
          c1e1: 'Re1+! The king must move, and the rook takes the queen on e7. From losing to winning in one move!',
        },
        intro:
          'Black has a queen against your rook and should be winning. But the king and queen stand on the same file. Find the skewer!',
        hint: 'Check along the e-file.',
        success: 'King and queen on one line is always dangerous. Keep an eye out for this in your own games, on both sides!',
      },
      {
        id: 'discovered-attack',
        title: 'Tactic: Discovered Attack',
        type: 'puzzle',
        goal: 'any',
        fen: '2r2rk1/pp3ppp/2n1q3/8/8/P3B1P1/1PP2PQP/1K1RR3 w - - 0 1',
        accept: {
          e3c5: 'Bc5! The bishop attacks the rook on f8, AND by moving it opened the e-file: your rook on e1 now attacks the queen. Two attacks at once!',
        },
        intro:
          'A DISCOVERED ATTACK: move one piece out of the way, and the piece behind it suddenly attacks. Your bishop on e3 is blocking your rook on e1 from seeing Black\'s queen. Move the bishop with a threat of its own!',
        hint: 'The bishop can attack a rook while uncovering the e-file.',
        success: 'Black cannot deal with both threats. Discovered attacks are like a fork made by two pieces.',
      },
      {
        id: 'discovered-check',
        title: 'Tactic: Discovered Check',
        type: 'puzzle',
        goal: 'any',
        fen: 'r6k/pbq2p1p/1p4p1/8/3N4/1P3P2/PBP3P1/2KR4 w - - 0 1',
        accept: {
          d4b5: 'Nb5+! Moving the knight uncovers a check from the b2 bishop, and the knight attacks the queen. Black must answer the check, then you take the queen.',
          d4e6: 'Ne6+! Discovered check from the b2 bishop, and the knight hits the queen. Black must answer the check and the queen falls.',
        },
        intro:
          'The most powerful discovered attack is a DISCOVERED CHECK. Your bishop on b2 aims at h8, blocked only by your own knight. Any knight move gives check! Which knight move also attacks the queen?',
        hint: 'Find a knight square that attacks c7.',
        success: 'With a discovered check, the moving piece can go almost anywhere, because the opponent must deal with the check first.',
      },
      {
        id: 'tactics-game',
        title: 'Practice Game: Find the Tactics',
        type: 'play',
        goal: 'win',
        level: 2,
        setup: [],
        intro:
          'A full game against Stockfish. Every move, check three things: Is any of my pieces attacked? Can I capture something for free? Do I have a fork, pin, skewer or discovered attack?',
        hint: 'Look for pieces that are attacked and not protected.',
        success: 'You won! Spotting attacks and tactics every move is how you beat players at your level.',
      },
    ],
  },
  // Later chapters from the book: the app shows them as coming soon until we build them.
  ...[
    ['ch8', 'Ch 8: Beginner Strategy', 'Weaknesses, space, open vs closed positions.'],
    ['ch9', 'Ch 9: Intermediate Openings', 'How to learn openings with both colours.'],
    ['ch10', 'Ch 10: Openings for White', 'London, Vienna, Alapin Sicilian.'],
    ['ch11', 'Ch 11: Openings for Black', 'Scandinavian, Caro-Kann, QGD.'],
    ['ch12', 'Ch 12: Gambits', 'Gambits for White and Black.'],
    ['ch13', 'Ch 13: Intermediate Endgames', 'Pawn, minor piece, rook and queen endgames.'],
    ['ch14', 'Ch 14: Intermediate Tactics', 'Checks, captures, attacks and more.'],
    ['ch15', 'Ch 15: Intermediate Strategy', 'Pawns, pieces, trading and a thinking checklist.'],
  ].map(([id, title, summary]) => ({ id, title, summary, lessons: [] })),
];

function fenFromSetup(fen, moves) {
  const g = new Chess(fen);
  for (const m of moves) g.move({ from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] });
  return g.fen();
}

export function allLessons() {
  return COURSE.flatMap((ch) =>
    ch.lessons.map((l) => ({ ...l, fen: fenFromSetup(l.fen || START, l.setup || []), chapterId: ch.id }))
  );
}
