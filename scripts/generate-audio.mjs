#!/usr/bin/env node
/**
 * Reproducible ElevenLabs Text-to-Dialogue audio generation script for the Italian A1 Mock Exam.
 *
 * Official endpoint reference:
 *   https://elevenlabs.io/docs/api-reference/text-to-dialogue/convert
 *
 * Usage:
 *   ELEVENLABS_API_KEY=... node scripts/generate-audio.mjs
 *
 * Never stores secrets in source files, command output, or logs.
 * Optionally override voice IDs via env vars:
 *   VOICE_ID_M, VOICE_ID_F1, VOICE_ID_F2, ELEVENLABS_DIALOGUE_MODEL
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const outDir = path.join(rootDir, 'assets', 'audio');

const API_KEY = process.env.ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error('Error: ELEVENLABS_API_KEY environment variable is required.');
  console.error('Run: ELEVENLABS_API_KEY="<your-key>" node scripts/generate-audio.mjs');
  process.exit(1);
}

// Verified native Italian voices from authenticated ElevenLabs voice list
const VOICES = {
  M: process.env.VOICE_ID_M || 'aQ9s2C5T9TIPvAFtHWuA',  // Enea - Warm & Smooth Italian Narrator
  F1: process.env.VOICE_ID_F1 || 'MuTiG4dbrEGYEy3XP4iP', // Rossana - Warm Italian Conversational
  F2: process.env.VOICE_ID_F2 || 'QITiGyM4owEZrBEf0QV8', // Ginevra - Rich, Cheerful and Grounded
};

// API dialogue model identifier (Eleven v3 / v4 dialogue endpoint)
const MODEL_ID = process.env.ELEVENLABS_DIALOGUE_MODEL || 'eleven_v3';

const TRACK_1 = [
  { voice_id: VOICES.M, text: 'Ciao Marta! Sabato mattina vado al mercato. Tu che programmi hai?' },
  { voice_id: VOICES.F1, text: 'Ciao Paolo! Sabato lavoro. Vai al mercato da solo? Che cosa devi comprare?' },
  { voice_id: VOICES.M, text: 'No, vado con mia sorella. Dobbiamo comprare un chilo di mele e mezzo chilo di pomodori. Poi, alle dodici e mezza, mangiamo una pizza.' },
  { voice_id: VOICES.F1, text: 'Che bello! E nel pomeriggio andate al cinema insieme?' },
  { voice_id: VOICES.M, text: 'Io sì, ma mia sorella no. Deve studiare per un esame. Ci vediamo domenica!' },
];

const TRACK_2 = [
  { voice_id: VOICES.M, text: 'Buongiorno, vorrei un biglietto per Venezia, per favore.' },
  { voice_id: VOICES.F2, text: 'Buongiorno! Vuole partire oggi o domani?' },
  { voice_id: VOICES.M, text: 'Oggi, per favore.' },
  { voice_id: VOICES.F2, text: 'Solo andata o andata e ritorno?' },
  { voice_id: VOICES.M, text: 'Andata e ritorno, grazie. A che ora parte il prossimo treno?' },
  { voice_id: VOICES.F2, text: 'Il prossimo treno parte alle dieci e venti.' },
  { voice_id: VOICES.M, text: 'E a che ora arriva a Venezia?' },
  { voice_id: VOICES.F2, text: 'Alle undici. Il treno parte dal binario quattro.' },
  { voice_id: VOICES.M, text: 'Perfetto. Quanto costa il biglietto?' },
  { voice_id: VOICES.F2, text: 'Dodici euro. Paga in contanti o con la carta?' },
  { voice_id: VOICES.M, text: 'Con la carta, grazie.' },
  { voice_id: VOICES.F2, text: 'Ecco il biglietto. Buon viaggio!' },
];

const TRACK_3_SITUATIONS = [
  [
    { voice_id: VOICES.F2, text: 'Numero uno.' },
    { voice_id: VOICES.F1, text: "Scusa, sai dov'è la biblioteca?" },
    { voice_id: VOICES.M, text: 'Sì, è vicino alla mensa. Vai sempre dritto e poi gira a sinistra.' },
  ],
  [
    { voice_id: VOICES.F2, text: 'Numero due.' },
    { voice_id: VOICES.M, text: 'Buongiorno, vorrei un cappuccino e un cornetto.' },
    { voice_id: VOICES.F2, text: 'Certo! Il cappuccino costa un euro e cinquanta e il cornetto un euro.' },
  ],
  [
    { voice_id: VOICES.F2, text: 'Numero tre.' },
    { voice_id: VOICES.F1, text: 'Vuoi venire al cinema stasera?' },
    { voice_id: VOICES.M, text: 'Mi dispiace, non posso. Domani ho un esame e devo studiare.' },
  ],
  [
    { voice_id: VOICES.F2, text: 'Numero quattro.' },
    { voice_id: VOICES.F2, text: "Attenzione, studenti! Oggi la lezione di italiano è alle quindici, nell'aula dodici. La lezione non è alle quattordici." },
  ],
  [
    { voice_id: VOICES.F2, text: 'Numero cinque.' },
    { voice_id: VOICES.M, text: 'Ciao, sono Luca. Ieri ho giocato a calcio con i miei amici. Oggi ho mal di schiena e resto a casa.' },
  ],
  [
    { voice_id: VOICES.F2, text: 'Numero sei.' },
    { voice_id: VOICES.F1, text: "Cerco una camera singola a Padova, vicino all'università. Posso spendere quattrocento euro al mese. Ho bisogno della camera da gennaio." },
  ],
];

async function callTextToDialogue(inputs, outputPath) {
  const res = await fetch('https://api.elevenlabs.io/v1/text-to-dialogue?output_format=mp3_44100_128', {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      Accept: 'audio/mpeg',
    },
    body: JSON.stringify({
      model_id: MODEL_ID,
      language_code: 'it',
      inputs,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`ElevenLabs API error (${res.status}): ${errText.slice(0, 300)}`);
  }

  const rawBuf = Buffer.from(await res.arrayBuffer());
  const tmpPath = `${outputPath}.raw.mp3`;
  fs.writeFileSync(tmpPath, rawBuf);
  // Strip any metadata tags cleanly so no script text can ever appear in ID3 headers
  execFileSync('ffmpeg', ['-y', '-i', tmpPath, '-c', 'copy', '-map_metadata', '-1', outputPath], { stdio: 'ignore' });
  fs.unlinkSync(tmpPath);
}

function concatTrack3(situationPaths, finalPath) {
  const args = ['-y'];
  for (const p of situationPaths) {
    args.push('-i', p);
  }
  // 1.8s silence gap between independent situations
  args.push('-f', 'lavfi', '-t', '1.8', '-i', 'anullsrc=r=44100:cl=mono');

  const silIdx = situationPaths.length;
  const filterParts = [];
  for (let i = 0; i < situationPaths.length; i += 1) {
    filterParts.push(`[${i}:a]`);
    if (i < situationPaths.length - 1) {
      filterParts.push(`[${silIdx}:a]`);
    }
  }
  const nSegments = situationPaths.length * 2 - 1;
  args.push(
    '-filter_complex',
    `${filterParts.join('')}concat=n=${nSegments}:v=0:a=1[out]`,
    '-map',
    '[out]',
    '-c:a',
    'libmp3lame',
    '-b:a',
    '128k',
    '-ar',
    '44100',
    '-ac',
    '1',
    '-map_metadata',
    '-1',
    finalPath,
  );
  execFileSync('ffmpeg', args, { stdio: 'ignore' });
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });
  console.log('Generating ascolto_1.mp3...');
  await callTextToDialogue(TRACK_1, path.join(outDir, 'ascolto_1.mp3'));

  console.log('Generating ascolto_2.mp3...');
  await callTextToDialogue(TRACK_2, path.join(outDir, 'ascolto_2.mp3'));

  const sitPaths = [];
  for (let i = 0; i < TRACK_3_SITUATIONS.length; i += 1) {
    const p = path.join(outDir, `situazione_0${i + 1}.mp3`);
    console.log(`Generating situazione_0${i + 1}.mp3...`);
    await callTextToDialogue(TRACK_3_SITUATIONS[i], p);
    sitPaths.push(p);
  }

  console.log('Concatenating ascolto_3.mp3 with 1.8 s pauses...');
  concatTrack3(sitPaths, path.join(outDir, 'ascolto_3.mp3'));
  console.log('Done. Run ffprobe to verify durations and metadata.');
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
