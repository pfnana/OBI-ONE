# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

OBI ONE is a web app where users argue about football with an AI clone of John Obi Mikel. Users type or speak their argument; Mikel responds via Gemini (LLM) + ElevenLabs (TTS), and the response plays as audio with an animated Mikel sprite on a stylized stage.

Stack: Vanilla JS/HTML/CSS frontend, Node.js + Express backend, Google Gemini API, ElevenLabs TTS API, Web Speech API (browser STT).

## Commands

```bash
npm install
cp .env.example .env   # fill in GEMINI_API_KEY and ELEVENLABS_API_KEY
npm run dev            # dev server with auto-reload (node --watch)
npm start              # production
# Open http://localhost:3000
```

No test suite. No lint tooling.

## Environment Variables

See `.env.example`. Required: `GEMINI_API_KEY`, `ELEVENLABS_API_KEY`. Optional overrides: `ELEVENLABS_VOICE_ID`, `ELEVENLABS_MODEL`, `PORT`.

## Architecture

### Request Flow

```
User input (text or mic)
  → main.js: setState('loading')
  → POST /api/chat { message }
  → server/routes/chat.js:
      geminiService.generateResponse()  → voice-version text
      elevenLabsService.textToSpeech()  → base64 MP3
      returns { text, audio }
  → frontend: textTransformer.js converts voice text → display text
  → audio plays → setState('speaking')
  → audio ends  → setState('homepage')
```

### State Machine

The entire UI is driven by `body[data-state]`. Five states: `homepage`, `messaging`, `recording`, `loading`, `speaking`. All animations and visibility are CSS-only, keyed off this attribute. `main.js` is the single orchestrator that owns state transitions.

### Voice vs. Display Text Split

This is the most critical pattern in the codebase. Gemini outputs **voice-version** text with phonetic spellings optimized for ElevenLabs pronunciation (e.g., `de-zaiii-eeer`, `calture`, `doc`). The frontend `textTransformer.js` converts this to **display-version** text for the speech box (e.g., `desire`, `culture`, `dog`). Never send display text to ElevenLabs or voice text to the screen.

### Key Files

| File | Purpose |
|------|---------|
| `public/js/main.js` | State machine, orchestrates all modules |
| `public/js/phoneController.js` | Samsung phone screen routing |
| `public/js/textTransformer.js` | Voice → display text mapping (regex replacements) |
| `public/js/wireAnimation.js` | SVG blue dot animation along phone-to-Mikel wire |
| `public/js/audioVisualizer.js` | 4 green dots reacting to output audio (Web Audio API) |
| `public/js/micVisualizer.js` | Phone mic bars reacting to microphone input |
| `public/js/speechRecognition.js` | Web Speech API wrapper |
| `server/routes/chat.js` | POST /api/chat — calls Gemini then ElevenLabs |
| `server/services/geminiService.js` | Gemini integration, keeps conversation history in memory |
| `server/services/elevenLabsService.js` | ElevenLabs TTS, returns base64 MP3 |
| `prompts/obi_mikel_system_prompt.md` | Mikel's full personality and phonetic phrase rules |

### Gemini Config

Model: `gemini-2.5-flash`, temperature 0.9, max 500 tokens. System prompt loaded once from `prompts/obi_mikel_system_prompt.md`. Conversation history held in memory (resets on server restart). Markdown stripped from responses.

### ElevenLabs Config

Voice ID: `mnqZpwUWpRPTQYV2orCU`. Model: `eleven_multilingual_v2`. Stability 0.5, similarity boost 0.85, style 0.6, speaker boost true.

## Design Constraints

- **Desktop only** — no responsive/mobile CSS.
- **No frameworks** — pure vanilla JS and CSS throughout.
- **Black background** (`#0a0a0a`) everywhere.
- CSS animations only — no JS animation logic for sprite or state visuals.
- Audio playback requires prior user interaction (browser autoplay policy).
- Speech recognition requires mic permission.
