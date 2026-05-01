import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenerativeAI } from '@google/generative-ai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROMPT_PATH = path.resolve(__dirname, '../../prompts/obi_mikel_system_prompt.md');

const SYSTEM_PROMPT = fs.readFileSync(PROMPT_PATH, 'utf-8');

if (!process.env.GEMINI_API_KEY) {
  console.warn('[gemini] GEMINI_API_KEY not set — /api/chat will fail until you fill in .env');
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'missing');

const model = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash',
  systemInstruction: SYSTEM_PROMPT,
  generationConfig: {
    temperature: 0.9,
    maxOutputTokens: 500,
  },
});

const history = [];

function stripMarkdown(text) {
  return text
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/`(.+?)`/g, '$1')
    .replace(/^#+\s+/gm, '')
    .replace(/^\s*[-*]\s+/gm, '')
    .trim();
}

export async function generateResponse(userMessage) {
  const chat = model.startChat({ history });
  const result = await chat.sendMessage(userMessage);
  const raw = result.response.text();
  const clean = stripMarkdown(raw);

  history.push({ role: 'user', parts: [{ text: userMessage }] });
  history.push({ role: 'model', parts: [{ text: clean }] });

  if (history.length > 40) history.splice(0, history.length - 40);

  return clean;
}
