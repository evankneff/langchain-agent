import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

// Load environment variables
dotenv.config();

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export const config = {
  // API Keys
  openaiApiKey: process.env.OPENAI_API_KEY || '',
  tavilyApiKey: process.env.TAVILY_API_KEY || '',

  // Qdrant Configuration
  qdrantUrl: process.env.QDRANT_URL || 'http://localhost:6333',
  qdrantCollectionName: process.env.QDRANT_COLLECTION_NAME || 'documents',

  // Model Configuration
  openaiModel: process.env.OPENAI_MODEL || 'gpt-4-turbo-preview',
  openaiTemperature: parseFloat(process.env.OPENAI_TEMPERATURE || '0.7'),

  // Server Configuration
  port: parseInt(process.env.PORT || '3000', 10),

  // Paths
  documentsPath: join(__dirname, '../../documents'),
  publicPath: join(__dirname, '../../public'),
};

// Validate required environment variables
export function validateConfig() {
  const errors: string[] = [];

  if (!config.openaiApiKey) {
    errors.push('OPENAI_API_KEY is required');
  }

  if (!config.tavilyApiKey) {
    errors.push('TAVILY_API_KEY is required');
  }

  if (errors.length > 0) {
    throw new Error(`Configuration errors:\n${errors.join('\n')}`);
  }
}
