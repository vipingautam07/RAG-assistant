import { PDFLoader } from '@langchain/community/document_loaders/fs/pdf';

export async function loadPdf(filePath) {
  const loader = new PDFLoader(filePath, { splitPages: false });
  return loader.load();
}
