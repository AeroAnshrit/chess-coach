import { lazy, Suspense, useState } from 'react';
import App from './App.jsx';
import FriendGame from './FriendGame.jsx';
import Home from './Home.jsx';
import useLessonProgress from './useLessonProgress.js';
import { loadSettings, saveSettings } from './books.js';

const OnlineGame = lazy(() => import('./OnlineGame.jsx'));

// Top level: home screen (books, play vs Stockfish, settings) or the trainer.
export default function Root() {
  const [view, setView] = useState('home'); // home | course | play | friend
  const [game, setGame] = useState({ color: 'w', level: 1, n: 0 });
  const [book, setBook] = useState('how-to-win');
  const [settings, setSettings] = useState(loadSettings);
  const lessonProgress = useLessonProgress();
  const goHome = () => setView('home');

  const updateSettings = (patch) => {
    const s = { ...settings, ...patch };
    setSettings(s);
    saveSettings(s);
  };
  const newGame = (color, level) => {
    const c = color === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : color;
    setGame((g) => ({ color: c, level, n: g.n + 1 }));
    setView('play');
  };

  if (view === 'course') return (
    <App
      key={`${book}-${lessonProgress.uid || 'guest'}`}
      settings={settings}
      book={book}
      currentLesson={lessonProgress.currentLessons[book]}
      progress={lessonProgress.progress}
      onLessonChange={(id) => lessonProgress.selectLesson(id, book)}
      onComplete={lessonProgress.addProgress}
      onHome={goHome}
    />
  );
  if (view === 'friend') return <FriendGame settings={settings} onHome={() => setView('home')} />;
  if (view === 'online') return (
    <Suspense fallback={<main className="online-game" role="status">Opening online chess…</main>}>
      <OnlineGame settings={settings} onHome={goHome} />
    </Suspense>
  );
  if (view === 'play')
    return (
      <App
        key={`play-${game.n}`}
        settings={settings}
        freePlay={game}
        onHome={() => setView('home')}
        onNewGame={newGame}
      />
    );
  return (
    <Home
      settings={settings}
      onSettings={updateSettings}
      onCourse={(b) => { setBook(b); setView('course'); }}
      onPlay={newGame}
      onPlayFriend={() => setView('friend')}
      lastGame={game}
      lessonProgress={lessonProgress}
      onPlayOnline={() => setView('online')}
    />
  );
}
