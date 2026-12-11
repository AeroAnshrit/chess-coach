// King's Indian course, Chapter 3: The Sämisch Variation (Games 16–20).
// Positions are the book's games and side lines (checked with chess.js and Stockfish); explanations are our own words.
import { gameLink, gm, any, line, drill } from './kidGames.js';

const NE2 = 'd4 Nf6 c4 g6 f3 Bg7 e4 d6 Ne2 O-O Be3 c5 dxc5 dxc5 Qxd8 Rxd8 Bxc5';
const B5 = `${gm(18, 36)} Nxb5 Bxb5 Bxb5 Rb8 Be2 Rxb2`;

export const CH3 = {
  id: 'kid-ch3',
  title: 'Ch 3: The Sämisch Variation',
  summary: 'White plays f3 and Be3 to build a wall of pawns. Black hits back at once with ...c5 and often gives a pawn for fast development.',
  links: [16, 17, 18, 19, 20].map(gameLink),
  lessons: [
    drill('kid3-gambit-line', 'Sämisch: The ...c5 Pawn Sacrifice', 16, 1, 22, [
      '...Nf6.', '2.c4.', '...g6.', '3.Nc3.', '...Bg7.', '4.e4.', '...d6.',
      '5.f3: the Sämisch. White supports e4 and prepares Be3 and Qd2.',
      '...0-0.', '6.Be3.',
      '...c5! Strike at once, before White finishes development.',
      '7.dxc5, grabbing the pawn.', '...dxc5.', '8.Qxd8.', '...Rxd8.',
      '9.Bxc5. White is a pawn up...',
      '...Nc6. ...but Black is far ahead in development and White\'s g1 knight has no good square.',
      '10.Nge2.', '...b6, kicking the bishop again.', '11.Ba3.',
      '...Bb7. Both bishops rake the board. Black has full value for the pawn.',
    ], {
      intro: 'Mchedlishvili–Bacrot. Against the Sämisch, the book recommends the sharp ...c5. If White grabs the pawn and trades queens, Black gets a big lead in development. Play Black.',
      hint: 'Set up as usual, then hit d4 with the c-pawn and ignore the pawn loss.',
      success: 'Black\'s pieces are all active while White\'s kingside is still asleep. Bacrot went on to win.',
    }),
    any('kid3-nb4', 'Punish 11.Be3', `${gm(16, 20)} Be3`, {
      Nb4: '...Nb4! Threatening ...Nc2+ and ...Nd3+. White cannot cover both and loses material.',
    }, {
      wrong: { Bb7: 'Too slow. White\'s king and rook are both open to knight checks. Use that right now.' },
      intro: 'In the ...c5 gambit, 11.Be3 is White\'s usual reply to ...Nd7, but here Black has played ...b6 instead. How does Black punish it?',
      hint: 'Look at the squares c2 and d3. A knight check on either would be a fork.',
      success: 'With White\'s king still in the centre, knight forks on c2 and d3 are always in the air.',
    }),
    any('kid3-nxe4', 'The Long-Diagonal Shot: ...Nxe4!', NE2, {
      Nxe4: '...Nxe4! The g7 bishop wakes up. After Bxe7 Bxb2 Bxd8 Nc6 Black has a pawn, two strong bishops and White can\'t develop.',
    }, {
      intro: 'A side line from Game 16: White played 5.Ne2 and later took on c5, as in the gambit line. But here his knight is on e2, not c3. What should Black play?',
      hint: 'Your f6 knight blocks your g7 bishop. Move it with a capture.',
      success: 'The long diagonal again! When White\'s b2 pawn is loose, look for ways to open the g7 bishop.',
    }),
    any('kid3-rc4', 'Bacrot: Win a Pawn', gm(16, 47), {
      Rc4: '...Rc4! Black threatens both ...Rxe4 and ...Ra4. White can\'t hold both pawns.',
      Rd8: '...Rd8 is also strong, but ...Rc4 wins a pawn straight away.',
    }, {
      wrong: { Rac8: 'Too automatic. It is a fine move, but there is a way to win material right now.' },
      intro: 'Mchedlishvili–Bacrot. The opening was a disaster for White: the d3 pawn is a monster and White has weak pawns on a2, c3 and e4. What should Black play?',
      hint: 'A rook move that attacks two weak pawns at once.',
      success: 'Opposite-coloured bishops favour the attacker when rooks are still on. Bacrot won a long endgame.',
    }),
    drill('kid3-grischuk-line', 'The Grischuk Piece Sacrifice', 17, 13, 26, [
      '...Nc6.', '8.d5.', '...Ne5, a strong central knight.',
      '9.Ng3.', '...h5! Kicking the knight from g3.', '10.Be2.', '...h4.', '11.Nf1.',
      '...e6, opening the centre.', '12.f4, attacking the knight.',
      '...Nxc4!! Grischuk\'s famous novelty against Svidler: a whole piece for White\'s centre.',
      '13.Bxc4.',
      '...b5! Opening lines. Stockfish says White is slightly better (about half a pawn), but Black has long-lasting play.',
    ], {
      intro: 'Baldauf–Radovanovic, following Svidler–Grischuk (Candidates 2013). Black gives up a piece for open lines and a strong centre. Play Black.',
      hint: 'Knight to c6 and e5, push the h-pawn, then open the centre with ...e6.',
      success: 'A brave sacrifice that Black can play in practice. White won this game, so study the full game in the links to see the dangers.',
    }),
    drill('kid3-benoni-line', 'Sämisch: 7.d5 e6 Benoni Style', 18, 13, 22, [
      '...e6, opening the centre.', '8.Nge2.', '...exd5.', '9.cxd5.',
      '...Nbd7, heading for e5.', '10.Ng3.', '...a6, preparing ...b5.', '11.a4.',
      '...h5! Kicking the g3 knight.',
    ], {
      intro: 'Gupta–Kurnosov. If White closes the centre with 7.d5, Black opens it with ...e6 and gets a Benoni structure: play on the queenside with ...b5. Play Black.',
      hint: 'Hit d5 with the e-pawn, then prepare ...b5 and kick the g3 knight.',
      success: 'Black plans ...b5 and ...Ne5. Kurnosov won this game.',
    }),
    any('kid3-b5', 'Kurnosov: Queenside Counterplay', gm(18, 31), {
      b5: '...b5! The standard Benoni break. Even if White wins a pawn, Black\'s pieces get open lines on the queenside.',
    }, {
      intro: 'Gupta–Kurnosov. White has castled. How can Black generate counterplay?',
      hint: 'The typical Benoni pawn break on the queenside.',
      success: 'In Benoni structures Black plays ...b5 even at the cost of a pawn.',
    }),
    any('kid3-feige', 'Black to Play and Win', `${B5} Qa1 Ra2 Qc1 Qa4 Kh1 Qb4 Rd1`, {
      Nxe4: '...Nxe4! If fxe4, then ...Rxd2 and ...Qxe4+ mate quickly. White resigned soon after.',
      Nfg4: '...Nfg4 also wins (Stockfish likes it even a bit more). But ...Nxe4 is the book\'s blow.',
    }, {
      intro: 'From a note to Game 18 (Feige–Zwahr). Black\'s rook is on a2 and the queen on b4. Black to play and win!',
      hint: 'A knight sacrifice in the centre. If White takes, his d2 knight is overloaded.',
      success: 'Overloaded defenders: the d2 knight cannot guard e4 and b1 at the same time.',
    }),
    line('kid3-chep', 'Cheparinov: The Finishing Blow', `${B5} f4 Qa3 Bf2`, 'Rxd2 Qxd2 Qf3', [
      '...Rxd2! Remove the defender.', '24.Qxd2.',
      '...Qf3! The queen lands next to White\'s king and White cannot defend. White resigned.',
    ], {
      intro: 'Another branch from Game 18 (Ringoir–Cheparinov). How does Black win here?',
      hint: 'Trade a rook for the knight on d2, then find a queen move that attacks two things.',
      success: 'Remove the defender, then a double attack. Cheparinov won in a few moves.',
    }),
    any('kid3-collins', 'Collins: End the Game', `${B5} Rf2 Qa3 Nf1 Qa2 Qe1 Rb1 Qd2 Qb3 Bf4 Nh5 Qa5 Nxf4 gxf4`, {
      'Nxf3+': '...Nxf3+! After Bxf3 Bd4 and ...Qe3 White\'s position collapses. (If Rxf3, ...Bd4+ mates quickly.) The author\'s own game!',
    }, {
      intro: 'A third branch, from the author\'s own game (Gheorghiu–Collins). How can Black end the game?',
      hint: 'A knight check on f3 tears open the white king.',
      success: 'Sam Collins won this game a few moves later.',
    }),
    any('kid3-nxb2', 'Kurnosov: Grab with Tempo', gm(18, 55), {
      Nxb2: '...Nxb2! The knight wins the b-pawn and keeps hitting White\'s weak queenside. Black is clearly better.',
    }, {
      wrong: { Qa1: 'Stockfish says this loses a lot of material. Take the pawn first.' },
      intro: 'Gupta–Kurnosov. White just played 28.Kh1. How should Black continue?',
      hint: 'A knight capture on the queenside.',
      success: 'Kurnosov converted this advantage to a win.',
    }),
    drill('kid3-giri-line', 'Sämisch with 6.Nge2', 19, 11, 20, [
      '...c5!', '7.d5.', '...e6.', '8.Ng3.', '...exd5.', '9.cxd5.', '...a6.', '10.a4.',
      '...h5! Kick the g3 knight again: it has no good square in the Sämisch.',
    ], {
      intro: 'Giri–Bacrot. White plays 6.Nge2 first. Black\'s answer is the same: ...c5 and a Benoni structure. Play Black.',
      hint: 'Strike with ...c5, open the centre with ...e6, then ...a6 and ...h5.',
      success: 'A long, balanced fight that ended in a draw. The same ideas work against every Sämisch setup.',
    }),
    drill('kid3-bg5-line', 'Sämisch with 6.Bg5', 20, 11, 20, [
      '...c5!', '7.d5.', '...e6.', '8.Qd2.', '...exd5.', '9.cxd5.', '...a6.', '10.a4.',
      '...h6, asking the bishop to decide.',
    ], {
      intro: 'Neverov–Nenezic. With 6.Bg5 White pins your knight. The answer is again ...c5 and ...e6. Play Black.',
      hint: 'Same plan as always against the Sämisch: ...c5, ...e6, ...a6.',
      success: 'Black later won with a powerful kingside attack. Try the finish in the next lessons.',
    }),
    any('kid3-rg7', 'Nenezic: Bring Every Piece', gm(20, 61), {
      Rg7: '...Rg7! The rook joins the attack on the g-file and Black threatens mate. First rule of attack: bring all your pieces.',
    }, {
      intro: 'Neverov–Nenezic. White\'s 31.Rb6? was a mistake. How should Black build up his attack?',
      hint: 'Double on the g-file.',
      success: 'Bring everyone to the party before you strike.',
    }),
    line('kid3-e3', 'Nenezic: The Runaway Pawn', gm(20, 63), 'e3 Qd4 e2', [
      '...e3! The passed pawn moves with attack.', '33.Qd4.',
      '...e2! The pawn attacks both the d1 knight and the f1 bishop. White must give up material.',
    ], {
      intro: 'White played 32.Bf1. What now?',
      hint: 'Your e-pawn wants to run.',
      success: 'The e-pawn wins material. Passed pawns must be pushed!',
    }),
    any('kid3-rd2', 'Nenezic: Accurate to the End', gm(20, 69), {
      Rd2: '...Rd2!! The rook hits the queen on d4 and stays deep in White\'s camp. White\'s pieces can\'t coordinate and the attack breaks through.',
    }, {
      intro: 'Your experienced GM opponent is on the ropes, but you must be accurate. What is Black\'s best move?',
      hint: 'A rook move with a double attack.',
      success: 'Nenezic won a few moves later.',
    }),
  ],
};
