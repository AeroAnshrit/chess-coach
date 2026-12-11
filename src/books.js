// The book shelf on the home screen. A book opens as a course when lessons.js has lessons for its id.
export const BOOKS = [
  {
    id: 'how-to-win',
    title: 'How to Play Chess',
    author: 'Anshrit Singh',
    level: 'Beginner',
    cover: `${import.meta.env.BASE_URL}covers/how-to-play-chess.png`,
  },
  {
    id: 'next-level',
    title: 'Winning Chess',
    author: 'Anshrit Singh',
    level: 'Intermediate',
    cover: `${import.meta.env.BASE_URL}covers/winning-chess.png`,
  },
  {
    id: 'logical',
    title: 'Play Chess Logically',
    author: 'Anshrit Singh',
    level: 'Beginner–Intermediate',
    cover: `${import.meta.env.BASE_URL}covers/play-chess-logically.png`,
  },
  {
    id: 'kid',
    title: "The King's Indian Defence: Move by Move",
    author: 'Sam Collins',
    level: 'Opening trainer',
    cover: `${import.meta.env.BASE_URL}covers/kid.jpg`,
  },
  {
    id: 'golenishchev',
    title: 'Training Program for Chess Players: 1st Category',
    author: 'Victor Golenishchev',
    level: 'Elo 1600–2000',
    cover: `${import.meta.env.BASE_URL}covers/golenishchev.jpg`,
  },
];

// Board colour themes: [light squares, dark squares].
export const BOARD_THEMES = [
  { id: 'green', name: 'Green', light: '#ebecd0', dark: '#739552' },
  { id: 'brown', name: 'Classic', light: '#f0d9b5', dark: '#b58863' },
  { id: 'blue', name: 'Blue', light: '#dee3e6', dark: '#8ca2ad' },
  { id: 'purple', name: 'Purple', light: '#ece6f5', dark: '#8877b7' },
  { id: 'coral', name: 'Coral', light: '#f6e7d8', dark: '#d0805f' },
  { id: 'ice', name: 'Ice', light: '#eef3f7', dark: '#7fa3c2' },
  { id: 'night', name: 'Night', light: '#a7b0ba', dark: '#4b5563' },
  { id: 'wood', name: 'Wood', light: '#e8c99b', dark: '#a0703f' },
];

export const DEFAULT_SETTINGS = { theme: 'green', coords: true, legalDots: true, animation: true };
const KEY = 'chess-coach-settings';
export const loadSettings = () => {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
  } catch {
    return DEFAULT_SETTINGS;
  }
};
export const saveSettings = (s) => localStorage.setItem(KEY, JSON.stringify(s));
export const themeOf = (s) => BOARD_THEMES.find((t) => t.id === s.theme) || BOARD_THEMES[0];

// Levy Rozman's own free companion lessons for each chapter of How to Win at Chess (on Chessly).
const CHESSLY = 'https://old.chessly.com/books/f86193bb-7b63-412c-87fe-2859fc8c3948';
export const CHESSLY_LINKS = {
  basics: CHESSLY,
  ch1: `${CHESSLY}/chapters/6e46cbf4-d249-4ff1-9100-d9f081183f51`,
  ch2: `${CHESSLY}/chapters/a3211f38-b1e4-4266-b4c4-91bc30d9d90f`,
  ch3: `${CHESSLY}/chapters/fb7a2bf8-c243-441e-b284-4a90205b3902`,
  ch4: `${CHESSLY}/chapters/4930f5e0-b91f-494b-af67-3df75641f898`,
  ch5: `${CHESSLY}/chapters/2f5d37b0-3eb1-4100-9a56-270f1a58dda6`,
  ch6: `${CHESSLY}/chapters/75e21be1-e873-42fb-88a3-959789b6d740`,
  ch7: `${CHESSLY}/chapters/b4ae6f04-3a0b-4c78-90cd-a9612a5e5e58`,
  ch8: `${CHESSLY}/chapters/9e8b3431-b0f5-476e-94a3-f5ec210c2210`,
  ch9: `${CHESSLY}/chapters/cbaa4403-3c79-4b8b-8913-c628895c23d8`,
  ch10: `${CHESSLY}/chapters/791248b3-e867-4a7a-8150-f680e953e0a2`,
  ch11: `${CHESSLY}/chapters/fa904bf3-4844-4f89-8dd4-c1917a833df0`,
  ch12: `${CHESSLY}/chapters/f810afa5-b912-4926-a9e9-15e185e97e8e`,
  ch13: `${CHESSLY}/chapters/d7c8786f-35e0-49fe-95a1-23ddc357425b`,
  ch14: `${CHESSLY}/chapters/9afc9325-71c5-4d7e-bb43-84c9cae4c0a0`,
  ch15: `${CHESSLY}/chapters/dda118f1-5db4-4b40-b169-9812de9209bd`,
};
