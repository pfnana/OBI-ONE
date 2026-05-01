import { generateResponse } from '../server/services/geminiService.js';
import { textToSpeech } from '../server/services/elevenLabsService.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method not allowed' });
  }

  const { message } = req.body || {};
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'message required' });
  }

  try {
    const text = await generateResponse(message);
    const audio = await textToSpeech(text);
    return res.status(200).json({ text, audio });
  } catch (err) {
    console.error('chat error:', err);
    return res.status(500).json({ error: err.message || 'internal error' });
  }
}

export const config = {
  maxDuration: 30,
};
