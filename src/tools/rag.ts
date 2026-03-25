import { Tool } from '@langchain/core/tools';
import { VectorStore } from '@langchain/core/vectorstores';
import { logToolCall, logToolResult } from '../utils/logger.js';

/**
 * RAG Tool for document retrieval with source attribution
 */
export class RAGTool extends Tool {
  name = 'document_search';

  description = `Search through ingested documents to find relevant information.
  Input should be a question or search query about the documents.
  This tool will return relevant information from the document collection with source attribution.
  Use this when you need to answer questions based on the ingested documents.`;

  private vectorStore: VectorStore;

  constructor(vectorStore: VectorStore) {
    super();
    this.vectorStore = vectorStore;
  }

  async _call(input: string): Promise<string> {
    logToolCall(this.name, { query: input });

    try {
      // Perform similarity search
      const results = await this.vectorStore.similaritySearchWithScore(input, 3);

      if (results.length === 0) {
        const msg = 'No relevant documents found.';
        logToolResult(this.name, { query: input, resultsCount: 0 });
        return msg;
      }

      // Format results with source attribution
      let response = 'Found relevant information:\n\n';

      results.forEach(([doc, score], index) => {
        const source = doc.metadata.source || 'Unknown';
        const chunkIndex = doc.metadata.chunkIndex !== undefined
          ? ` (chunk ${doc.metadata.chunkIndex})`
          : '';

        response += `[${index + 1}] Source: ${source}${chunkIndex} (relevance: ${(score * 100).toFixed(1)}%)\n`;
        response += `${doc.pageContent}\n\n`;
      });

      logToolResult(this.name, {
        query: input,
        resultsCount: results.length,
        sources: results.map(([doc]) => doc.metadata.source),
      });

      return response;
    } catch (error: any) {
      const errorMsg = `Error searching documents: ${error.message}`;
      logToolResult(this.name, { query: input, error: errorMsg });
      return errorMsg;
    }
  }
}
