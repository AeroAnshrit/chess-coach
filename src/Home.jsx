import { useState } from 'react';
import { BOOKS, BOARD_THEMES } from './books.js';
import { allLessons, COURSES } from './lessons.js';
import { LEVELS } from './engine.js';
import { COACHES } from './voice.js';

const LESSONS = Object.fromEntries(Object.keys(COURSES).map((b) => [b, allLessons(b)]));

// A tiny 4x4 board preview for a colour theme.
function MiniBoard({ theme }) {
  return (
    <div className="mini-board">
      {Array.from({ length: 16 }, (_, i) => (
        <span key={i} style={{ background: (Math.floor(i / 4) + i) % 2 ? theme.dark : theme.light }} />
      ))}
    </div>
  );
}

export default function Home({ settings, onSettings, onCourse, onPlay, onPlayFriend, lastGame, lessonProgress, onPlayOnline }) {
  const [color, setColor] = useState(lastGame.color);
  const [level, setLevel] = useState(lastGame.level);
  const { account, progress, currentLessons, configured, authPending, authError, changeAccount, syncError, syncStatus, retrySync } = lessonProgress;
  const coach = COACHES.find((c) => c.id === localStorage.getItem('chess-coach-coach')) || COACHES[0];

  return (
    <div className="home">
      <header className="home-head">
        <img className="home-avatar" src={coach.img} alt={coach.name} />
        <div>
          <h1>♞ Chess Coach</h1>
          <p>Hi! I am {coach.name}. Pick a book to practice, or play a game against Stockfish.</p>
        </div>
      </header>

      <a className="progress-link" href="#lesson-progress">{account ? 'My progress' : 'Sign in to sync progress'}</a>

      <h2>📚 Learn from your books</h2>
      <div className="shelf">
        {BOOKS.map((b) => (
          (() => {
          const lessons = LESSONS[b.id]?.length ? LESSONS[b.id] : null;
          const done = lessons ? lessons.filter((l) => progress.has(l.id)).length : 0;
          const current = lessons?.find((l) => l.id === currentLessons[b.id]);
          return (
          <div key={b.id} className={`book ${lessons ? '' : 'soon'}`}>
            <img src={b.cover} alt={b.title} />
            <div className="book-info">
              <div className="book-title">{b.title}</div>
              <div className="book-author">{b.author}</div>
              <div className="book-level">{b.level}</div>
              {lessons ? (
                <>
                  <div className="cp-bar">
                    <div className="cp-fill" style={{ width: `${(done / lessons.length) * 100}%` }} />
                  </div>
                  <div className="book-progress">
                    {done} / {lessons.length} lessons
                  </div>
                  <button className="primary" onClick={() => onCourse(b.id)}>
                    {done ? 'Continue' : 'Start'} ➜
                  </button>
                  {current && <div className="book-next">Next up: {current.title}</div>}
                </>
              ) : (
                <div className="book-soon">Coming soon</div>
              )}
            </div>
          </div>
          );
          })()
        ))}
      </div>

      <div className="home-row">
        <section className="panel">
          <h2>⚔ Play vs Stockfish</h2>
          <div className="field-label">Play as</div>
          <div className="seg">
            {[
              ['w', '♔ White'],
              ['random', '🎲 Random'],
              ['b', '♚ Black'],
            ].map(([v, label]) => (
              <button key={v} className={color === v ? 'on' : ''} onClick={() => setColor(v)}>
                {label}
              </button>
            ))}
          </div>
          <div className="field-label">Opponent strength</div>
          <div className="seg levels">
            {LEVELS.map((L, i) => (
              <button key={L.label} className={level === i ? 'on' : ''} onClick={() => setLevel(i)}>
                <b>{i + 1}</b>
                {L.label}
              </button>
            ))}
          </div>
          <p className="panel-note">The coach grades every move and explains your mistakes. Take-backs and hints are allowed.</p>
          <button className="primary big" onClick={() => onPlay(color, level)}>
            Play ➜
          </button>
        </section>

        <section className="panel">
          <h2>♟ Play a Friend</h2>
          <p className="panel-note">Take turns on this device. White moves first.</p>
          <button className="primary big" onClick={onPlayFriend}>Play a Friend</button>
        </section>

        {configured && (
          <section className="panel">
            <h2>♟ Play Online</h2>
            <p className="panel-note">Play a casual game against a random opponent. No account required.</p>
            <button className="primary big" onClick={onPlayOnline}>Play Online</button>
          </section>
        )}

        <section className="panel" id="lesson-progress">
          <h2>📁 Lesson Progress</h2>
          <div className="account-actions">
            {account && <p className="panel-note">Signed in as {account.displayName || account.email}</p>}
            <button className="primary" disabled={!configured || authPending} onClick={changeAccount}>
              {account ? 'Sign out' : 'Sign in with Google'}
            </button>
            {!configured && <p className="panel-note">Google sign-in needs Firebase setup. Guest play is available.</p>}
            {!account && configured && <p className="panel-note">Sign in to sync your saved lessons across devices.</p>}
            {(authError || syncError || syncStatus) && (
              <p className="panel-note" role="status">{authError || syncError || syncStatus}</p>
            )}
            {syncError && <button className="home-btn" onClick={retrySync}>Retry sync</button>}
          </div>
        </section>

        <section className="panel">
          <h2>🎨 Personalize</h2>
          <div className="field-label">Board</div>
          <div className="themes">
            {BOARD_THEMES.map((t) => (
              <button key={t.id} className={`theme ${settings.theme === t.id ? 'on' : ''}`} onClick={() => onSettings({ theme: t.id })}>
                <MiniBoard theme={t} />
                {t.name}
              </button>
            ))}
          </div>
          <div className="field-label">Options</div>
          {[
            ['coords', 'Show coordinates (a–h, 1–8)'],
            ['legalDots', 'Show legal moves when a piece is selected'],
            ['animation', 'Animate moves'],
          ].map(([k, label]) => (
            <label key={k} className="check">
              <input type="checkbox" checked={settings[k]} onChange={(e) => onSettings({ [k]: e.target.checked })} />
              {label}
            </label>
          ))}
        </section>
      </div>
    </div>
  );
}
