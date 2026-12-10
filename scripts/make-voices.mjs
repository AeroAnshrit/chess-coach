// Pre-records everything Mira says with the free Kokoro AI voice (runs locally, no API key).
// Records every coach's voice. Only lines not recorded yet are generated, so re-run it after adding lessons:   npm run voices
// Output: public/voice/<voice>/<key>.wav + manifest.json (list of recorded keys).
import { KokoroTTS } from 'kokoro-js';
import fs from 'node:fs';
import path from 'node:path';
import { allLessons } from '../src/lessons.js';
import { REACTIONS, MESSAGES } from '../src/phrases.js';
import { TIPS } from '../src/tips.js';
import { COACHES, speechKey, toSpeech } from '../src/voice.js';

// npm run voices            -> every coach's voice (Mira first)
// npm run voices af_bella   -> just that Kokoro voice
const voices = process.argv[2] ? [process.argv[2]] : COACHES.map((c) => c.aiVoice);

// ---- Collect every line, most-used first ----
const lines = [];
const add = (t) => t && lines.push(t);
Object.values(REACTIONS).flat().forEach(add);
Object.values(MESSAGES).forEach(add);
Object.values(TIPS).forEach(add);
for (const l of allLessons()) {
  add(l.intro);
  Object.values(l.accept || {}).forEach(add);
  (l.notes || []).forEach(add);
  Object.values(l.wrong || {}).forEach(add);
  add(l.hint);
  add(l.success);
}
// ---- 16-bit PCM WAV (half the size of the float WAV kokoro writes) ----
function wav16(samples, rate) {
  const buf = Buffer.alloc(44 + samples.length * 2);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + samples.length * 2, 4);
  buf.write('WAVEfmt ', 8);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20); // PCM
  buf.writeUInt16LE(1, 22); // mono
  buf.writeUInt32LE(rate, 24);
  buf.writeUInt32LE(rate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(samples.length * 2, 40);
  for (let i = 0; i < samples.length; i++) {
    const v = Math.max(-1, Math.min(1, samples[i]));
    buf.writeInt16LE(Math.round(v * 32767), 44 + i * 2);
  }
  return buf;
}


let tts = null;
for (const voice of voices) {
  const coach = COACHES.find((c) => c.aiVoice === voice);
  const outDir = path.resolve('public/voice', voice);
  fs.mkdirSync(outDir, { recursive: true });
  const writeManifest = () => {
    const keys = fs.readdirSync(outDir).filter((f) => f.endsWith('.wav')).map((f) => f.slice(0, -4));
    fs.writeFileSync(path.join(outDir, 'manifest.json'), JSON.stringify(keys));
  };
  const todo = [];
  const seen = new Set();
  for (const t of [coach?.hello, ...lines]) {
    if (!t) continue;
    const k = speechKey(t);
    if (seen.has(k)) continue;
    seen.add(k);
    if (!fs.existsSync(path.join(outDir, `${k}.wav`))) todo.push({ k, t });
  }
  writeManifest();
  console.log(`${voice}: ${seen.size} lines, ${seen.size - todo.length} already recorded, ${todo.length} to record.`);
  if (!todo.length) continue;
  tts ??= await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'q8', device: 'cpu' });
  const t0 = Date.now();
  for (let i = 0; i < todo.length; i++) {
    const { k, t } = todo[i];
    const audio = await tts.generate(toSpeech(t), { voice, speed: 1.0 });
    fs.writeFileSync(path.join(outDir, `${k}.wav`), wav16(audio.audio, audio.sampling_rate));
    writeManifest(); // the app can use each line as soon as it exists
    const per = (Date.now() - t0) / (i + 1);
    console.log(`${voice} [${i + 1}/${todo.length}] ~${Math.round((per * (todo.length - i - 1)) / 60000)} min left  ${t.slice(0, 60)}`);
  }
}
console.log('All lines recorded.');
