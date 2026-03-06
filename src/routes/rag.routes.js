import express from 'express';
import { indexDocument, chat } from '../controllers/rag.controller.js';

const router = express.Router();

// index endpoint uses a fixed PDF file rather than an uploaded one
router.post('/index', indexDocument);
router.post('/chat', express.json(), chat);

export default router;
