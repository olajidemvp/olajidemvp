import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { paraphraseText } from './paraphrase.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Paraphrase endpoint
app.post('/api/paraphrase', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const apiKey = process.env.ANTHROPIC_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: 'Server configuration error: API key not found'
      });
    }

    const paraphrasedText = await paraphraseText(text, apiKey);

    res.json({
      success: true,
      original: text,
      paraphrased: paraphrasedText,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Paraphrase error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'An error occurred while paraphrasing',
    });
  }
});

app.listen(PORT, () => {
  console.log(`ParaphraseFlow server running on port ${PORT}`);
  console.log(`API Key configured: ${!!process.env.ANTHROPIC_API_KEY}`);
});
