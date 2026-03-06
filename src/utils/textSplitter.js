import { RecursiveCharacterTextSplitter } from '@langchain/textsplitters';

export async function splitText(content, chunkSize = 500, chunkOverlap = 100) {
  const splitter = new RecursiveCharacterTextSplitter({ chunkSize, chunkOverlap });
  return splitter.splitText(content);
}
