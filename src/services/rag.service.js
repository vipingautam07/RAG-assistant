import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';
import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';
import Groq from 'groq-sdk';
import { getVectorStore } from './embedding.service.js';

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function indexDocument(filePath, startChunk = 0) {
  const docLoader = new PDFLoader(filePath, { splitPages: false });
  const docs = await docLoader.load();

  const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 500, chunkOverlap: 100 });
  const texts = await splitter.splitText(docs[0].pageContent);

  const documents = texts.map((chunk) => ({ pageContent: chunk, metadata: docs[0].metadata }));
  
  const docsToProcess = documents.slice(startChunk);
  console.log(`Starting indexing from chunk ${startChunk}. Remaining chunks: ${docsToProcess.length}`);

  const vectorStore = await getVectorStore();
  await vectorStore.addDocuments(docsToProcess);
}

export async function chat(question) {
  const vectorStore = await getVectorStore();
  const relevantChunks = await vectorStore.similaritySearch(question, 3);
  const relevant = relevantChunks.map((c) => c.pageContent).join('\n\n');

  const SYSTEM_PROMPT = `You are an assistant for question-answering tasks. Use the following relevant pieces of retrieved context to answer the question. If you don't know the answer, say I don't know.`;

  const userQuery = `\nQuestion : ${question}\nRelevant Context : ${relevant}\nAnswer:`;

  const completion = await groq.chat.completions.create({
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userQuery },
    ],
    model: 'openai/gpt-oss-20b',
  });

  return completion.choices?.[0]?.message?.content || null;
}
