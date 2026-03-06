import * as ragService from '../services/rag.service.js';

export async function indexDocument(req, res) {
  try {
    // hard‑coded document path for indexing
    const filePath = './frontend.pdf';
    const startChunk = parseInt(req.query.startChunk) || 0;
    await ragService.indexDocument(filePath, startChunk);
    return res.json({ ok: true, file: filePath, message: `Indexing completed starting from chunk ${startChunk}.` });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}

export async function chat(req, res) {
  try {
    const { question } = req.body;
    if (!question) return res.status(400).json({ error: 'question required' });
    const answer = await ragService.chat(question);
    return res.json({ question,  answer });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}
