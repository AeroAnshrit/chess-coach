// The book shelf on the home screen. `course: true` means the lessons in lessons.js follow this book.
export const BOOKS = [
  {
    id: 'how-to-win',
    title: 'How to Win at Chess',
    author: 'Levy Rozman',
    level: 'Beginner',
    cover: `${import.meta.env.BASE_URL}covers/how-to-win.jpg`,
    course: true,
  },
  {
    id: 'next-level',
    title: 'How to Win at Chess: Next Level',
    author: 'Levy Rozman',
    level: 'Intermediate',
    cover: `${import.meta.env.BASE_URL}covers/next-level.jpg`,
  },
  {
    id: 'logical',
    title: 'Logical Chess: Move by Move',
    author: 'Irving Chernev',
    level: 'Beginner–Intermediate',
    cover: `${import.meta.env.BASE_URL}covers/logical.jpg`,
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
