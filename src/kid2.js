// King's Indian course, Chapter 2: The Classical Variation (Games 5–15).
// Positions are the book's games and side lines (checked with chess.js and Stockfish); explanations are our own words.
import { gameLink, uci, setup, mv, gm, gline } from './kidGames.js';

const any = (id, title, before, accept, rest) => ({
  id, title, type: 'puzzle', goal: 'any', playerColor: 'black', setup: setup(before),
  accept: Object.fromEntries(Object.entries(accept).map(([san, text]) => [mv(before, san), text])),
  ...(rest.wrong ? { wrong: Object.fromEntries(Object.entries(rest.wrong).map(([san, text]) => [mv(before, san), text])) } : {}),
  intro: rest.intro, hint: rest.hint, success: rest.success,
});
const line = (id, title, before, moves, notes, rest) => ({
  id, title, type: 'puzzle', goal: 'line', playerColor: 'black', setup: setup(before),
  solution: uci(before, moves), notes, ...rest,
});
const drill = (id, title, n, from, to, notes, rest) => ({
  id, title, type: 'puzzle', goal: 'line', playerColor: 'black', setup: setup(gm(n, from)),
  solution: gline(n, from, to), notes, ...rest,
});

const BEKKER = `${gm(5, 48)} Qc2 Rc8 Na7 Rb8 Nb5 Rc8 Na7 Ra8 Nb5 Bf6 Bd2 g4 fxg4 hxg4 hxg4 Bh4 Nxc7 Nxc7 Rxc7 Bxa4 Rxg7+ Kxg7 Qb2 Rc8 Rc1`;
const NAKA_BE3 = `${gm(7, 51)} Nxe4 fxe4 Rf1+ Kg2`;
const DZIUBA = `${gm(9, 29)} axb4 Nb5 Nf6 Be1 g4 Bxb4 g3 h3`;
const PORPER = `${gm(14, 34)} O-O Qe8 Qb3 Qg6 Rae1 b6 Re3 h5 Nd2 Bh6 Bxf5 Rxf5 Re2 Bxd2 Rxd2 Raf8 Qe3`;

export const CH2 = {
  id: 'kid-ch2',
  title: 'Ch 2: The Classical Variation',
  summary: 'The main line with Nf3, Be2 and 0-0. White attacks on the queenside, Black storms the kingside with ...f5-f4 and ...g5-g4.',
  links: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(gameLink),
  lessons: [
    drill('kid2-mdp-line', 'Mar del Plata: Play the Main Line', 5, 1, 24, [
      '...Nf6.', '2.c4.', '...g6.', '3.Nc3.', '...Bg7.',
      '4.e4. White builds the big centre.', '...d6.', '5.Nf3.', '...0-0.',
      '6.Be2: the Classical Variation.', '...e5! Strike at the centre.', '7.0-0.',
      '...Nc6, putting pressure on d4.', '8.d5, closing the centre and hitting the knight.',
      '...Ne7. The knight heads for the kingside.',
      '9.Ne1. The knight goes to d3 to support c4-c5, and it stops ...Nh5.',
      '...Nd7! Clearing the f-pawn and watching c5.', '10.Be3.',
      '...f5! The key King\'s Indian break.', '11.f3, holding e4.',
      '...f4, gaining time on the bishop and grabbing kingside space.', '12.Bf2.',
      '...g5! Now the pawn storm begins: ...g4 is coming. This is the Mar del Plata.',
    ], {
      intro: 'The most famous line of the King\'s Indian, the Mar del Plata. The centre gets locked, White attacks on the queenside and Black throws his pawns at the white king. Play Black.',
      hint: 'Set up the King\'s Indian, strike with ...e5, then follow with the f- and g-pawns.',
      success: 'This is the starting point of Games 5–9. It becomes a race: who breaks through first?',
    }),
    any('kid2-b6', 'Guard the Bishop on c8', gm(6, 27), {
      b6: '...b6! The knight cannot take on a7 and then c8. Your c8 bishop is your most important piece in this race: it supports ...g4 and the ...Bxh3 sacrifice. Never let it be traded!',
    }, {
      intro: 'Kasimdzhanov–Nakamura. White threatens Nxa7 and then Nxc8, trading off your c8 bishop. Why is that so bad? That bishop supports ...g4 and the ...Bxh3 sacrifice. How should Black parry the threat?',
      hint: 'Protect a7 with a pawn so the knight can never take there.',
      success: 'In the Mar del Plata the "bad-looking" c8 bishop is Black\'s best attacker. Keep it.',
    }),
    any('kid2-g3', 'The Thematic ...g3 Sacrifice', `${gm(5, 33)} g4 Qc2`, {
      g3: '...g3! A thematic pawn sacrifice. After hxg3 fxg3 Bxg3 the f- and g-files open towards the white king, and ...Bh6, ...Nh5 and ...Qh4 follow fast.',
      Bd7: '...Bd7 is also very good: it gets ready for ...g3 and keeps the a7 pawn safe. But the book\'s idea is the immediate ...g3!',
    }, {
      intro: 'A side line from Game 5: your pawn is already on g4 and White just played 18.Qc2. How should Black continue his kingside attack?',
      hint: 'Push a pawn into White\'s king position, even if it costs a pawn.',
      success: 'You will see ...g3 again and again. A pawn is a small price for open lines to the king.',
    }),
    any('kid2-h5', 'Prepare ...g4: The Right Regroup', gm(5, 37), {
      h5: '...h5! Now ...g4 is supported twice. Next comes ...Rg7 to put even more pressure on g4.',
    }, {
      intro: 'Maghsoodloo–Tabatabaei. You need the ...g5-g4 break, but White controls g4. Which pawn move starts the regrouping that supports it?',
      hint: 'Another pawn can help the g-pawn advance.',
      success: 'The plan: ...h5, ...Rg7 and then ...g4. Pawns first, then the pieces line up behind them.',
    }),
    any('kid2-nh8', 'Even More Support: ...Nh8!', gm(5, 41), {
      Nh8: '...Nh8! It looks silly, but the knight goes Nh8-f7-h6 to hit g4 once more. Every piece joins the fight for g4.',
    }, {
      intro: 'White is defending g4 well. How can Black bring one more piece to support ...g5-g4?',
      hint: 'A knight on g6 is not helping. Where could it hit g4 from?',
      success: 'Odd-looking moves are fine when they serve the plan. The knight reached h6 a few moves later.',
    }),
    line('kid2-bekker', 'Finish the Attack', BEKKER, 'Bxf2+ Kxf2 Qb6+ Kf1 Rh8', [
      '...Bxf2+! Remove the defender.',
      '38.Kxf2.',
      '...Qb6+, the queen joins with check.',
      '39.Kf1.',
      '...Rh8! The key quiet move: ...Nxg4 and the h-file are unstoppable. White resigned soon after.',
    ], {
      intro: 'From Molvig–Bekker Jensen (a note to Game 5). White has just blundered with 37.Rc1. How can Black win the game?',
      hint: 'Start with a capture with check on f2.',
      success: 'Check, bring the queen, then add the last rook to the open file. A typical King\'s Indian finish.',
    }),
    any('kid2-b5', 'So–Nakamura: Stop the Knight', gm(7, 37), {
      b5: '...b5! The a3 knight wanted to come to c4 and attack your weak dark squares. Now it is stuck on a3.',
    }, {
      intro: 'So–Nakamura, "the most beautiful game of the century". White just played 19.Na3. What is White\'s threat, and how should Black respond?',
      hint: 'Where does the a3 knight want to go? Take that square away with a pawn.',
      success: 'First stop the opponent\'s plan, then attack. Next Nakamura played ...g4.',
    }),
    any('kid2-nxe4', 'So–Nakamura: The Knight Sacrifice', gm(7, 51), {
      Nxe4: '...Nxe4!! You give a piece to open lines to the white king. If fxe4, then ...Rf1+ and a brilliant follow-up (try it in the next lesson).',
    }, {
      intro: 'Black has given pawns on the kingside and the white king is short of defenders. How should Black continue?',
      hint: 'Which white pawn keeps your pieces out? Sacrifice on it.',
      success: 'Nakamura\'s sacrifice. Count attackers versus defenders, not material.',
    }),
    any('kid2-be3', 'So–Nakamura: The Hidden Bishop Move', NAKA_BE3, {
      Be3: '...Be3!! The threat is ...Rg1+, Kh3 and ...Qf1+!!, Bxf1 Bxg4 mate. White cannot stop it without losing lots of material.',
    }, {
      wrong: { 'h3+': '...h3+ only leads to a draw. There is a much stronger quiet move.' },
      intro: 'What if White had taken the knight? After 27.fxe4 Rf1+ 28.Kg2, Nakamura had prepared an amazing move. Can you find it?',
      hint: 'A quiet bishop move that takes away the king\'s escape squares.',
      success: 'A quiet move in the middle of an attack. The book calls this better than the famous "Immortal Game".',
    }),
    any('kid2-rxf3', 'So–Nakamura: Only One Good Move', gm(7, 53), {
      Rxf3: '...Rxf3! The rook joins the attack. Nakamura soon finished with a king hunt and a queen move to g5 that is mate.',
    }, {
      wrong: { 'Nf2+': '...Nf2+ looks active, but the attack fizzles out and you are simply a piece down. There is only one good move here.' },
      intro: 'So found 27.Rd1!, setting Black practical problems. There is only one good move. What is it?',
      hint: 'Take a pawn near the king with a rook.',
      success: 'Replay So–Nakamura from the game links. It\'s one of the great King\'s Indian attacks.',
    }),
    any('kid2-g3-fed', 'Jakovenko–Fedoseev: ...g3!', gm(8, 37), {
      g3: '...g3! The same sacrifice as before. It opens the f- and g-files and gives Black a big attack (Fedoseev won).',
    }, {
      wrong: { Bd7: 'Too slow! Stockfish rates this a big mistake: in a race every move counts, and White\'s queenside play arrives before your attack starts.' },
      intro: 'Jakovenko–Fedoseev. White\'s knight jumped to b5 and threatens to invade on c7. Speed matters. How should Black continue?',
      hint: 'In a race, open lines to the king right now.',
      success: 'For the pawn you get two open files to the king and a free hand for your pieces. That is why ...g3 is so common.',
    }),
    drill('kid2-a4-line', 'Against 13.a4: Block the Queenside', 9, 25, 28, [
      '...a5! Stop a4-a5 for good.',
      '14.Nd3.',
      '...b6! Now the queenside is closed and White cannot open it easily. Your attack has time.',
    ], {
      intro: 'Krassowizkij–Van Kampen. Against 13.a4, the book recommends blocking the queenside before attacking. Play Black.',
      hint: 'Meet the a-pawn with your a-pawn, then support it.',
      success: 'With the queenside locked, Black attacked on the kingside and won with a mating net.',
    }),
    any('kid2-bxh3', 'The ...Bxh3 Sacrifice', DZIUBA, {
      Bxh3: '...Bxh3! The standard sacrifice. After gxh3 Qd7 the white king cannot cover the light squares. The c8 bishop did its job!',
      Ng6: '...Ng6 is also strong (Stockfish likes it as much). It prepares the same sacrifice. But the book wants ...Bxh3 right now.',
    }, {
      intro: 'From a note to Game 9: your pawn is on g3 and White played h2-h3 to keep the kingside closed. Which standard idea does Black have?',
      hint: 'This is why you kept your light-squared bishop.',
      success: 'Without ...Bxh3 the white king would be safe behind his pawns. With it, he often collapses.',
    }),
    line('kid2-f3', 'Van Kampen: Break Through', gm(9, 45), 'f3 gxf3 g3', [
      '...f3! A second pawn sacrifice.',
      '24.gxf3.',
      '...g3! Now the queen comes to h3 and the white king must run.',
    ], {
      intro: 'Krassowizkij–Van Kampen. White\'s knights are raiding your queenside. How should Black proceed on the kingside?',
      hint: 'Two pawn pushes open the king.',
      success: 'The white king fled to the queenside, and Black still mated him there.',
    }),
    line('kid2-mate', 'Van Kampen: Mate in Three', gm(9, 93), 'Rxa4+ Rxa4 Qb2+ Qb3 Nd3#', [
      '...Rxa4+! A rook sacrifice.',
      '48.Rxa4.',
      '...Qb2+.',
      '49.Qb3.',
      '...Nd3#! Checkmate.',
    ], {
      intro: 'The white king has run to b4. How can Black give a rapid mate?',
      hint: 'Deflect the rook from the a-file with a check.',
      success: 'A beautiful finish. The king fled the kingside attack and was mated on the other wing.',
    }),
    drill('kid2-nd3-line', 'The 10.Nd3 Line', 10, 19, 26, [
      '...f5.', '11.f3.', '...f4.',
      '12.Bd2. White keeps f2 for a knight instead of the bishop.',
      '...Nf6.', '13.c5.', '...g5! Same plan: the g-pawn marches.',
    ], {
      intro: 'Ragger–Grischuk. White plays 10.Nd3 and Bd2, saving f2 for a knight. Black\'s plan does not change. Play Black.',
      hint: 'f-pawn to f5 and f4, knight back to f6, then the g-pawn.',
      success: 'Grischuk won this one with a long kingside attack. Replay it from the game links.',
    }),
    drill('kid2-g4-line', 'White Plays 11.g4', 11, 19, 26, [
      '...f5.',
      '11.g4!? White grabs kingside space to defend his king.',
      '...Nf6! Don\'t play ...f4: after h4 and Ng2 the kingside locks and you have no play left.',
      '12.Nd3.',
      '...c6. The new plan: open the queenside with ...b6, ...Bb7 and ...b5.',
      '13.Be3.',
      '...Kh8. The king steps off the diagonal before the play opens.',
    ], {
      intro: 'Ftacnik–Bacrot. White plays the surprising g2-g4 to block your attack. Black must switch plans. Play Black.',
      hint: 'Keep the f-pawn on f5. Bring the knight back to f6 and prepare play in the centre.',
      success: 'When White blocks the kingside, Black opens the queenside instead. Bacrot won a fine endgame.',
    }),
    drill('kid2-bayonet-line', 'The Bayonet and 9.Nd2', 12, 17, 26, [
      '...Ne8, clearing the f-pawn.',
      '10.b4, the Bayonet idea: fast play on the queenside.',
      '...f5.', '11.c5.', '...Nf6.', '12.f3.', '...f4.', '13.Nc4.',
      '...g5! Black ignores the queenside and attacks.',
    ], {
      intro: 'Gelfand–Nakamura. White uses 9.Nd2 and an early b4 to race on the queenside. Play Black.',
      hint: 'Knight away from f6 to free the f-pawn, then pawn storm.',
      success: 'A pure race. Black\'s attack arrived first in this game.',
    }),
    any('kid2-bxh3-gelfand', 'Snap Off the h-Pawn', `${gm(12, 38)} h3`, {
      Bxh3: '...Bxh3! I hope you took it at once. After gxh3 Qd7 (or ...Qc8) the queen comes to h3 and the attack is crushing.',
    }, {
      wrong: { axb6: '...axb6 is playable, but you missed a much stronger move. When White plays h3 against your g3 pawn, look at ...Bxh3!' },
      intro: 'A side line from Gelfand–Nakamura: White tries 20.h3 to close the kingside. How would you respond as Black?',
      hint: 'Your favourite sacrifice.',
      success: 'Pawn on g3 plus White\'s h3 = think about ...Bxh3!',
    }),
    any('kid2-nxg2', 'Gelfand–Nakamura: ...Nxg2!!', gm(12, 45), {
      Nxg2: '...Nxg2!! After Kxg2 Rg7 the g-file is open and White\'s king is in a mating net. Nakamura won quickly.',
    }, {
      intro: 'Gelfand–Nakamura. White wants Bf1 to secure his king. How should Black continue?',
      hint: 'Sacrifice the knight on the pawn in front of the king.',
      success: 'Knight sacrifices on g2 (or h3) are everyday King\'s Indian weapons.',
    }),
    any('kid2-gligoric', 'The Gligoric 7.Be3: Avoid the Trap', gm(13, 13), {
      exd4: '...exd4! The book\'s choice: take on d4 and fight for the centre with ...Re8 and ...c6.',
      Ng4: '...Ng4 is the traditional main line, hitting the e3 bishop. Also good.',
    }, {
      wrong: { Nc6: '...Nc6 is a sneaky trap for Black! After 8.d5 Ne7 9.Nd2! White has the ideal setup: c4-c5 comes fast and your kingside attack is too slow.' },
      intro: 'Vazquez Igarza–Nakamura. White plays 7.Be3 instead of castling. Can Black just play ...Nc6 as in the main line?',
      hint: 'Don\'t copy the main line. Change the pawn structure, or hit the bishop.',
      success: 'The same-looking move can be good in one line and bad in another. Here ...exd4 or ...Ng4.',
    }),
    drill('kid2-gligoric-line', 'Gligoric: Play the Line', 13, 13, 24, [
      '...exd4.', '8.Nxd4.', '...Re8, hitting e4.', '9.f3.',
      '...c6, preparing ...d5.', '10.Bf2.',
      '...d5! The central break.', '11.exd5.', '...cxd5.', '12.0-0.',
      '...Nc6. Black has free piece play and an isolated d-pawn that controls key squares.',
    ], {
      intro: 'Nakamura\'s line against the Gligoric: an open centre instead of a pawn storm. Play Black.',
      hint: 'Take on d4, rook to e8, then prepare ...d5 with ...c6.',
      success: 'A different King\'s Indian: active pieces in an open centre. The game was a draw.',
    }),
    drill('kid2-petrosian-line', 'The Petrosian Variation 7.d5', 14, 13, 26, [
      '...Na6. The knight heads for c5.',
      '8.Bg5, pinning the f6 knight.',
      '...h6.', '9.Bh4.', '...g5.', '10.Bg3.',
      '...Nxe4!? A tactical trick: the knight is taken, but ...f5 wins it back.',
      '11.Nxe4.', '...f5!', '12.Nc3.', '...f4, trapping the g3 bishop.', '13.Nd2.',
      '...Nc5. Black has won his piece back and has the bishop pair.',
    ], {
      intro: 'Rowson–Jones. The Petrosian Variation closes the centre at once with 7.d5. The book shows a sharp tactical answer. Play Black.',
      hint: 'Knight to a6, kick the bishop with the h- and g-pawns, then a knight trick on e4.',
      success: 'Stockfish says the trick ...Nxe4 is about equal, not winning, but it gives a lively game that is easy for Black to play.',
    }),
    any('kid2-h4', 'Break Through with ...h4!', PORPER, {
      h4: '...h4! Then gxh4 g3!, opening the kingside. Black takes on f2 next and White is struggling.',
    }, {
      intro: 'Porper–Jones, a heavy-piece middlegame. White\'s king looks safe. How can Black break through?',
      hint: 'Two pawn moves on the h- and g-files.',
      success: 'Pawn breaks open the door, even with few pieces left.',
    }),
    line('kid2-bxe4', 'Rowson–Jones: Grab the Upper Hand', gm(14, 63), 'Bxe4 Bxe4 Rxf2', [
      '...Bxe4! Remove the strong knight.',
      '33.Bxe4.',
      '...Rxf2! Now the queen comes to e3 and the white king is in big trouble.',
    ], {
      intro: 'Rowson–Jones. White\'s last move 32.Qc6? was a mistake. How can Black gain the upper hand?',
      hint: 'Trade the knight on e4, then hit f2.',
      success: 'Jones went on to win this game against a very strong grandmaster.',
    }),
    drill('kid2-exchange-line', 'The Exchange Variation 7.dxe5', 15, 13, 26, [
      '...dxe5.', '8.Qxd8.', '...Rxd8.',
      '9.Bg5, threatening Bxf6 and Nd5 to win material.',
      '...Re8! Step out of the threat.',
      '10.Nd5.', '...Nxd5.', '11.cxd5.', '...c6! Attack the d5 pawn.',
      '12.Bc4.', '...cxd5.', '13.Bxd5.',
      '...Nd7. The knight heads to c5 and d4. Black is fine.',
    ], {
      intro: 'Mirzoev–Kovalev. Many players fear the queen trade 7.dxe5 as "just a draw". It\'s not: Black has the d4 square and the ...f5 break. Play Black.',
      hint: 'Recapture, step the rook away from the Bxf6/Nd5 trick, and challenge d5 with ...c6.',
      success: 'Black\'s knight will aim for d4 and White has no outpost of his own. Kovalev won.',
    }),
    any('kid2-rf4', 'Mirzoev–Kovalev: Keep Playing to Win', gm(15, 51), {
      Rf4: '...Rf4! The rook gets active and attacks e4. Active rooks win endgames.',
    }, {
      wrong: { Rf6: 'Too passive. Your rook should attack, not defend.' },
      intro: 'An endgame from the Exchange Variation, Mirzoev–Kovalev. White just played 26.Rf1. How can Black keep playing for a win?',
      hint: 'Put your rook on an active square where it hits a pawn.',
      success: 'Black won the endgame in the end. The King\'s Indian exchange line is not a dead draw!',
    }),
  ],
};
