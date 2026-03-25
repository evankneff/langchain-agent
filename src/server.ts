import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { config, validateConfig } from './config/env.js';
import { logger } from './utils/logger.js';
import { ChatAgent } from './agent/chat-agent.js';
import { CalculatorTool } from './tools/calculator.js';
import { WebSearchTool } from './tools/web-search.js';
import { RAGTool } from './tools/rag.js';
import { initializeVectorStore } from './utils/vector-store.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(join(__dirname, '../public')));

// Global agent instance
let chatAgent: ChatAgent;

// Initialize the application
async function initializeApp() {
  try {
    // Validate configuration
    validateConfig();
    logger.info('Configuration validated');

    // Initialize vector store
    const vectorStore = await initializeVectorStore();

    // Create tools
    const tools = [
      new CalculatorTool(),
      new WebSearchTool(),
      new RAGTool(vectorStore),
    ];

    // Initialize agent
    chatAgent = new ChatAgent();
    await chatAgent.initialize(tools);

    logger.info('Application initialized successfully');
  } catch (error: any) {
    logger.error('Failed to initialize application', { error: error.message });
    process.exit(1);
  }
}

// API Routes

/**
 * POST /api/chat
 * Send a message to the agent
 */
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    logger.info('Received chat message', { message });

    const response = await chatAgent.chat(message);

    res.json({ response });
  } catch (error: any) {
    logger.error('Error processing chat message', { error: error.message });
    res.status(500).json({ error: 'Failed to process message' });
  }
});

/**
 * POST /api/clear
 * Clear conversation memory
 */
app.post('/api/clear', (req, res) => {
  try {
    chatAgent.clearMemory();
    logger.info('Conversation memory cleared');
    res.json({ message: 'Memory cleared successfully' });
  } catch (error: any) {
    logger.error('Error clearing memory', { error: error.message });
    res.status(500).json({ error: 'Failed to clear memory' });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
async function start() {
  await initializeApp();

  app.listen(config.port, () => {
    logger.info(`Server running on http://localhost:${config.port}`);
    logger.info(`Open your browser to http://localhost:${config.port} to start chatting`);
  });
}

start().catch((error) => {
  logger.error('Failed to start server', { error: error.message });
  process.exit(1);
});
