import { initializeApp } from 'firebase/app';
import { GoogleAuthProvider, getAuth, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { arrayUnion, doc, getFirestore, onSnapshot, setDoc } from 'firebase/firestore';

const app = initializeApp({
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
});
const auth = getAuth(app);
const firestore = getFirestore(app);
const progressDocument = (uid) => doc(firestore, 'chessProgress', uid);

export const watchAccount = (onChange, onError) => onAuthStateChanged(auth, onChange, onError);
export const signIn = () => signInWithPopup(auth, new GoogleAuthProvider());
export const signOutAccount = () => signOut(auth);

export function watchProgress(uid, onChange, onError) {
  return onSnapshot(progressDocument(uid), { includeMetadataChanges: true }, (snapshot) => {
    onChange(snapshot.data()?.completedLessons || [], snapshot.metadata);
  }, onError);
}

export function syncCompletedLessons(uid, lessons) {
  if (!lessons.length) return Promise.resolve();
  return setDoc(progressDocument(uid), { completedLessons: arrayUnion(...lessons) }, { merge: true });
}
