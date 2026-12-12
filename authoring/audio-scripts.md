# Audio Scripts & Voice Assignments (Authoring Only)

> **Authoring document — keep separate from candidate exam view before submission.**

## Production Metadata

- **Provider**: ElevenLabs (`Eleven v4`, Text to Speech multi-speaker dialogue editor)
- **Language**: Italian (`it`)
- **Format**: MP3, 44.1 kHz, 128 kbps, mono, ID3 metadata stripped (`-map_metadata -1`)
- **Voices**:
  - **M**: `Enea - Warm & Smooth Italian Narrator` (`aQ9s2C5T9TIPvAFtHWuA`)
  - **F1**: `Rossana - Warm Italian Conversational` (`MuTiG4dbrEGYEy3XP4iP`)
  - **F2**: `Ginevra - Rich, Cheerful and Grounded` (`QITiGyM4owEZrBEf0QV8`)
- **Reproducible API script**: `scripts/generate-audio.mjs` (`ELEVENLABS_API_KEY=... npm run generate:audio`)

---

## Track 1 — `ascolto_1.mp3` — Due amici (5 turns)

| Turn | Voice | Exact spoken text |
|---:|---|---|
| 1 | M (Enea) | Ciao Marta! Sabato mattina vado al mercato. Tu che programmi hai? |
| 2 | F1 (Rossana) | Ciao Paolo! Sabato lavoro. Vai al mercato da solo? Che cosa devi comprare? |
| 3 | M (Enea) | No, vado con mia sorella. Dobbiamo comprare un chilo di mele e mezzo chilo di pomodori. Poi, alle dodici e mezza, mangiamo una pizza. |
| 4 | F1 (Rossana) | Che bello! E nel pomeriggio andate al cinema insieme? |
| 5 | M (Enea) | Io sì, ma mia sorella no. Deve studiare per un esame. Ci vediamo domenica! |

---

## Track 2 — `ascolto_2.mp3` — Alla stazione (12 turns)

| Turn | Voice | Exact spoken text |
|---:|---|---|
| 1 | M (Enea) | Buongiorno, vorrei un biglietto per Venezia, per favore. |
| 2 | F2 (Ginevra) | Buongiorno! Vuole partire oggi o domani? |
| 3 | M (Enea) | Oggi, per favore. |
| 4 | F2 (Ginevra) | Solo andata o andata e ritorno? |
| 5 | M (Enea) | Andata e ritorno, grazie. A che ora parte il prossimo treno? |
| 6 | F2 (Ginevra) | Il prossimo treno parte alle dieci e venti. |
| 7 | M (Enea) | E a che ora arriva a Venezia? |
| 8 | F2 (Ginevra) | Alle undici. Il treno parte dal binario quattro. |
| 9 | M (Enea) | Perfetto. Quanto costa il biglietto? |
| 10 | F2 (Ginevra) | Dodici euro. Paga in contanti o con la carta? |
| 11 | M (Enea) | Con la carta, grazie. |
| 12 | F2 (Ginevra) | Ecco il biglietto. Buon viaggio! |

---

## Track 3 — `ascolto_3.mp3` — Situazioni quotidiane (6 independent situations)

Generated as `situazione_01.mp3` … `situazione_06.mp3` and concatenated via `ffmpeg` with 1.8 s silent intervals (`anullsrc=r=44100:cl=mono`) between situations. Narrator (`F2`) announces `Numero uno.` … `Numero sei.` neutrally before each situation.

| No. | Voice | Exact spoken text |
|---:|---|---|
| 1 | Narrator (F2) | Numero uno. |
| 1 | F1 (Rossana) | Scusa, sai dov'è la biblioteca? |
| 1 | M (Enea) | Sì, è vicino alla mensa. Vai sempre dritto e poi gira a sinistra. |
| 2 | Narrator (F2) | Numero due. |
| 2 | M (Enea) | Buongiorno, vorrei un cappuccino e un cornetto. |
| 2 | F2 (Ginevra) | Certo! Il cappuccino costa un euro e cinquanta e il cornetto un euro. |
| 3 | Narrator (F2) | Numero tre. |
| 3 | F1 (Rossana) | Vuoi venire al cinema stasera? |
| 3 | M (Enea) | Mi dispiace, non posso. Domani ho un esame e devo studiare. |
| 4 | Narrator (F2) | Numero quattro. |
| 4 | F2 (Ginevra) | Attenzione, studenti! Oggi la lezione di italiano è alle quindici, nell'aula dodici. La lezione non è alle quattordici. |
| 5 | Narrator (F2) | Numero cinque. |
| 5 | M (Enea) | Ciao, sono Luca. Ieri ho giocato a calcio con i miei amici. Oggi ho mal di schiena e resto a casa. |
| 6 | Narrator (F2) | Numero sei. |
| 6 | F1 (Rossana) | Cerco una camera singola a Padova, vicino all'università. Posso spendere quattrocento euro al mese. Ho bisogno della camera da gennaio. |
