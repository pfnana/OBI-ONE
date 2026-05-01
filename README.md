# OBI ONE

Argue football with an AI clone of John Obi Mikel. Type or speak your take; Mikel responds in his own cloned voice with the dramatic, "mayte"-ending, Arsenal-hating intensity you'd expect — animated on a stylized stage with a Samsung Galaxy S5 phone for input, a wire of blue electricity dots while he thinks, and an audio-reactive visualizer when he speaks.

> "Whodaforkayew, mayte. Make no mistake about that."

---

## Stack

- **Frontend** — Vanilla HTML/CSS/JS, no frameworks
- **Backend** — Node.js + Express
- **LLM** — Google Gemini (`gemini-2.5-flash`)
- **TTS** — ElevenLabs
- **STT** — Web Speech API (Chrome only)

Desktop only. Chrome required for voice input.

---

## Setup

```bash
git clone https://github.com/pfnana/OBI-ONE.git
cd OBI-ONE
npm install
cp .env.example .env
```

Then edit `.env` and fill in:

| Variable | Where to get it |
|---|---|
| `GEMINI_API_KEY` | https://aistudio.google.com/app/apikey |
| `ELEVENLABS_API_KEY` | https://elevenlabs.io → profile → API Keys |

`ELEVENLABS_VOICE_ID` and `ELEVENLABS_MODEL` are pre-filled with the cloned Mikel voice and the recommended model.

---

## Run

```bash
npm run dev
```

Opens on http://localhost:3000. Use Chrome.

`npm start` runs it without the file watcher.

---

## How to use

1. Open the site — Mikel is on stage with a Samsung phone bottom-left.
2. **To type**: tap the **Messages** app icon, type your argument, hit send (or Enter).
3. **To speak**: tap the **Phone** app icon, speak your argument, hit ✓ to submit (or ✕ to cancel).
4. The wire lights up while Mikel thinks; he then responds with audio + animated speech.

The browser must allow microphone access for voice input. Audio playback requires a click first (browser autoplay policy — clicking Send/Confirm satisfies it).

---

## Project layout

```
server/
  ├─ server.js                 Express entry — serves public/ and routes /api/chat
  ├─ routes/chat.js            POST /api/chat — calls Gemini, then ElevenLabs
  └─ services/
      ├─ geminiService.js      Gemini integration, holds conversation history in memory
      └─ elevenLabsService.js  TTS via ElevenLabs, returns base64 MP3
public/
  ├─ index.html                Stage markup
  ├─ css/                      styles, sprite, phone, stage
  └─ js/                       state machine, animations, mic, voice→display transformer
img/                           Bet Winner / Chelsea / football
prompts/
  └─ obi_mikel_system_prompt.md   Mikel's full personality + phonetic phrase rules
```

---

## The voice/display split

The one non-obvious thing in the codebase. Gemini outputs **voice version** text with phonetic spellings tuned for ElevenLabs (e.g. `mate`, `de-zaiii-eeer`, `calture`, `doc`). The frontend `textTransformer.js` swaps these to the **display version** (`mayte`, `desire`, `culture`, `dog`) before showing them on screen. ElevenLabs always receives the voice version; the screen always shows the display version.
