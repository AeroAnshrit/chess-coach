import { Chess } from 'chess.js';

// The 29 complete games of "The King's Indian Defence: Move by Move" (Sam Collins), main lines only.
// Extracted from the book and checked move by move with chess.js. Used for the "replay the game" links.
export const KID_GAMES = [
  { n: 1, chapter: 1, players: "A.Naumann – A.Naiditsch", event: "German League 2016", result: "½-½",
    moves: "d4 Nf6 c4 g6 Nf3 Bg7 g3 O-O Bg2 d6 O-O Nc6 Nc3 e5 d5 Nb8 e4 a5 Ne1 Na6 Nd3 Nd7 Be3 f5 Qd2 Nac5 Nxc5 Nxc5 Rae1 b6 f4 Ba6 b3 Qf6 Rc1 Rae8 exf5 Qxf5 fxe5 Qxe5 Rxf8+ Rxf8 Nb5 Bxb5 cxb5 Qe8 Bf1 Ne4 Qd3 Nc5 Qd2 Rf5 Bh3 Re5 Bxc5 dxc5 Be6+ Kh8 Re1 Qxb5 Rxe5 Bxe5 Kg2 Kg7 Qf2 Bf6 Qf4 Qe2+ Qf2 Qe4+ Qf3 Qc2+ Qf2 Qb1 h4 c4 bxc4 Qe4+ Qf3 Qxc4 g4 Bxh4 g5 Qxa2+ Kh3 Qf2 Qc3+ Kf8 Qa3+ Ke8 Qa4+ Kf8 Qa3+ Ke8 Qa4+ Kf8" },
  { n: 2, chapter: 1, players: "A.Matnadze – A.Ushenina", event: "European Women’s Championship, Mamaia 2016", result: "½-½",
    moves: "d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O c4 d6 O-O Nc6 Nc3 e5 dxe5 dxe5 Bg5 Be6 Qa4 Qc8 Rfd1 Nd7 Nd5 e4 Nd2 Nb6 Qxc6 Bxd5 Qc5 Bc6 Nxe4 Na4 Qe7 Nxb2 Nf6+ Kh8 Rd4 Qf5 Rh4 h5 f4 Qe6 Qxe6 fxe6 Bxc6 Bxf6 Bxf6+ Rxf6 Bxb7 Rd8 Rc1 c5 Bf3 Kg7 Rc2 Nd1 e4 Ne3 Rc3 Nd1 Rc1 Nb2 Rc2 Nd1 Rc1" },
  { n: 3, chapter: 1, players: "I.Efimov – S.Mazé", event: "Francophonie Championship, Menton 2016", result: "0-1",
    moves: "d4 Nf6 Nf3 g6 g3 Bg7 Bg2 O-O O-O d6 b3 a5 a4 e5 dxe5 dxe5 Ba3 Qxd1 Rxd1 Re8 Nc3 e4 Nd4 e3 f4 c6 Rac1 Na6 h3 Nb4 Kh2 h5 Bxb4 axb4 Na2 Bf8 c3 bxc3 Rxc3 h4 Nc2 Nh5 gxh4 Bh6 Bf3 Bxf4+ Kg2 Ra5 Nab4 Bh6 Nd3 Bg7 Rc4 Be6 Rb4 Bc8 Bg4 Bf8 Rd4 c5 Rc4 f5 Bxh5 gxh5 Nf4 b5 axb5 Rxb5 Rd3 Bb7+ Kg3 Be4 Rd7 Re7 Rxe7 Bxe7 Nxh5 Bd6+ Nf4 Rxb3 Ne1 Rb2 Nf3 Rxe2 Rxc5 Rf2" },
  { n: 4, chapter: 1, players: "V.Zviaginsev – V.Akopian", event: "FIDE World Rapid Championship, Khanty-Mansiysk 2013", result: "½-½",
    moves: "Nf3 Nf6 c4 g6 Nc3 Bg7 g3 O-O Bg2 d6 O-O Nc6 d3 e5 Rb1 a5 a3 Re8 Bg5 h6 Bxf6 Bxf6 b4 axb4 axb4 Bg7 b5 Ne7 Qc2 c6 Nd2 Be6 bxc6 bxc6 Rb7 Bc8 Rb3 Be6 Rb7 Bc8 Rb3 Be6 Rb7" },
  { n: 5, chapter: 2, players: "P.Maghsoodloo – M.Tabatabaei", event: "World U-16 Championship, Khanty-Mansiysk 2016", result: "½-½",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5 Rc1 Ng6 c5 Nxc5 b4 Na6 Nd3 Rf7 Nb5 Bf8 Nxa7 Bd7 a4 h5 Nb5 Rg7 Be1 Nh8 Nf2 Nf7 h3 Nh6 Rc4 Be7 Rc3 Qf8 a5 c6 dxc6 bxc6 Na3 Nxb4 Nc4 Be6 Rc1 c5 Bxb4 cxb4 a6 Rxa6 Nxe5 dxe5 Bxa6 g4 hxg4 hxg4 Rc6 Qf7 fxg4 Nxg4 Bc4 Bxc4 Nxg4 Bg5 Rc8+ Kh7 Nxe5 Qa7+ Rf2 Bf7 Nxf7 Qxf7 Rc6 Bh6 e5 Qf5 Qc2 Qxc2 Rcxc2 Rb7 Rb2 Kg6 Rfc2 Kf5 Rc4 Bf8 Kf2 Kxe5 Kf3 Bd6 Rxf4 b3 Re4+ Kd5 Ra4 Be5 Rb1 b2 Ra5+ Ke6 Ke4 Rb4+ Kd3 Rb3+ Ke4 Rb4+ Kd3 Rb3+ Ke2 Bf4 Rc5 Bc1 Rcxc1 bxc1=Q Rxc1 Kf7 Kf2 Rb8 Rc3 Kg7 g4 Rb4 Kg3 Ra4 Kh4 Ra5 Rc6 Rd5 Re6 Ra5 Re4 Rb5 Re1 Ra5 Rf1 Rb5 Kg3 Rb3+ Kf4 Rb5 Re1 Kf6 Re4 Ra5 Rb4 Rc5 Rb6+ Kg7 Re6 Kf7 Re5 Rxe5 Kxe5 Kg6 Kf4 Kf6 g5+ Kf7 Kf5 Kg7 g6 Kg8 Kg4 Kh8 Kh4 Kg8 Kg5 Kg7 Kf5 Kg8 Kf6 Kf8 g7+ Kg8 Kg6" },
  { n: 6, chapter: 2, players: "R.Kasimdzhanov – H.Nakamura", event: "FIDE Grand Prix, London 2012", result: "0-1",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5 Rc1 Ng6 Nb5 b6 b4 a6 Nc3 Rf7 Nd3 h5 c5 bxc5 bxc5 Bf8 cxd6 Bxd6 Na4 Nf6 Ndc5 Rg7 Ne6 Bxe6 dxe6 Qe7 Nc5 Kh8 Nb7 Ba3 Rc3 Bb4 Rd3 Qxe6 Qb3 Qxb3 Rxb3 a5 Rc1 g4 Kf1 g3 hxg3 fxg3 Bxg3 h4 Bf2 Nh5 f4 Nhxf4 Bg4 Rf8 a3 Bd6 Nxa5 Ne7 Bf3 h3 gxh3 Nxh3 Ke2 Ng5 Nc4 Ng6 Rh1+ Kg8 Nd2 Nf4+ Kd1 Ra8 Nc4 Ra4 Nxd6 cxd6 Rh6 Rf7 Rxd6 Nfh3 Ke2 Rc4 Bb6 Rc2+ Kd1 Rh2 Be2 Nxe4 Rd8+ Kg7 Re3 Nhg5 a4 Rf6 Rd7+ Kg6 a5 Rc6 Bd3 Rd2+" },
  { n: 7, chapter: 2, players: "W.So – H.Nakamura", event: "Sinquefield Cup, St Louis 2015", result: "0-1",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 f3 f5 Be3 f4 Bf2 g5 Nd3 Ng6 c5 Nf6 Rc1 Rf7 Kh1 h5 cxd6 cxd6 Nb5 a6 Na3 b5 Rc6 g4 Qc2 Qf8 Rc1 Bd7 Rc7 Bh6 Be1 h4 fxg4 f3 gxf3 Nxe4 Rd1 Rxf3 Rxd7 Rf1+ Kg2 Be3 Bg3 hxg3 Rxf1 Nh4+ Kh3 Qh6 g5 Nxg5+ Kg4 Nhf3 Nf2 Qh4+ Kf5 Rf8+ Kg6 Rf6+ Kxf6 Ne4+ Kg6 Qg5" },
  { n: 8, chapter: 2, players: "D.Jakovenko – D.Fedoseev", event: "Taganrog 2011", result: "0-1",
    moves: "Nf3 Nf6 c4 g6 Nc3 Bg7 e4 d6 d4 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5 Nd3 Nf6 c5 Ng6 Rc1 Rf7 a4 h5 a5 g4 cxd6 cxd6 Nb5 g3 hxg3 fxg3 Bxg3 Bh6 f4 Nxe4 Bh2 Nh4 Nf2 Bf5 Bd3 Nxf2 Rxf2 e4 Be2 e3 Rf1 Rg7 g3 Bh3 Nd4 Qf6 Ne6 Nf5 Nxg7 Qxg7 Kh1 h4 Rg1 hxg3 Bxg3 Nxg3+ Kh2 Bxf4 Kxh3 Kh8 Bg4 e2 Qd3 Qh6+ Kg2 Bxc1 Qc3+ Qg7 Qxg7+ Kxg7 Kxg3 Bxb2 Bxe2 Bc3 a6 bxa6 Bxa6 Kf6 Rc1 Ba5 Ra1 Bb6 Re1 Bc5 Kf4 Rg8 Re6+ Kf7 Be2 Rg1 Bh5+ Kg7 Re7+ Kh6 Be2 Kg6 Re6+ Kg7 Re7+ Kf8 Rc7 a5 Bb5 Rb1 Bd3 Rd1 Bf5 a4 Kg5 Rg1+ Bg4 Be3+ Kf6 Bd4+ Kg5 Bb6 Rc8+ Kf7 Ra8 Be3+ Kf5 Rf1+ Ke4 Bc1 Be6+ Kg7 Kd3 a3 Kc2 Bb2 Rg8+ Kh7 Ra8 Rf3 Kb1 Bd4 Ra4 Bc5 Rh4+ Kg6 Rh2 Kf6 Re2 Rg3 Ka2 Ke7 Bf5+ Kd8 Bc2 Kc7 Bb3 Kb6 Rc2 Ka5 Rc4 Rg2+ Rc2 Rg7 Rc4 Kb5 Rc2 Bd4 Rc4 Bb2 Re4 Rg2 Ba4+ Kc5 Bc6 Bc1+ Kb3 Rb2+ Kc3 Bd2+ Kd3 a2 Rc4+ Kb6 Ra4 Bh6" },
  { n: 9, chapter: 2, players: "J.Krassowizkij – R.Van Kampen", event: "German League 2016", result: "0-1",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Be3 f5 f3 f4 Bf2 g5 a4 a5 Nd3 b6 b4 axb4 Nxb4 Nf6 Nb5 h5 Ra3 g4 Bh4 Qd7 fxg4 hxg4 Nc6 Ng6 Bxf6 Rxf6 Nca7 f3 gxf3 g3 hxg3 Qh3 Kf2 Qh2+ Ke3 Bh3 Re1 Bg2 Kd3 Bh6 Kc2 Rxf3 Rxf3 Bxf3 Kb3 Bxe2 Rxe2 Qxg3+ Ka2 Nf4 Rc2 Nd3 Qb1 Qe3 Rc3 Qe2+ Ka3 Nc5 Qh1 Bg7 Qf3 Qe1 Rc2 Qa1+ Ra2 Qc1+ Kb4 Qb1+ Ka3 Nd3 Nc6 Qc1+ Kb3 Nc5+ Kb4 Rxa4+ Rxa4 Qb2+ Qb3 Nd3" },
  { n: 10, chapter: 2, players: "M.Ragger – A.Grischuk", event: "European Cup, Skopje 2015", result: "0-1",
    moves: "Nf3 Nf6 c4 g6 Nc3 Bg7 e4 d6 d4 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 Nd3 f5 f3 f4 Bd2 Nf6 c5 g5 Rc1 Ng6 Nb5 Rf7 Ba5 b6 cxd6 cxd6 Be1 a6 Nc3 a5 Bf2 Rb8 a4 Bf8 Nb5 g4 Rc6 Rg7 Qc2 Bd7 fxg4 Nxg4 Bxg4 Bxg4 Ne1 Nh8 Kh1 Nf7 h3 Bd7 Nf3 Ng5 Bh4 h6 Nxd6 Bxc6 Nf5 Be8 Nxh6+ Kh8 Nf5 Rc8 Qd3 Rg8 Nxe5 Qf6 Nf3 Bd7 Qd2 Bxf5 Qxf4 Bh6 exf5 Rcd8 Ne5 Rxd5 Ng4 Qd6 Qxd6 Rxd6 Bg3 Rc6 Be5+ Kh7 Nf6+ Rxf6 Bxf6 Ne4 Be5 Bg7 f6 Re8 fxg7 Rxe5 Rf3 Nc5 Rf6 Re6 Rf4 Re4 Rf6 Re6 Rf4 Kxg7 Rg4+ Kf7 Rf4+ Ke7 Kh2 Re4" },
  { n: 11, chapter: 2, players: "L.Ftacnik – E.Bacrot", event: "German League 2015", result: "0-1",
    moves: "Nf3 Nf6 c4 g6 Nc3 Bg7 e4 d6 d4 O-O Be2 e5 O-O Nc6 d5 Ne7 Ne1 Nd7 f3 f5 g4 Nf6 Nd3 c6 Be3 Kh8 a4 b6 Kh1 Bb7 Nf2 Rc8 Rc1 Ba8 Rc2 a6 b3 b5 axb5 axb5 dxc6 bxc4 Bxc4 Rxc6 Ra2 Rc8 gxf5 gxf5 Ra6 d5 exd5 Nexd5 Nxd5 Nxd5 Rxa8 Nxe3 Qxd8 Rcxd8 Rxd8 Rxd8 Re1 Bh6 Nh3 Kg7 Ng1 Rd2 Ne2 Kf6 Ng3 Bf4 Rg1 Bxg3 hxg3 Rf2 Ra1 Rxf3 Ra7 Rxg3 Rxh7 Nxc4 bxc4 Rc3 Rc7 e4" },
  { n: 12, chapter: 2, players: "B.Gelfand – H.Nakamura", event: "World Team Championship, Bursa 2010", result: "0-1",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Nf3 e5 O-O Nc6 d5 Ne7 Nd2 Ne8 b4 f5 c5 Nf6 f3 f4 Nc4 g5 a4 Ng6 Ba3 h5 b5 dxc5 Bxc5 Rf7 a5 g4 b6 g3 Kh1 Bf8 d6 axb6 Bg1 Nh4 Re1 Nxg2 dxc7 Nxe1 Qxe1 g2+ Kxg2 Rg7+ Kh1 Bh3 Bf1 Qd3 Nxe5 Bxf1 Qxf1 Qxc3 Rc1 Qxe5 c8=Q Rxc8 Rxc8 Qe6" },
  { n: 13, chapter: 2, players: "R.Vazquez Igarza – H.Nakamura", event: "Gibraltar 2016", result: "½-½",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 Be3 exd4 Nxd4 Re8 f3 c6 Bf2 d5 exd5 cxd5 O-O Nc6 c5 Bf8 Bb5 Bd7 Nb3 Ne5 Bxd7 Qxd7 Qd4 Bg7 Rad1 Nc4 Nxd5 Qxd5 Qxd5 Nxd5 Rxd5 Bxb2 Rd7 b6 Re1 Rxe1+ Bxe1 bxc5 Nxc5 Nb6 Rd3 Rc8 Bf2 Bf6 g4 Be7 Ne4 Rc1+ Kg2 Rc2" },
  { n: 14, chapter: 2, players: "J.Rowson – G.Jones", event: "British Knockout Championship, London 2015", result: "0-1",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 O-O Nf3 d6 Be2 e5 d5 Na6 Bg5 h6 Bh4 g5 Bg3 Nxe4 Nxe4 f5 Nc3 f4 Nd2 Nc5 Nde4 Nxe4 Nxe4 fxg3 hxg3 Bf5 Bd3 g4 Qd2 Qe8 O-O Qg6 Rfe1 Rf7 Rad1 Raf8 Re2 h5 c5 b6 cxd6 cxd6 Qb4 Rd8 Rc2 Bf8 Rc6 Rh7 Qd2 Be7 Qc2 Rf7 Rc7 Rdf8 Rxa7 Qh6 Qc6 Bxe4 Bxe4 Rxf2 Rxe7 Qe3 Kh2 h4 gxh4 Qxe4 Rg1 Qf4+ Kh1 Qg3 Qc3 Qxh4+ Qh3 gxh3 gxh3+ Kh8" },
  { n: 15, chapter: 2, players: "A.Mirzoev – V.Kovalev", event: "Turkish League 2016", result: "0-1",
    moves: "d4 Nf6 Nf3 g6 c4 Bg7 Nc3 O-O e4 d6 Be2 e5 dxe5 dxe5 Qxd8 Rxd8 Bg5 Re8 Nd5 Nxd5 cxd5 c6 Bc4 cxd5 Bxd5 Nd7 Nd2 Nc5 O-O Be6 Bxe6 Nxe6 Be3 Rec8 Rfc1 Nd4 Kf1 Nc2 Rab1 f5 Nb3 Nxe3+ fxe3 f4 Rxc8+ Rxc8 Rc1 Rf8 Ke2 fxe3 Rf1 Rf4 Nc5 b6 Ne6 Rxe4 Nxg7 Kxg7 Rc1 Kf6 Rc7 Rb4 b3 a5 Rxh7 a4 bxa4 Rxa4 Kxe3 Rxa2 g4 Kg5 h3 b5 Ke4 b4 Rb7 Re2+ Kd5 Kf4 Rxb4+ e4 Rb6 Rd2+ Kc4 g5 Rf6+ Kg3 Rg6 Rd8 Re6 Kf3 Rf6+ Ke2 Rg6 e3 Rxg5 Kd2 Re5 e2 h4 e1=Q Rxe1 Kxe1 g5 Kf2 h5 Kg3 g6 Kg4 h6 Kg5" },
  { n: 16, chapter: 3, players: "M.Mchedlishvili – E.Bacrot", event: "Tromsø Olympiad 2014", result: "0-1",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 dxc5 dxc5 Qxd8 Rxd8 Bxc5 Nc6 Nge2 b6 Ba3 Bb7 Rd1 Nd7 Nd5 Nde5 Nec3 e6 Ne7+ Nxe7 Bxe7 Rdc8 c5 bxc5 Be2 c4 Bd6 Rc6 Ba3 Ba6 f4 Nd3+ Bxd3 Bxc3+ bxc3 cxd3 Kd2 Rc4 Bd6 Rxe4 Rhe1 Ra4 a3 Rd8 Bb4 Bc4 Rb1 f5 Be7 Re8 Bd6 Ra6 Bb4 Rc8 Rb2 Kf7 Re5 Rb6 a4 h6 Ke3 g5 g3 Ba6 Rd2 Rbc6 Ra5 R8c7 Rf2 Kg6 h3 Rd7 Kd2 Rb7 Ke3 Bc4 Rd2 Rbc7 Kd4 Rd7+ Ke3 a6 Rc5 Rxc5 Bxc5 gxf4+ gxf4 Kh5 Bf8 a5 Rb2 Ba6 Kd2 Rd8 Rb6 Bc4 Bg7 Rg8 Rc6 Bd5 Rc7 Be4 c4 Kh4 Bxh6 Rg2+ Kc3 Rc2+ Kb3 Kxh3 Bg7 Kg4 Re7 Kf3 Bc3 Rh2 Ka3 Kxf4 Rxe6 Ke3 c5 d2 Rd6 Bf3 c6 Bxc6 Bxa5 Bf3" },
  { n: 17, chapter: 3, players: "M.Baldauf – N.Radovanovic", event: "Novi Sad 2016", result: "1-0",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 Nge2 Nc6 d5 Ne5 Ng3 h5 Be2 h4 Nf1 e6 f4 Nxc4 Bxc4 b5 Bxb5 exd5 e5 Bg4 exf6 Bxd1 fxg7 Kxg7 Rxd1 d4 Rxd4 cxd4 Bxd4+ f6 Ne3 Rb8 O-O Qa5 Bc4 Rxb2 Ncd5 Rbb8 Rd1 Rbc8 Bb3 Qa3 Kf2 Rc1 Rd2 Qa6 Bb2 Rc5 g4 hxg3+ hxg3 Qc8 g4 Rxd5 Bxd5 Re8 g5 Kf8 gxf6 Qc5 Bd4 Qb4 Rd1 Qa5 Kf3 Qb5 a4 Qa5 Kg4 Qa6 Rh1 Qe2+ Kg5" },
  { n: 18, chapter: 3, players: "A.Gupta – I.Kurnosov", event: "Nakhchivan 2013", result: "0-1",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Be3 c5 d5 e6 Nge2 exd5 cxd5 Nbd7 Ng3 a6 a4 h5 Be2 h4 Nf1 Ne5 Nd2 h3 g3 Bd7 O-O b5 axb5 axb5 Rxa8 Qxa8 Bxb5 Bxb5 Nxb5 Qa6 Nc3 Rb8 Qc2 Nfd7 Rb1 Nc4 Qd3 Nde5 Qf1 Ra8 Nxc4 Nxc4 Bf4 Bd4+ Kh1 Nxb2 Nb5 Qa2 g4 Nd3 Bg3 Rb8 g5 Qc2" },
  { n: 19, chapter: 3, players: "A.Giri – E.Bacrot", event: "European Cup, Bilbao 2014", result: "½-½",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Nge2 c5 d5 e6 Ng3 exd5 cxd5 a6 a4 h5 Bg5 Nbd7 Be2 Qc7 Qd2 Rb8 O-O c4 Rab1 Re8 b4 cxb3 Rxb3 Nc5 Rb4 Bd7 Rfb1 Rec8 Be3 h4 Nh1 Nh5 Nf2 Qd8 Nfd1 f5 exf5 Bxf5 R1b2 Rc7 Bg5 Bf6 f4 Ng7 Nf2 Rbc8 Ng4 Bxg4 Bxg4 Nf5 Rb1 a5 R4b2 Qf8 Bxf6 Qxf6 Re1 Re7 Rxe7 Qxe7 Rb1 Re8 Nb5 Nxa4 Bxf5 gxf5 Nd4 Nc5 Ne6 Nxe6 dxe6 Qxe6 Qxa5 Qe3+ Kh1 Qxf4 Qd5+ Kf8 Qxb7 h3 gxh3 Qe4+ Kg1 Qe3+ Kh1 Qe4+ Kg1 d5 Rf1 Re6 Qh7 Qd4+ Kh1 Qe4+ Kg1 Rf6 Qh8+ Kf7 Qh7+ Kf8 Qh8+ Kf7 Qh7+ Kf8" },
  { n: 20, chapter: 3, players: "V.Neverov – M.Nenezic", event: "Obrenovac 2011", result: "0-1",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f3 O-O Bg5 c5 d5 e6 Qd2 exd5 cxd5 a6 a4 h6 Be3 h5 Nge2 Nbd7 Nc1 Ne5 Be2 Nh7 O-O f5 f4 Nf7 e5 dxe5 Bxc5 Re8 Nd3 e4 Ne1 Bd7 a5 Rc8 Bb6 Qe7 Nc2 Nd6 Ne3 h4 Bd4 Rc7 Ra3 g5 Bxg7 Qxg7 Rb3 gxf4 Rxf4 Qg5 Ned1 Bc8 Rb6 Rg7 Bf1 e3 Qd4 e2 Nxe2 Rxe2 Ne3 Rd2 Qe5 Nf7 Qe8+ Nf8 Rf3 f4 Qxc8 fxe3" },
  { n: 21, chapter: 4, players: "Ni Hua – Ding Liren", event: "Chinese Team Championship 2015", result: "0-1",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O h3 e5 d5 Nh5 g3 Na6 Be3 f5 exf5 gxf5 Ng5 Qe8 Be2 Nf6 Qd2 Nc5 O-O-O h6 Nf3 Nce4 Nxe4 Nxe4 Qc2 c6 dxc6 bxc6 g4 d5 Nh4 d4 gxf5 Nc5 Rhg1 dxe3 Rxg7+ Kxg7 Rg1+ Kf6 Rg6+ Ke7 Qc3 Bxf5 Qxe5+ Kd8 Qxc5 Bxg6 Nxg6 Rxf2 Ne5 Rxe2 Nxc6+ Kd7 Ne5+ Ke6 Qd5+ Ke7 Nc6+ Kf8 Qd6+ Kg7 Qd4+ Kh7 Qd3+ Qg6" },
  { n: 22, chapter: 4, players: "P.Barbot – J.Van Foreest", event: "World U-20 Championship, Khanty-Mansiysk 2015", result: "0-1",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O h3 e5 d5 Nh5 g3 Na6 Be2 f5 exf5 gxf5 Bg5 Nf6 Qc2 h6 Be3 c6 O-O-O cxd5 cxd5 Bd7 Nh4 Rc8 Bxa6 bxa6 Nxf5 Bxf5 Qxf5 Qa5 Kd2 Qb4 Rc1 Rc4 Ke2 Qxb2+ Rc2 Qb7 Rhc1 Rfc8 Qe6+ Kh8 Kf1 Qc7 Kg2 Rf8 g4 Kh7 Qf5+ Kh8 Qd3 Rc8 Qg6 Nh7 Bxh6 Bxh6 Qxh6 Qe7 Qd2 Qg5 Qd3 Rd4 Ne4 Rxc2 Qxc2 Rxe4 Qc8+ Qg8 Qf5 Rf4 Rc8 Rxf5" },
  { n: 23, chapter: 4, players: "J.M.Lopez Martinez – J.Cuenca Jimenez", event: "Roquetas de Mar 2015", result: "½-½",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O h3 e5 d5 Nh5 g3 Na6 Nh2 Nc5 Be3 a5 Bg2 b6 O-O Qe8 Nb5 Na6 Nf3 Bd7 Re1 Bxb5 cxb5 Qxb5 b3 Nf6 Nd2 Nc5 a3 Rfc8 Rb1 Qd7 Qe2 c6 Nc4 Rcb8 Bxc5 bxc5 dxc6 Qxc6 a4 Rb4 Red1 Ne8 h4 Qa6 h5 Rab8 hxg6 hxg6 Qc2 Bf8 Bf1 Qa8 Be2 Nf6 Bf3 Nh7 Ne3 Ng5 Bg2 Ne6 Rd3 Nd4 Qd1 Qb7 Nd5 Rxa4 Qg4 Bg7 Rdd1 Ra3 Bf1 Rxb3 Ra1 Kf8 Rxa5 Qc8 Qxc8+ Rxc8 Ra6 Rb7 Bc4 Rd8 Rda1 Nf3+ Kg2 Nd2 Rxd6 Rdb8 Bd3 c4 Bc2 Bh6 Rda6 Nb3 R1a2 Nc1 R2a4 Rc8 Ra8 Rxa8 Rxa8+ Kg7 Rc8 Nb3" },
  { n: 24, chapter: 4, players: "S.Movsesian – Ding Liren", event: "World Team Championship, Antalya 2013", result: "0-1",
    moves: "c4 g6 d4 Nf6 Nc3 Bg7 e4 d6 h3 O-O Bg5 c5 d5 e6 Bd3 exd5 exd5 Nbd7 Nf3 Re8+ Kf1 Ne5 Nxe5 Rxe5 Qd2 b5 Nxb5 Ne4 Bxe4 Rxg5 f4 Rg3 Qf2 Qh4 Rd1 Bh6 Nc3 Bxf4 Ne2 Bg4 Bf3 Bf5 Nxf4 Qxf4 Be4 Qg5 h4 Qg4 Bf3 Qxc4+ Kg1 Qf4 Be4 Qxf2+ Kxf2 Rg4 Bxf5 Rf4+ Kg3 Rxf5 Rhe1 Rb8 Rd2 Kf8 Re3 a5 Ra3 Rb5 Ra4 h5 b3 Kg7 Kh3 Kf6 g3 Ke5 Kg2 f6 Ra3 Ke4 Rd1 g5 Ra4+ Ke5 Ra3 g4 b4 Rxb4" },
  { n: 25, chapter: 5, players: "A.Fier – J.Vakhidov", event: "Hastings 2014/15", result: "1-0",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Bg5 c5 d5 e6 Qd2 exd5 exd5 Qb6 Nf3 Bf5 Nh4 Ne4 Nxe4 Bxe4 f3 h6 Bxh6 Bxh6 Qxh6 Qxb2 O-O Bc2 Kh1 Re8 Qd2 Qd4 Qxc2 Qxh4 Rab1 b6 f4 Nd7 f5 Kg7 Rb3 Qe7 Bd1 Qe4 Qf2 Qd4 Qf3 Qf6 fxg6 fxg6 Qxf6+ Nxf6 Rbf3 Rf8 Kg1 Rae8 Bc2 Nd7 Rxf8 Nxf8 h4 Re3 Rf3 Re2 Rf2 Re1+ Rf1 Re5 Rf3 Rh5 g3 Nd7 Ra3 a5 Rb3 Rh8 Rb1 Rb8 Bd3 Ne5 Be2 g5 Kg2 gxh4 gxh4 Ng6 Kg3 Re8 Bh5 Rb8 Bxg6 Kxg6 Kg4 Kf6 Re1 b5 Re6+ Kf7 cxb5 Rxb5 Rxd6 Rb2 a3 Rb3 h5 Rxa3 h6 Ra1 h7 Rg1+ Kf5 Rf1+ Ke4 Re1+ Kd3 Kg7 Rd7+ Kh8 d6 Rc1 Ke4 Rd1 Ke5 Re1+ Kd5 Rd1+ Kxc5 Rc1+ Kd5 Rd1+ Ke6 Re1+ Kf6 Rf1+ Ke7 Re1+ Kf8 Rd1 Rd8 Kxh7 Ke7 Re1+ Kd7 Kg7 Re8 Rf1 Ra8 Ra1 Ra7 Kf6 Kc8 Rc1+ Rc7" },
  { n: 26, chapter: 5, players: "A.Kelires – H.Ziska", event: "European Small Nations Championship, Luxembourg 2016", result: "0-1",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Be2 O-O Be3 e5 d5 Na6 g4 Nc5 Bf3 a5 h4 c6 g5 Nfd7 dxc6 bxc6 Qxd6 Qb6 O-O-O Rb8 Rd2 Re8 Na4 Qb4 Nxc5 Bf8 Qxc6 Nxc5 Qxe8 Qxc4+ Kb1 Nxe4 Rc2 Nc3+ Kc1 Qf1+" },
  { n: 27, chapter: 6, players: "D.Komarov – A.Motylev", event: "Niksic 2000", result: "½-½",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 f4 O-O Nf3 Na6 Bd3 Bg4 O-O Nd7 Be3 e5 fxe5 c5 d5 Nxe5 Be2 Nxf3+ Bxf3 Bd7 Qd2 Qe7" },
  { n: 28, chapter: 6, players: "A.Mastrovasilis – A.Naiditsch", event: "Baku Olympiad 2016", result: "1-0",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Bd3 O-O Nge2 c5 d5 e6 Bg5 h6 Bh4 exd5 exd5 Nbd7 f4 g5 fxg5 Ng4 Qd2 Nde5 Ne4 hxg5 Bxg5 f6 Bf4 f5 N4g3 b5 O-O Nxd3 Qxd3 bxc4 Qf3 Rb8 Nh5 Bh8 h3 Rxb2 Rae1 Qh4 Bxd6 Ne5 Qe3 Re8 Qh6 Rb7 Bxe5 Rxe5 Qg6+ Kf8 Neg3 Rf7 Qh6+ Bg7 Qc6 Bb7 Qd6+ Kg8 Nxg7 Rxe1 Rxe1 Kxg7 Re8 Qd4+ Kh2 Qxd5 Nh5+ Kh7 Qg3 c3 Nf4" },
  { n: 29, chapter: 6, players: "S.B.Hansen – R.Van Kampen", event: "German League 2016", result: "½-½",
    moves: "d4 Nf6 c4 g6 Nc3 Bg7 Nf3 O-O Bg5 c5 d5 d6 e3 a6 Nd2 h6 Bh4 e6 a4 exd5 cxd5 Nbd7 Be2 Qe7 O-O Ne5 h3 g5 Bg3 Bf5 Kh1 Rae8 Ra3 Qd7 e4 Bg6 f4 gxf4 Bxf4 Nh7 Qe1 Qe7 Rb3 Rc8 Qg3 Rc7 Rb6 Rd7 Nf3 Re8 Nxe5 Bxe5 Bxe5 Qxe5 Qxe5 Rxe5 Bg4 Rd8 Rxb7 Ng5 Bf5 Nxe4 Bxe4 Bxe4 Nxe4 Rxe4 Rfxf7 Rxa4 Rg7+ Kh8 Rh7+ Kg8 Rbg7+ Kf8 Ra7 Kg8 Rxh6 Rd4 Rh5 Rd2 Rxa6 Kg7 Ra7+ Kf6 Rah7 Rg8 g4 Ra8 R7h6+ Kg7" },
];

// Opens the whole game on the Lichess analysis board.
export function gameUrl(n) {
  const g = KID_GAMES.find((x) => x.n === n);
  const pgn = g.moves.split(" ").map((m, i) => (i % 2 ? m : `${i / 2 + 1}.${m}`)).join("_");
  return `https://lichess.org/analysis/pgn/${pgn}`;
}

export const gameLink = (n) => {
  const g = KID_GAMES.find((x) => x.n === n);
  return { label: `Game ${n}: ${g.players} (${g.result})`, url: gameUrl(n) };
};

// ---- Helpers for writing lessons ----
const split = (s) => s.trim().split(/\s+/).filter(Boolean);
// SAN moves -> UCI, played after the SAN moves in `before` (from the starting position).
export function uci(before, moves) {
  const g = new Chess();
  split(before).forEach((m) => g.move(m));
  return split(moves).map((m) => {
    const r = g.move(m);
    return r.from + r.to + (r.promotion || '');
  });
}
export const setup = (line) => uci('', line);
export const mv = (before, m) => uci(before, m)[0];
// The first `ply` moves of book game n, as SAN.
export const gm = (n, ply) => KID_GAMES.find((g) => g.n === n).moves.split(' ').slice(0, ply).join(' ');
// Plies `from`..`to` of game n, as UCI (the moves played in a drill).
export const gline = (n, from, to) => uci(gm(n, from), KID_GAMES.find((g) => g.n === n).moves.split(' ').slice(from, to).join(' '));

// Lesson builders (Black is the player). Moves are SAN; they become UCI here.
export const any = (id, title, before, accept, rest) => ({
  id, title, type: 'puzzle', goal: 'any', playerColor: 'black', setup: setup(before),
  accept: Object.fromEntries(Object.entries(accept).map(([san, text]) => [mv(before, san), text])),
  ...(rest.wrong ? { wrong: Object.fromEntries(Object.entries(rest.wrong).map(([san, text]) => [mv(before, san), text])) } : {}),
  intro: rest.intro, hint: rest.hint, success: rest.success,
});
export const line = (id, title, before, moves, notes, rest) => ({
  id, title, type: 'puzzle', goal: 'line', playerColor: 'black', setup: setup(before),
  solution: uci(before, moves), notes, ...rest,
});
export const drill = (id, title, n, from, to, notes, rest) => ({
  id, title, type: 'puzzle', goal: 'line', playerColor: 'black', setup: setup(gm(n, from)),
  solution: gline(n, from, to), notes, ...rest,
});

