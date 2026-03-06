import dotenv from 'dotenv';
dotenv.config();

import { GoogleGenerativeAIEmbeddings } from '@langchain/google-genai';
import { Pinecone as PineconeClient } from '@pinecone-database/pinecone';
import { PineconeStore } from '@langchain/pinecone';

let vectorStore;

class TruncatedGoogleEmbeddings extends GoogleGenerativeAIEmbeddings {
  async embedQuery(document) {
    const res = await super.embedQuery(document);
    if (!res || res.length === 0) throw new Error("Google API returned empty embedding for query");
    return res.slice(0, 768);
  }
  async embedDocuments(texts) {
    const CHUNK_SIZE = 5;
    const finalEmbeddings = [];
    
    for (let i = 0; i < texts.length; i += CHUNK_SIZE) {
      const chunk = texts.slice(i, i + CHUNK_SIZE);
      console.log(`Embedding chunk ${i} to ${i + chunk.length} of ${texts.length}...`);
      
      try {
        const reqs = chunk.map(text => ({
          content: { role: "user", parts: [{ text }] }
        }));
        const res = await this.client.batchEmbedContents({ requests: reqs });
        
        finalEmbeddings.push(...res.embeddings.map(e => e.values.slice(0, 768)));
      } catch (err) {
        console.error("Direct API Error on batch:", err);
        throw err;
      }
      
      if (texts.length > CHUNK_SIZE) await new Promise(r => setTimeout(r, 2500));
    }
    return finalEmbeddings;
  }
}

export async function getVectorStore() {
  if (vectorStore) return vectorStore;

  const embeddings = new TruncatedGoogleEmbeddings({
    model: 'gemini-embedding-001',
    apiKey: process.env.GEMINI_API_KEY,
    maxBatchSize: 10,
  });

  const pinecone = new PineconeClient();
  const pineconeIndex = pinecone.Index(process.env.PINECONE_INDEX_NAME);

  vectorStore = await PineconeStore.fromExistingIndex(embeddings, {
    pineconeIndex,
    maxConcurrency: 1,
  });

  return vectorStore;
}
