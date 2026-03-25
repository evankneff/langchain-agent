import { ChatOpenAI } from '@langchain/openai';
import { AgentExecutor, createReactAgent } from 'langchain/agents';
import { pull } from 'langchain/hub';
import { BufferMemory } from 'langchain/memory';
import { Tool } from '@langchain/core/tools';
import { config } from '../config/env.js';
import { logger, logAgentStep } from '../utils/logger.js';
import type { PromptTemplate } from '@langchain/core/prompts';

/**
 * Multi-tool chat agent using ReAct pattern
 */
export class ChatAgent {
  private executor: AgentExecutor | null = null;
  private memory: BufferMemory;
  private llm: ChatOpenAI;

  constructor() {
    // Initialize LLM
    this.llm = new ChatOpenAI({
      openAIApiKey: config.openaiApiKey,
      modelName: config.openaiModel,
      temperature: config.openaiTemperature,
    });

    // Initialize conversation memory
    this.memory = new BufferMemory({
      memoryKey: 'chat_history',
      inputKey: 'input',
      outputKey: 'output',
      returnMessages: true,
    });
  }

  /**
   * Initialize the agent with tools
   */
  async initialize(tools: Tool[]): Promise<void> {
    logger.info('Initializing chat agent with ReAct pattern...');
    logAgentStep('initialization', { toolCount: tools.length, tools: tools.map(t => t.name) });

    try {
      // Pull the ReAct prompt from LangChain Hub
      const prompt = await pull<PromptTemplate>('hwchase17/react');

      // Create the ReAct agent
      const agent = await createReactAgent({
        llm: this.llm,
        tools,
        prompt,
      });

      // Create agent executor
      this.executor = new AgentExecutor({
        agent,
        tools,
        memory: this.memory,
        verbose: true,
        maxIterations: 10,
        handleParsingErrors: true,
      });

      logger.info('Chat agent initialized successfully');
      logAgentStep('initialization_complete', { status: 'success' });
    } catch (error: any) {
      logger.error('Failed to initialize chat agent', { error: error.message });
      throw error;
    }
  }

  /**
   * Process a user message
   */
  async chat(message: string): Promise<string> {
    if (!this.executor) {
      throw new Error('Agent not initialized. Call initialize() first.');
    }

    logAgentStep('chat_start', { message });

    try {
      const response = await this.executor.invoke({
        input: message,
      });

      const output = response.output || 'No response generated.';

      logAgentStep('chat_complete', {
        input: message,
        outputLength: output.length,
      });

      return output;
    } catch (error: any) {
      logger.error('Error during chat', { error: error.message });
      logAgentStep('chat_error', { message, error: error.message });
      throw error;
    }
  }

  /**
   * Clear conversation memory
   */
  clearMemory(): void {
    this.memory.clear();
    logger.info('Conversation memory cleared');
  }

  /**
   * Get conversation history
   */
  async getHistory(): Promise<any> {
    return await this.memory.loadMemoryVariables({});
  }
}
