import { Tool } from '@langchain/core/tools';
import { config } from '../config/env.js';
import { logToolCall, logToolResult } from '../utils/logger.js';

/**
 * Web Search Tool using Tavily API
 */
export class WebSearchTool extends Tool {
  name = 'web_search';

  description = `A web search tool that searches the internet for current information.
  Input should be a search query as a string.
  Use this when you need to find current information, news, or facts from the web.
  Examples: "latest news about AI", "weather in New York", "what is the capital of France"`;

  private apiKey: string;

  constructor() {
    super();
    this.apiKey = config.tavilyApiKey;
  }

  async _call(input: string): Promise<string> {
    logToolCall(this.name, { query: input });

    try {
      // Call Tavily API
      const response = await fetch('https://api.tavily.com/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          api_key: this.apiKey,
          query: input,
          search_depth: 'basic',
          include_answer: true,
          include_raw_content: false,
          max_results: 5,
        }),
      });

      if (!response.ok) {
        throw new Error(`Tavily API error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();

      // Format the results
      let result = '';

      // Include the AI-generated answer if available
      if (data.answer) {
        result += `Summary: ${data.answer}\n\n`;
      }

      // Include top search results
      if (data.results && data.results.length > 0) {
        result += 'Top Results:\n';
        data.results.slice(0, 3).forEach((item: any, index: number) => {
          result += `${index + 1}. ${item.title}\n`;
          result += `   ${item.content}\n`;
          result += `   Source: ${item.url}\n\n`;
        });
      }

      logToolResult(this.name, {
        query: input,
        resultsCount: data.results?.length || 0,
        hasAnswer: !!data.answer,
      });

      return result || 'No results found.';
    } catch (error: any) {
      const errorMsg = `Error searching the web: ${error.message}`;
      logToolResult(this.name, { query: input, error: errorMsg });
      return errorMsg;
    }
  }
}
