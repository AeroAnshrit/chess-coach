// Coach voices.
//  1. AI voice (Kokoro): lines pre-recorded by `npm run voices` into public/voice/<voice>/<key>.wav.
//     In the app an AI voice is written 'ai:<voice>', e.g. 'ai:af_heart'.
//  2. Fallback: the browser's built-in text-to-speech (matching the coach's gender) for lines not recorded yet.

export const COACHES = [
  { id: 'mira', name: 'Mira', img: `${import.meta.env.BASE_URL}coach.jpg`, aiVoice: 'af_heart', gender: 'f', hello: 'Hi! I am Mira. Let us play some chess!' },
  { id: 'kai', name: 'Kai', img: `${import.meta.env.BASE_URL}coach-kai.jpg`, aiVoice: 'am_michael', gender: 'm', hello: 'Hey! I am Kai. Ready to play some chess?' },
];
export const AI_VOICE = COACHES[0].aiVoice; // default voice for `npm run voices`

const PREFERRED = [/aria.*natural/i, /jenny.*natural/i, /ana.*natural/i, /ava.*natural/i, /emma.*natural/i,
  /michelle.*natural/i, /natural/i, /google us english/i, /google uk english female/i, /zira/i, /samantha/i, /female/i];
const MALE = /\b(david|mark|guy|ryan|christopher|eric|andrew|brian|roger|steffan|george|james|william|liam|thomas|connor|mitchell|prabhat|ravi|daniel|alex|fred|tom|male)\b/i;

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
const PIECES = { K: 'King', Q: 'Queen', R: 'Rook', B: 'Bishop', N: 'Knight' };

// ---------- Text -> speakable words (shared with scripts/make-voices.mjs) ----------
function sanToWords(san) {
  if (/^O-O-O/.test(san)) return 'castles queenside' + (san.includes('#') ? ', checkmate' : san.includes('+') ? ', check' : '');
  if (/^O-O/.test(san)) return 'castles kingside' + (san.includes('#') ? ', checkmate' : san.includes('+') ? ', check' : '');
  const m = san.match(/^([KQRBN])?([a-h]?[1-8]?)(x)?([a-h][1-8])(=([QRBN]))?([+#])?$/);
  if (!m) return san;
  const [, piece, from, x, to, , promo, chk] = m;
  let s = piece ? PIECES[piece] : from ? `${from} pawn` : '';
  if (piece && from) s += ` ${from}`;
  s += x ? ` takes ${to[0]} ${to[1]}` : ` ${to[0]} ${to[1]}`;
  s = s.trim();
  if (promo) s += `, promotes to ${PIECES[promo]}`;
  if (chk === '+') s += ', check';
  if (chk === '#') s += ', checkmate';
  return s;
}

export function toSpeech(text) {
  return text
    .replace(/\b(O-O-O|O-O|[KQRBN]?[a-h]?[1-8]?x?[a-h][1-8](=[QRBN])?[+#]?)(?=[\s.,:!?)'"]|$)/g, (t) => sanToWords(t))
    .replace(/(\d+)%/g, '$1 percent')
    .replace(/[★✓✔✖⚔◇💡🎉↶⟲➜]|\?\?|\?!|(?<=\s)\?(?=\s)/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// Stable file name for a spoken line (FNV-1a hash of the speakable text).
export function speechKey(text) {
  const s = toSpeech(text);
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

// ---------- Browser voices (fallback) ----------
// gender 'f' or 'm': only voices that match the coach.
export function listVoices(gender = 'f') {
  if (!synth) return [];
  return synth.getVoices().filter((v) => v.lang.startsWith('en') && MALE.test(v.name.replace(/female/i, '')) === (gender === 'm'));
}

function defaultBrowserVoice(gender) {
  const voices = listVoices(gender);
  if (gender === 'f') {
    for (const re of PREFERRED) {
      const v = voices.find((x) => re.test(x.name));
      if (v) return v;
    }
  }
  return voices.find((x) => /natural/i.test(x.name)) || voices[0];
}

export function onVoicesReady(cb) {
  if (!synth) return;
  if (synth.getVoices().length) cb();
  synth.addEventListener('voiceschanged', cb);
}

// ---------- AI clip library (one manifest per voice, re-checked every minute while recording runs) ----------
const manifests = {}; // voice -> { keys: Set, at: time }
function loadManifest(voice) {
  const m = manifests[voice];
  if (m && Date.now() - m.at < 60000) return m.promise;
  const entry = { keys: m?.keys || new Set(), at: Date.now() };
  entry.promise = fetch(`${import.meta.env.BASE_URL}voice/${voice}/manifest.json`, { cache: 'no-store' })
    .then((r) => (r.ok ? r.json() : []))
    .then((keys) => (entry.keys = new Set(keys)))
    .catch(() => {})
    .then(() => entry.keys);
  manifests[voice] = entry;
  return entry.promise;
}

// ---------- Playback queue ----------
const queue = [];
let playing = null; // { audio } or { utterance }
let talkingCb = null;
let gen = 0;

function setTalking(v) {
  talkingCb?.(v);
}

function playNext() {
  const item = queue.shift();
  if (!item) {
    playing = null;
    setTalking(false);
    return;
  }
  setTalking(true);
  const myGen = gen;
  const done = () => {
    if (myGen === gen) playNext();
  };
  if (item.aiVoice && item.recorded) {
    const audio = new Audio(`${import.meta.env.BASE_URL}voice/${item.aiVoice}/${item.key}.wav`);
    audio.onended = audio.onerror = done;
    playing = { audio };
    audio.play().catch(done);
  } else if (synth) {
    const u = new SpeechSynthesisUtterance(toSpeech(item.text));
    const v = listVoices(item.gender).find((x) => x.name === item.browserVoice) || defaultBrowserVoice(item.gender);
    if (v) u.voice = v;
    u.pitch = item.gender === 'm' ? 1.0 : 1.2;
    u.onend = u.onerror = done;
    playing = { utterance: u };
    synth.speak(u);
  } else done();
}

// voice: 'ai:<kokoro voice>' or the name of a browser voice. coach: entry of COACHES.
export async function speak(text, { voice, coach = COACHES[0], interrupt = false, onTalking } = {}) {
  if (!text) return;
  if (onTalking) talkingCb = onTalking;
  if (interrupt) stopSpeaking();
  const myGen = gen;
  const key = speechKey(text);
  // AI voice selected: use the coach's recording; if missing, fall back to a browser voice of the same gender.
  const aiVoice = !voice || voice.startsWith('ai:') ? coach.aiVoice : null;
  const recorded = aiVoice ? (await loadManifest(aiVoice)).has(key) : false;
  if (myGen !== gen) return; // interrupted while loading
  queue.push({ text, key, aiVoice, recorded, browserVoice: voice, gender: coach.gender });
  if (!playing) playNext();
}

export function stopSpeaking() {
  gen++;
  queue.length = 0;
  if (playing?.audio) playing.audio.pause();
  synth?.cancel();
  playing = null;
  setTalking(false);
}
