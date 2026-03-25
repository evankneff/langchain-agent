import { OpenAIEmbeddings } from '@langchain/openai';
import { MemoryVectorStore } from 'langchain/vectorstores/memory';
import { RecursiveCharacterTextSplitter } from 'langchain/text_splitter';
import { Document } from '@langchain/core/documents';
import { readdir, readFile } from 'fs/promises';
import { join, extname } from 'path';
import { config } from '../config/env.js';
import { logger } from './logger.js';

/**
 * Initialize and populate the vector store with documents
 */
export async function initializeVectorStore(): Promise<MemoryVectorStore> {
  logger.info('Initializing vector store...');

  // Create embeddings
  const embeddings = new OpenAIEmbeddings({
    openAIApiKey: config.openaiApiKey,
    modelName: 'text-embedding-3-small',
  });

  // Load documents from the documents directory
  const documents = await loadDocuments(config.documentsPath);

  logger.info(`Loaded ${documents.length} document chunks`);

  // Create vector store
  const vectorStore = await MemoryVectorStore.fromDocuments(
    documents,
    embeddings
  );

  logger.info('Vector store initialized successfully');

  return vectorStore;
}

/**
 * Load and chunk documents from a directory
 */
async function loadDocuments(documentsPath: string): Promise<Document[]> {
  const documents: Document[] = [];

  try {
    // Read all files in the documents directory
    const files = await readdir(documentsPath);

    // Filter for text and markdown files
    const textFiles = files.filter(file => {
      const ext = extname(file).toLowerCase();
      return ext === '.txt' || ext === '.md' || ext === '.markdown';
    });

    logger.info(`Found ${textFiles.length} text files to process`);

    // Text splitter for chunking
    const splitter = new RecursiveCharacterTextSplitter({
      chunkSize: 1000,
      chunkOverlap: 200,
    });

    // Process each file
    for (const file of textFiles) {
      const filePath = join(documentsPath, file);
      const content = await readFile(filePath, 'utf-8');

      // Split into chunks
      const chunks = await splitter.createDocuments(
        [content],
        [{ source: file }]
      );

      // Add chunk index to metadata
      chunks.forEach((chunk, index) => {
        chunk.metadata.chunkIndex = index;
      });

      documents.push(...chunks);

      logger.info(`Processed ${file}: ${chunks.length} chunks`);
    }
  } catch (error: any) {
    logger.error(`Error loading documents: ${error.message}`);
    throw error;
  }

  return documents;
}
