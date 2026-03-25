import { Tool } from '@langchain/core/tools';
import { evaluate } from 'mathjs';
import { logToolCall, logToolResult } from '../utils/logger.js';

/**
 * Calculator Tool
 * Evaluates mathematical expressions using mathjs
 */
export class CalculatorTool extends Tool {
  name = 'calculator';

  description = `A calculator tool that can evaluate mathematical expressions.
  Input should be a valid mathematical expression as a string.
  Examples: "2 + 2", "sqrt(16)", "sin(pi/2)", "log(100, 10)", "(5 * 3) + 2"
  Supports arithmetic, trigonometry, logarithms, and more.`;

  async _call(input: string): Promise<string> {
    logToolCall(this.name, { expression: input });

    try {
      // Evaluate the mathematical expression
      const result = evaluate(input);

      // Convert result to string
      const resultStr = typeof result === 'number'
        ? result.toString()
        : JSON.stringify(result);

      logToolResult(this.name, { expression: input, result: resultStr });

      return `The result is: ${resultStr}`;
    } catch (error: any) {
      const errorMsg = `Error evaluating expression "${input}": ${error.message}`;
      logToolResult(this.name, { expression: input, error: errorMsg });
      return errorMsg;
    }
  }
}
