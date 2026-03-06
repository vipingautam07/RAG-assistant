import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();


import ragRoutes from './routes/rag.routes.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use('/rag', ragRoutes);
app.use('/rag/api', ragRoutes);

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
