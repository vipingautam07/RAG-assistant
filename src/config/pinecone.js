import { Pinecone as PineconeClient } from '@pinecone-database/pinecone';

export function createPineconeClient() {
  const client = new PineconeClient();
  return client;
}
