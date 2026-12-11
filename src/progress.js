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

export function readCurrentLesson(uid) {
  return localStorage.getItem(keyFor(CURRENT_LESSON_KEY, uid));
}

export function writeCurrentLesson(id, uid) {
  localStorage.setItem(keyFor(CURRENT_LESSON_KEY, uid), id);
}

export function importGuestProgress(uid) {
  const guestProgress = readProgress();
  if (!guestProgress.size) return readProgress(uid);
  const owner = localStorage.getItem(GUEST_IMPORT_OWNER_KEY);
  if (owner && owner !== uid) return readProgress(uid);

  const progress = mergeProgress(guestProgress, uid);
  localStorage.setItem(GUEST_IMPORT_OWNER_KEY, uid);
  const guestLesson = readCurrentLesson();
  if (guestLesson && !readCurrentLesson(uid)) writeCurrentLesson(guestLesson, uid);
  return progress;
}
