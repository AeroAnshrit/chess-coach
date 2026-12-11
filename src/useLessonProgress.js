import { useCallback, useEffect, useRef, useState } from 'react';
import { importGuestProgress, mergeProgress, readCurrentLessons, readProgress, writeCurrentLesson } from './progress.js';

const configured = [
  import.meta.env.VITE_FIREBASE_API_KEY,
  import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  import.meta.env.VITE_FIREBASE_PROJECT_ID,
  import.meta.env.VITE_FIREBASE_APP_ID,
].every(Boolean);

export default function useLessonProgress() {
  const [client, setClient] = useState(null);
  const [account, setAccount] = useState(null);
  const [progress, setProgress] = useState(() => readProgress());
  const [currentLessons, setCurrentLessons] = useState(() => readCurrentLessons());
  const [authPending, setAuthPending] = useState(configured);
  const [authError, setAuthError] = useState('');
  const [syncError, setSyncError] = useState('');
  const [syncStatus, setSyncStatus] = useState('');
  const uid = account?.uid;
  const activeUid = useRef(null);

  useEffect(() => {
    if (!configured) return;
    let active = true;
    let unsubscribe;
    const unavailable = () => {
      if (!active) return;
      setAuthError('Google sign-in is unavailable. You can keep playing as a guest.');
      setAuthPending(false);
    };
    import('./firebase.js').then((module) => {
      if (!active) return;
      setClient(module);
      unsubscribe = module.watchAccount((user) => {
        const nextUid = user?.uid;
        activeUid.current = nextUid;
        setProgress(nextUid ? importGuestProgress(nextUid) : readProgress());
        setCurrentLessons(readCurrentLessons(nextUid));
        setSyncError('');
        setSyncStatus(nextUid ? 'Syncing progress…' : '');
        setAccount(user);
        setAuthPending(false);
      }, unavailable);
    }).catch(unavailable);
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const pushProgress = useCallback(async (ids) => {
    if (!client || !uid || !ids.length) return;
    try {
      await client.syncCompletedLessons(uid, ids);
    } catch {
      if (activeUid.current === uid) setSyncError('Cloud sync failed. Your progress is saved in this browser.');
    }
  }, [client, uid]);

  useEffect(() => {
    if (!client || !uid) return;
    const unsubscribe = client.watchProgress(uid, (ids, metadata) => {
      if (activeUid.current !== uid) return;
      setProgress(mergeProgress(ids, uid));
      setSyncStatus(metadata.hasPendingWrites ? 'Syncing progress…' :
        metadata.fromCache ? 'Progress saved in this browser' : 'Progress synced');
    }, () => {
      if (activeUid.current === uid) setSyncError('Cloud sync failed. Your progress is saved in this browser.');
    });
    void pushProgress([...readProgress(uid)]);
    return unsubscribe;
  }, [client, uid, pushProgress]);

  const addProgress = useCallback((ids) => {
    const previous = readProgress(uid);
    const added = [...new Set(ids)].filter((id) => !previous.has(id));
    if (!added.length) return previous;
    const updated = mergeProgress(added, uid);
    setProgress(updated);
    void pushProgress(added);
    return updated;
  }, [uid, pushProgress]);

  // Each book remembers its own current lesson.
  const selectLesson = useCallback((id, book = 'how-to-win') => {
    writeCurrentLesson(id, uid, book);
    setCurrentLessons((c) => ({ ...c, [book]: id }));
  }, [uid]);

  async function changeAccount() {
    if (!client || authPending) return;
    setAuthPending(true);
    setAuthError('');
    try {
      if (account) await client.signOutAccount();
      else await client.signIn();
    } catch (error) {
      if (error.code !== 'auth/popup-closed-by-user') {
        setAuthError('Could not change your sign-in. Try again or keep playing as a guest.');
      }
    } finally {
      setAuthPending(false);
    }
  }

  return {
    progress, currentLessons, currentLesson: currentLessons['how-to-win'], addProgress, selectLesson, uid,
    account, configured, authPending, authError, changeAccount,
    syncError, syncStatus,
    retrySync: () => {
      setSyncError('');
      void pushProgress([...readProgress(uid)]);
    },
  };
}
