// King's Indian course, Chapter 4: Systems with h2-h3 (Games 21–24).
// Positions are the book's games (checked with chess.js and Stockfish); explanations are our own words.
import { gameLink, gm, any, line, drill } from './kidGames.js';

export const CH4 = {
  id: 'kid-ch4',
  title: 'Ch 4: Systems with h2-h3',
  summary: 'White plays h3 to stop ...Ng4 and to prepare g4. Black answers with ...e5, ...Nh5 and ...f5, or with ...c5 against the Bg5 lines.',
  links: [21, 22, 23, 24].map(gameLink),
  lessons: [
    drill('kid4-makogonov-line', 'The Makogonov: 6.h3 e5 7.d5 Nh5', 21, 13, 22, [
      '...Nh5! With White\'s pawn on h3, the knight is safe on h5 and makes way for ...f5.',
      '8.g3, stopping ...Nf4.',
      '...Na6, heading for c5.', '9.Be3.',
      '...f5, the standard break.', '10.exf5.',
      '...gxf5. Black has a strong pawn centre.', '11.Ng5, eyeing e6.',
      '...Qe8, guarding e6 and getting the queen out.',
    ], {
      intro: 'Ni Hua–Ding Liren. White plays 5.Nf3 and 6.h3 (the Makogonov), so ...Ng4 is never possible. After 6...e5 7.d5, Black\'s knight jumps to h5 and ...f5 follows. Play Black.',
      hint: 'Knight to h5, then knight to a6, then the f-pawn break.',
      success: 'This is the main plan against h3 systems: ...Nh5, ...Na6–c5 and ...f5.',
    }),
    any('kid4-d5', 'Ding Liren: Strike in the Centre', gm(21, 37), {
      d5: '...d5! Black opens the centre while White\'s king is on c1. The g4 push did not slow Black down at all.',
    }, {
      wrong: {
        fxg4: 'Opening the g-file only helps White\'s rook. Stockfish says this costs about two pawns.',
        Bd7: 'Too slow. Black must use his central pawns right now.',
      },
      intro: 'Ni Hua–Ding Liren. White has castled queenside and just pushed 19.g4 to attack f5. What is Black\'s best reply?',
      hint: 'Use your c- and d-pawns: they are ready to roll towards White\'s king.',
      success: 'When the kings are on opposite sides, the central pawns become attackers. Ding Liren won this game.',
    }),
    any('kid4-nc5', 'Ding Liren: Don\'t Grab Too Soon', gm(21, 41), {
      Nc5: '...Nc5! The e4 knight steps back and hits the queen. Black\'s d-pawn still threatens the e3 bishop.',
    }, {
      wrong: { Bxf5: 'This loses a piece: after Nxf5 Rxf5 Qxe4 the e4 knight falls. Safety first.' },
      intro: 'White played 21.gxf5. The f5 pawn looks free, but your e4 knight is loose. What should Black do?',
      hint: 'Move the e4 knight to a square where it gains time.',
      success: 'Before you grab a pawn, check which of your pieces are undefended.',
    }),
    drill('kid4-barbot-line', 'Makogonov with 9.Be2: The ...c6 Break', 22, 17, 30, [
      '...f5.', '10.exf5.', '...gxf5.', '11.Bg5, hitting the queen on d8.',
      '...Nf6, bringing the knight back to the centre.', '12.Qc2.',
      '...h6, asking the bishop.', '13.Be3.',
      '...c6! Opening the c-file before White\'s king arrives on the queenside.', '14.0-0-0.',
      '...cxd5.', '15.cxd5.', '...Bd7, with ...Rc8 next: Black attacks down the c-file.',
    ], {
      intro: 'Barbot–Van Foreest. A similar setup, but White develops with 9.Be2. Black plays ...f5, then opens the c-file with ...c6. Play Black.',
      hint: 'The usual ...f5, bring the knight back to f6, then ...c6.',
      success: 'With White castled queenside, the open c-file is Black\'s highway. Jorden van Foreest won this game.',
    }),
    any('kid4-rxe4', 'Van Foreest: Take Back the Piece', gm(22, 73), {
      Rxe4: '...Rxe4! Black wins the knight back, and the game is level again. Van Foreest went on to win.',
    }, {
      wrong: { Qf4: 'Too clever. White keeps the extra piece and Stockfish says Black is lost.' },
      intro: 'Barbot–Van Foreest. White just took on c2 with the queen. Pieces are hanging everywhere. What is Black\'s move?',
      hint: 'A rook capture in the centre.',
      success: 'In sharp positions, count the material after every capture.',
    }),
    drill('kid4-nh2-line', 'Makogonov with 9.Nh2', 23, 17, 24, [
      '...Nc5, hitting e4.', '10.Be3.', '...a5, securing c5 for the knight.', '11.Bg2.',
      '...b6, a second guard for c5.', '12.0-0.',
      '...Qe8. Black is solid and can choose between ...f5 and queenside play.',
    ], {
      intro: 'Lopez Martinez–Cuenca Jimenez. With 9.Nh2 White prepares f4 or Ng4. Black parks a knight on c5 and holds it there. Play Black.',
      hint: 'Knight to c5, then support it with the a- and b-pawns.',
      success: 'A knight on c5 that cannot be kicked by b4 is a great piece. This game was drawn.',
    }),
    any('kid4-rxa4', 'Cuenca: Grab the Queenside Pawn', gm(23, 75), {
      Rxa4: '...Rxa4! The a4 pawn was weak and Black\'s rooks now break into White\'s queenside. Stockfish gives Black over a pawn\'s advantage.',
    }, {
      wrong: { Qa8: 'Too passive. White\'s queenside pawn can simply be taken now.' },
      intro: 'Lopez Martinez–Cuenca Jimenez. White just played 38.Nd5. What should Black do?',
      hint: 'Look at White\'s weak a-pawn.',
      success: 'Pawns that have advanced far from home are often weak targets.',
    }),
    drill('kid4-bg5-line', 'Against 5.h3 and 6.Bg5: ...c5!', 24, 9, 24, [
      '...0-0.', '6.Bg5.', '...c5! Hit the centre at once, just like against the Sämisch.',
      '7.d5.', '...e6.', '8.Bd3.', '...exd5.', '9.exd5.', '...Nbd7, heading for e5.', '10.Nf3.',
      '...Re8+! White cannot castle without losing time.', '11.Kf1.',
      '...Ne5.', '12.Nxe5.', '...Rxe5. White\'s king is stuck in the centre.',
    ], {
      intro: 'Movsesian–Ding Liren. White plays 5.h3 and 6.Bg5 without Nf3. Black\'s answer is ...c5 and an open e-file. Play Black.',
      hint: 'Castle, strike with ...c5, open the e-file with ...e6, and check on e8.',
      success: 'The Re8+ check left White\'s king in the middle. Now find Ding Liren\'s brilliant follow-up.',
    }),
    any('kid4-b5', 'Ding Liren: The ...b5 Sacrifice', gm(24, 25), {
      b5: '...b5! A pawn sacrifice. If Nxb5 then ...Ne4! and Black\'s pieces fly into play.',
    }, {
      wrong: { Qe7: 'Too slow. Stockfish says this is clearly worse for Black: White consolidates.' },
      intro: 'Movsesian–Ding Liren. White\'s king is stuck on f1 and he wants to finish development. Can you find an inventive way to activate Black\'s game?',
      hint: 'Give a queenside pawn to open lines and gain time.',
      success: 'A pawn is a small price for open lines against a king that cannot castle.',
    }),
    line('kid4-ne4', 'Ding Liren: The Knight Jump', gm(24, 27), 'Ne4 Bxe4 Rxg5', [
      '...Ne4! The knight attacks the queen on d2 and the bishop on g5.',
      '15.Bxe4, removing the knight.',
      '...Rxg5. Black wins the bishop back. He is a pawn down but White\'s king and h1 rook are stuck.',
    ], {
      intro: 'White took the pawn with 14.Nxb5. How does Black follow up?',
      hint: 'A knight jump that attacks both the queen and the g5 bishop.',
      success: 'Black has long-term play for the pawn. Watch the attack in the next lesson.',
    }),
    any('kid4-qh4', 'Ding Liren: Attack on the Dark Squares', gm(24, 33), {
      Qh4: '...Qh4! The queen joins the rook on g3 and the dark squares around White\'s king are very weak. Black is better.',
    }, {
      wrong: { Bf5: 'This allows White to untangle. Stockfish says it loses a lot.' },
      intro: 'Movsesian–Ding Liren. White played 16.f4?! and 17.Qf2 to trap your g3 rook. How should Black continue?',
      hint: 'Bring the queen next to your rook.',
      success: 'Ding Liren won a fine attacking game. Play through the full game in the links.',
    }),
  ],
};
