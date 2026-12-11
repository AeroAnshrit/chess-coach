// Course for "The King's Indian Defence: Move by Move" (Sam Collins).
// Positions and moves come from the book's games and exercises (checked with chess.js and Stockfish);
// the explanations are written fresh for this app.
import { gameLink, uci, setup, mv } from './kidGames.js';
import { CH2 } from './kid2.js';

// ---- Chapter 1 positions ----
const FIAN = 'd4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6 Nc3 e5';
const FIAN_D5 = `${FIAN} d5 Nb8`;
const B4_LINE = `${FIAN_D5} b4 a5 bxa5 Rxa5 Nd2 Nfd7 Nb3 Ra8 a4 Na6 Ba3 f5 e4 f4 Nb5`;
const H3_POS = `${B4_LINE} Rf7 Qd3 Bf8 Rfd1 h5 Qc3 h4 g4`;
const G1_12 = `${FIAN_D5} e4 a5 Ne1 Na6 Nd3 Nd7 Be3 f5`;
const F4_POS = `${G1_12} f4 exf4 gxf4`;
const G1_23 = `${G1_12} Qd2 Nac5 Nxc5 Nxc5 Rae1 b6 f4 Ba6 b3 Qf6 Rc1 Rae8 exf5 Qxf5 fxe5 Qxe5 Rxf8+ Rxf8 Nb5 Bxb5 cxb5`;
const EXCH = 'd4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O c4 d6 O-O Nc6 Nc3 e5 dxe5';
const G2_14 = `${EXCH} dxe5 Bg5 Be6 Qa4 Qc8 Rfd1 Nd7 Nd5 e4 Nd2 Nb6 Qxc6`;
const B3 = 'd4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d6 b3';
const BOTVINNIK = 'c4 Nf6 Nc3 g6 g3 Bg7 Bg2 O-O e4 d6 Nge2 c5 O-O Nc6 d4';
const HEN = 'Nf3 Nf6 c4 g6 b4 Bg7 Bb2 O-O g3 d6 Bg2 e5 O-O a5 a3 e4 Ng5 Re8 d3 exd3 exd3';

const CH1 = {
  id: 'kid-ch1',
  title: 'Ch 1: The Fianchetto Variation',
  summary: 'White puts his bishop on g2. Black answers with ...Nc6 and ...e5, then attacks on the kingside.',
  links: [1, 2, 3, 4].map(gameLink),
  lessons: [
    {
      id: 'kid-build',
      title: 'Build the King\'s Indian',
      type: 'play',
      goal: 'build',
      level: 1,
      playerColor: 'black',
      setup: ['d2d4'],
      build: [
        { square: 'f6', piece: 'bn', label: 'Knight on f6' },
        { square: 'g6', piece: 'bp', label: 'Pawn on g6' },
        { square: 'g7', piece: 'bb', label: 'Bishop on g7' },
        { square: 'g8', piece: 'bk', label: 'King castled on g8' },
        { square: 'd6', piece: 'bp', label: 'Pawn on d6' },
      ],
      intro:
        'Welcome to the King\'s Indian Defence! Black lets White build a big pawn centre, then attacks it later. First the basic setup: knight f6, pawn g6, bishop g7, castle, pawn d6. The bishop on g7 is the soul of this opening. It also works against 1.c4 and 1.Nf3.',
      hint: 'Knight f6, pawn g6, bishop g7, castle short, pawn d6.',
      success: 'That is the King\'s Indian setup. Next comes the big decision: when and how to strike at the centre with ...e5 or ...c5.',
    },
    {
      id: 'kid-fian-line',
      title: 'Fianchetto: Play the Main Line',
      type: 'puzzle',
      goal: 'line',
      playerColor: 'black',
      setup: ['d2d4'],
      solution: uci('d4', 'Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6 Nc3 e5 d5 Nb8 e4 a5'),
      notes: [
        '...Nf6.',
        '2.c4.',
        '...g6, preparing the bishop.',
        '3.Nf3.',
        '...Bg7.',
        '4.g3: the Fianchetto Variation. White copies your bishop setup.',
        '...0-0. King safe first.',
        '5.Bg2.',
        '...d6.',
        '6.0-0.',
        '...Nc6! The book\'s choice. The knight helps the ...e5 push.',
        '7.Nc3, the most popular move.',
        '...e5! The typical King\'s Indian strike at the dark squares in the centre.',
        '8.d5, gaining space and hitting your knight.',
        '...Nb8! Back home. You lost two moves, but White has closed the centre, so the play moves to the wings: White on the queenside, you on the kingside.',
        '9.e4.',
        '...a5! This slows White\'s queenside play (b2-b4) and frees a5 and c5 for your knights.',
      ],
      intro:
        'The Fianchetto Variation: White develops calmly with g3 and Bg2. The book recommends an early ...Nc6 and ...e5. Play Black and follow the main line.',
      hint: 'Develop the kingside first: Nf6, g6, Bg7, castle, d6. Then the knight goes to c6 and the e-pawn goes to e5.',
      success: 'This is the structure from Naumann–Naiditsch. Black\'s plan: knights to c5, then ...f5 on the kingside.',
    },
    {
      id: 'kid-b4-a5',
      title: 'Stop White\'s b4 Push',
      type: 'puzzle',
      goal: 'any',
      playerColor: 'black',
      setup: setup(`${FIAN_D5} b4`),
      accept: {
        [mv(`${FIAN_D5} b4`, 'a5')]: '...a5! The typical answer. If White defends with a3, then ...axb4 axb4 Rxa1 wins material, because the b4 pawn is pinned against the rook on a1.',
      },
      intro:
        'White grabbed queenside space with 9.b4, planning c5 to break your centre. You need to hit that pawn chain before it rolls forward. Which move?',
      hint: 'Use a pawn to attack b4 from the side.',
      success: 'Remember this: in the King\'s Indian, ...a5 is the standard answer to b4. In Almasi–Mazé White took with bxa5 and Black regrouped his knights very well.',
    },
    {
      id: 'kid-rf7',
      title: 'The Typical ...Rf7 Regroup',
      type: 'puzzle',
      goal: 'any',
      playerColor: 'black',
      setup: setup(B4_LINE),
      accept: {
        [mv(B4_LINE, 'Rf7')]: '...Rf7! A classic King\'s Indian regroup. The rook guards the 7th rank and can later swing to g7 or h7 for the attack. Next comes ...Bf8 to protect d6.',
        [mv(B4_LINE, 'h5')]: '...h5 is also very strong (Stockfish even prefers it slightly). It is the same plan: you push the kingside pawns. The book\'s move ...Rf7 comes first in the game.',
      },
      intro:
        'From Almasi–Mazé (the 9.b4 line). Your pawn is on f4 and space on the kingside is yours. Find the standard regrouping move that improves your pieces and guards d6 and c5.',
      hint: 'A rook can do two jobs from the 7th rank.',
      success: 'The game went ...Rf7, ...Bf8, and then ...h5-h4. You will see ...Rf7 again and again in this book.',
    },
    {
      id: 'kid-h3-strike',
      title: 'Think Prophylactically: ...h3!',
      type: 'puzzle',
      goal: 'any',
      playerColor: 'black',
      setup: setup(H3_POS),
      accept: {
        [mv(H3_POS, 'h3')]: '...h3! White wanted h3 to support g4 and lock the kingside forever. Now the h-file opens and the g4 pawn is weak. Black went on to win.',
      },
      wrong: {
        [mv(H3_POS, 'Nf6')]: 'Too slow. White plays h3, the kingside closes and you have no pawn breaks left. Ask what White wants first!',
      },
      intro:
        'Prophylaxis: first ask what your opponent wants. White just played g4. What move would he like next, and how can you stop it?',
      hint: 'White wants h2-h3 to defend g4. Can your h-pawn get there first?',
      success: 'Always ask "what does my opponent want?" Here, one pawn move kept your attack alive.',
    },
    {
      id: 'kid-bxc3',
      title: 'Give Up the Great Bishop?',
      type: 'puzzle',
      goal: 'any',
      playerColor: 'black',
      setup: setup(F4_POS),
      accept: {
        [mv(F4_POS, 'Bxc3')]: '...Bxc3! It feels wrong to give up your King\'s Indian bishop, but after bxc3 fxe4 White\'s pawns are smashed: doubled c-pawns, a broken centre and a loose king. If Bxe4, then ...Qe7 hits it.',
      },
      intro:
        'A side line from Game 1: White broke with f4 and recaptured with gxf4, weakening his king. Your position is full of options. Find the move that ruins White\'s structure.',
      hint: 'Which white piece holds White\'s pawns together? Trade for it.',
      success: 'After f2-f4 and gxf4, the trade ...Bxc3 is a common idea. Pawn structure can be worth more than a bishop.',
    },
    {
      id: 'kid-re8',
      title: 'Naumann–Naiditsch: Grab the e-file',
      type: 'puzzle',
      goal: 'any',
      playerColor: 'black',
      setup: setup(G1_23),
      accept: {
        [mv(G1_23, 'Re8')]: '...Re8! Your rook takes the open file and your queen eyes e2. After Bxc5 dxc5 you have a safe, comfortable position. (Re1?? would lose to ...Bh6.)',
      },
      intro:
        'From the main game, Naumann–Naiditsch. After many trades the centre is open. Naiditsch played ...Qe8, but there was a stronger, more active move. How should Black continue?',
      hint: 'Which open file has no rook on it yet?',
      success: 'Rooks belong on open files. The game was drawn, but ...Re8 would have given White the harder task.',
    },
    {
      id: 'kid-exchange-line',
      title: 'The Exchange Line: 8.dxe5',
      type: 'puzzle',
      goal: 'line',
      playerColor: 'black',
      setup: setup(EXCH),
      solution: uci(EXCH, 'dxe5 Bg5 Be6 Qa4 Qc8 Rfd1 Nd7 Nd5 e4 Nd2 Nb6'),
      notes: [
        '...dxe5. The centre is symmetrical, but don\'t relax: White is one move ahead and can press.',
        '9.Bg5. White wants to trade on f6 and put a knight on d5.',
        '...Be6, developing and guarding d5.',
        '10.Qa4, pinning the knight and eyeing your queenside.',
        '...Qc8. A bit odd-looking, but it unpins and covers the c6 knight.',
        '11.Rfd1, the rook joins the d-file.',
        '...Nd7! Heading for b6 to kick the queen.',
        '12.Nd5, taking the d5 square.',
        '...e4! Gaining time against the f3 knight.',
        '13.Nd2.',
        '...Nb6, hitting the queen on a4.',
      ],
      intro:
        'From Matnadze–Ushenina. Against the Fianchetto, the annoying try is 8.dxe5: White trades pawns and hopes for a small, safe plus. You need to know the precise moves. Play Black.',
      hint: 'Recapture, then develop the light-squared bishop, then reroute the queen\'s knight.',
      success: 'Now White grabs with 14.Qxc6 and you need a precise answer. Try that in the next lesson.',
    },
    {
      id: 'kid-bxd5',
      title: 'Matnadze–Ushenina: Win the Piece Back',
      type: 'puzzle',
      goal: 'any',
      playerColor: 'black',
      setup: setup(G2_14),
      accept: {
        [mv(G2_14, 'Bxd5')]: '...Bxd5! You take the d5 knight and your bishop will come to c6. Material is even and your bishops are good.',
      },
      wrong: {
        [mv(G2_14, 'bxc6')]: 'bxc6?? Ne7+ forks your king and queen. You lose material and your pawns are a mess.',
      },
      intro:
        'White just took your knight with 14.Qxc6. Taking the queen back with the pawn looks natural, but is it safe? How should Black continue?',
      hint: 'Check what the d5 knight can do if your b-pawn moves.',
      success: 'Before you recapture, look for your opponent\'s checks. After ...Bxd5, Black was fine and the game was drawn.',
    },
    {
      id: 'kid-b3-line',
      title: 'Sideline: 6.b3 and ...a5',
      type: 'puzzle',
      goal: 'line',
      playerColor: 'black',
      setup: setup(B3),
      solution: uci(B3, 'a5 a4 e5 dxe5 dxe5 Ba3 Qxd1 Rxd1 Re8 Nc3 e4 Nd4 e3 f4 c6'),
      notes: [
        '...a5! Threatening ...a4 to open lines on the queenside.',
        '7.a4 stops it, but now b4 is a nice square for your knight.',
        '...e5, your usual central strike.',
        '8.dxe5.',
        '...dxe5.',
        '9.Ba3, pinning the rook to f8.',
        '...Qxd1. Trade queens; the endgame is easy to play.',
        '10.Rxd1.',
        '...Re8, getting out of the pin.',
        '11.Nc3.',
        '...e4! Gaining space and kicking the knight.',
        '12.Nd4.',
        '...e3! A bold pawn that cramps White.',
        '13.f4.',
        '...c6, covering d5 and b5. Next the knight goes ...Na6-b4.',
      ],
      intro:
        'From Efimov–Mazé: White tries the quiet 6.b3 (a Kramnik favourite). The book suggests ...a5 and an early queen trade. Play Black.',
      hint: 'Start with the a-pawn, then the e-pawn.',
      success: 'Black is comfortable: the knight lands on b4 and White has no targets. Mazé won this game.',
    },
    {
      id: 'kid-english-line',
      title: 'Against the English: 1.Nf3 and 2.c4',
      type: 'puzzle',
      goal: 'line',
      playerColor: 'black',
      setup: ['g1f3'],
      solution: uci('Nf3', 'Nf6 c4 g6 Nc3 Bg7 g3 O-O Bg2 d6 O-O Nc6 d3 e5 Rb1 a5 a3 Re8 Bg5 h6 Bxf6 Bxf6 b4 axb4 axb4 Bg7'),
      notes: [
        '...Nf6.', '2.c4.', '...g6.', '3.Nc3.', '...Bg7.', '4.g3.', '...0-0.', '5.Bg2.', '...d6.', '6.0-0.',
        '...Nc6.',
        '7.d3. No d4: this is the English Opening.',
        '...e5, taking central space.',
        '8.Rb1, preparing b4-b5.',
        '...a5, so that fewer queenside pawns remain.',
        '9.a3.',
        '...Re8. A useful move: the rook supports ...e4 later.',
        '10.Bg5.',
        '...h6, asking the bishop what it wants.',
        '11.Bxf6.',
        '...Bxf6. You have the two bishops.',
        '12.b4.',
        '...axb4.',
        '13.axb4.',
        '...Bg7. The bishop returns to its best diagonal.',
      ],
      intro:
        'The King\'s Indian works against 1.Nf3 and 1.c4 too. From Zviaginsev–Akopian: White plays an English setup without d4. Play Black.',
      hint: 'Same setup as always: knight, g6, bishop, castle, d6. Then ...Nc6 and ...e5.',
      success: 'Black plans ...Be6 and ...d5 in the centre. The game ended in a draw by repetition.',
    },
    {
      id: 'kid-botvinnik-trick',
      title: 'English Trick: ...cxd4 and ...Nxe4',
      type: 'puzzle',
      goal: 'line',
      playerColor: 'black',
      setup: setup(BOTVINNIK),
      solution: uci(BOTVINNIK, 'cxd4 Nxd4 Nxe4 Nxc6 Nxc3 Nxe7+ Qxe7 bxc3'),
      notes: [
        '...cxd4! Take first.',
        '9.Nxd4.',
        '...Nxe4! The standard trick. If White takes this knight with Nxe4, then ...Nxd4 wins a pawn, because your g7 bishop guards d4 through the long diagonal.',
        '10.Nxc6, White\'s best try.',
        '...Nxc3, your knight escapes with a capture.',
        '11.Nxe7+.',
        '...Qxe7.',
        '12.bxc3. Material is level and White\'s pawns are a bit loose. You have nothing to fear.',
      ],
      intro:
        'In the Botvinnik English, White played 8.d4?, trying to switch into an open Sicilian structure. It does not work here. How should Black continue?',
      hint: 'Open the long diagonal for your g7 bishop, then look at e4.',
      success: 'Remember the g7 bishop: once the long diagonal opens, pieces on d4 and c3 get into trouble.',
    },
    {
      id: 'kid-hen-trick',
      title: 'The Speckled Hen: Win a Pawn',
      type: 'puzzle',
      goal: 'any',
      playerColor: 'black',
      setup: setup(HEN),
      accept: {
        [mv(HEN, 'Nh5')]: '...Nh5! It uncovers your g7 bishop against b2. After Bxg7 Nxg7 the b4 pawn is weak, and ...axb4 wins it (as in Bologan–Smirin).',
        [mv(HEN, 'Ng4')]: '...Ng4! It also opens the g7 bishop against b2, and Stockfish likes it even more. White loses a pawn on b4.',
      },
      wrong: {
        [mv(HEN, 'axb4')]: '...axb4 is fine but not best: after axb4 Rxa1 Bxa1 White\'s pieces untangle. First uncover your bishop!',
      },
      intro:
        'White played the odd 3.b4 (the "Speckled Hen") and his pieces are now badly placed. The g5 knight and b2 bishop are loose. How can Black win a pawn?',
      hint: 'Move the f6 knight so your g7 bishop sees the b2 bishop.',
      success: 'A discovered attack along the long diagonal. Watch what your g7 bishop is aiming at!',
    },
  ],
};

const soon = (id, title, summary, games) => ({ id, title, summary, links: games.map(gameLink), lessons: [] });

export const KID_COURSE = [
  CH1,
  CH2,
  soon('kid-ch3', 'Ch 3: The Sämisch Variation', 'White plays f3 and Be3. Black answers with ...c5.', [16, 17, 18, 19, 20]),
  soon('kid-ch4', 'Ch 4: Systems with h2-h3', 'The Makogonov and related lines with h3.', [21, 22, 23, 24]),
  soon('kid-ch5', 'Ch 5: Systems with Be2', 'Averbakh and other Be2 setups.', [25, 26]),
  soon('kid-ch6', 'Ch 6: Other Lines', 'The Four Pawns Attack and other tries.', [27, 28, 29]),
];
