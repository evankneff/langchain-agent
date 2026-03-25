import winston from 'winston';

const { combine, timestamp, printf, colorize, json } = winston.format;

// Custom format for console output
const consoleFormat = printf(({ level, message, timestamp, ...metadata }) => {
  let msg = `${timestamp} [${level}]: ${message}`;

  // Add metadata if present
  if (Object.keys(metadata).length > 0) {
    msg += `\n${JSON.stringify(metadata, null, 2)}`;
  }

  return msg;
});

// Create logger
export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: combine(
    timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    json()
  ),
  transports: [
    // Console output with colors
    new winston.transports.Console({
      format: combine(
        colorize(),
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        consoleFormat
      ),
    }),
    // File output
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
    }),
    new winston.transports.File({
      filename: 'logs/combined.log',
    }),
  ],
});

// Structured logging helpers
export const logToolCall = (toolName: string, args: any) => {
  logger.info('Tool called', {
    event: 'tool_call',
    tool: toolName,
    arguments: args,
  });
};

export const logToolResult = (toolName: string, result: any) => {
  logger.info('Tool result', {
    event: 'tool_result',
    tool: toolName,
    result: result,
  });
};

export const logAgentStep = (step: string, details?: any) => {
  logger.info('Agent step', {
    event: 'agent_step',
    step: step,
    ...details,
  });
};
