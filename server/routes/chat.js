import { Router } from 'express';
import { generateResponse } from '../services/geminiService.js';
import { textToSpeech } from '../services/elevenLabsService.js';

const router = Router();

router.post('/', async (req, res) => {
  const { message } = req.body || {};
  if (!message || typeof message !== 'string') {
    return res.status(400).json({ error: 'message required' });
  }

  try {
    const text = await generateResponse(message);
    const audio = await textToSpeech(text);
    res.json({ text, audio });
  } catch (err) {
    console.error('chat error:', err);
    res.status(500).json({ error: err.message || 'internal error' });
  }
});

export default router;
