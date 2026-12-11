const PROGRESS_KEY = 'chess-coach-progress';
const CURRENT_LESSON_KEY = 'chess-coach-current';
const GUEST_IMPORT_OWNER_KEY = 'chess-coach-guest-import-owner';

const keyFor = (key, uid) => uid ? `${key}:${uid}` : key;

export function readProgress(uid) {
  try {
    const saved = JSON.parse(localStorage.getItem(keyFor(PROGRESS_KEY, uid)) || '[]');
    return new Set(Array.isArray(saved) ? saved.filter((id) => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
}

export function mergeProgress(ids, uid) {
  const progress = readProgress(uid);
  for (const id of ids) {
    if (typeof id === 'string') progress.add(id);
  }
  localStorage.setItem(keyFor(PROGRESS_KEY, uid), JSON.stringify([...progress]));
  return progress;
}

export const COURSE_BOOKS = ['how-to-win', 'kid'];
const currentKey = (book) => (book && book !== 'how-to-win' ? `${CURRENT_LESSON_KEY}-${book}` : CURRENT_LESSON_KEY);

export function readCurrentLesson(uid, book) {
  return localStorage.getItem(keyFor(currentKey(book), uid));
}

export function writeCurrentLesson(id, uid, book) {
  localStorage.setItem(keyFor(currentKey(book), uid), id);
}

export const readCurrentLessons = (uid) => Object.fromEntries(COURSE_BOOKS.map((b) => [b, readCurrentLesson(uid, b)]));

export function importGuestProgress(uid) {
  const guestProgress = readProgress();
  if (!guestProgress.size) return readProgress(uid);
  const owner = localStorage.getItem(GUEST_IMPORT_OWNER_KEY);
  if (owner && owner !== uid) return readProgress(uid);

  const progress = mergeProgress(guestProgress, uid);
  localStorage.setItem(GUEST_IMPORT_OWNER_KEY, uid);
  for (const book of COURSE_BOOKS) {
    const guestLesson = readCurrentLesson(undefined, book);
    if (guestLesson && !readCurrentLesson(uid, book)) writeCurrentLesson(guestLesson, uid, book);
  }
  return progress;
}
