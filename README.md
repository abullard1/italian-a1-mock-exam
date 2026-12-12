# Italian A1 Mock Exam — UniPD CLA (Bianco)

Offline-capable interactive practice examination for the University of Padua (UniPD), Centro Linguistico di Ateneo (CLA), Italian A1 Bianco end-of-course assessment (aligned with *Volentieri! Corso di lingua e cultura italiana, livello A1*, Loescher, ISBN 9788858335901).

## Quick Start

### Option 1 — Single Standalone Offline HTML (zero build tools or server)
Open `Italian_A1_Mock_Exam_Standalone.html` directly in any modern browser (`file://`). All styles, scripts, the E1/O3 café SVG illustration, and all three ElevenLabs Italian MP3 tracks are embedded directly as base64 data URLs.

### Option 2 — Local Web Server (`dist/` folder build)
```bash
npm start
# Serves http://127.0.0.1:4173/
```
(Optionally set `PORT=8080 npm start`.)

## Rebuild from Source

```bash
npm install
npm run build
```
`npm run build` outputs:
- `dist/index.html`, `dist/app.js`, `dist/styles.css`, and `dist/assets/audio/*.mp3`
- `Italian_A1_Mock_Exam_Standalone.html` (single-file offline bundle)
- Refreshes `authoring/answer-key.json` and `authoring/transcripts.json` from the single TypeScript source of truth.

## Run Tests

```bash
npm run test:unit   # Grading, normalization, weighting, and bank integrity unit tests
npm run test:e2e    # Real headless Chromium E2E acceptance tests (network-disabled standalone + folder build)
npm test            # Build + unit tests + E2E acceptance suite
```

## Project Layout

- `src/data/exam-content.ts` — Candidate-facing questions, passages, notices, prompts, options (no keys)
- `src/data/answer-key.ts` — Answer keys, rationales, unit tags, writing models, and audio transcripts (unlocked only post-submission)
- `src/data/cafe-scene.svg.ts` — Original label-free vector SVG illustration for E1 and O3
- `src/engine/` — Normalization (`normalize.ts`), full-precision scoring (`scoring.ts`), versioned `localStorage` persistence (`storage.ts`), JSON/TXT report export (`report.ts`), and listening playback protocol (`audio-controller.ts`)
- `src/ui/` — Accessible responsive exam UI (`app.ts`, `styles.css`, `icons.ts`)
- `assets/audio/` — Local ElevenLabs multi-speaker MP3 recordings (`ascolto_1.mp3`, `ascolto_2.mp3`, `ascolto_3.mp3`, `situazione_01.mp3`–`06.mp3`, `audio_manifest.json`)
- `authoring/` — Separate authoring-only answer key (`answer-key.json`), structured transcripts (`transcripts.json`), and audio scripts (`audio-scripts.md`)
- `scripts/build.mjs` — Production folder + standalone HTML bundler
- `scripts/generate-audio.mjs` — Reproducible ElevenLabs Text-to-Dialogue API script (reads `ELEVENLABS_API_KEY` from environment; never stores secrets)

## Audio Provenance

All three listening tracks were generated with **ElevenLabs (`Eleven v4`, Italian language override, MP3 44.1 kHz / 128 kbps)** using three distinct native Italian voices:
- **M**: Enea — Warm & Smooth Italian Narrator (`aQ9s2C5T9TIPvAFtHWuA`)
- **F1**: Rossana — Warm Italian Conversational (`MuTiG4dbrEGYEy3XP4iP`)
- **F2**: Ginevra — Rich, Cheerful and Grounded (`QITiGyM4owEZrBEf0QV8`)

Track 3 combines `situazione_01.mp3`–`situazione_06.mp3` with 1.8 s silent pauses between situations via `ffmpeg`, and ID3 metadata was stripped (`-map_metadata -1`) so no script text appears in file metadata. See `assets/audio/audio_manifest.json` for durations, byte sizes, and `volumedetect` statistics.

To regenerate audio programmatically via the official Text-to-Dialogue endpoint:
```bash
ELEVENLABS_API_KEY="<your-key>" npm run generate:audio
```
