/**
 * Structured logging with Winston
 * For server-side logging with file rotation and formatting
 */

import winston from 'winston';
import path from 'path';

const isDevelopment = process.env.NODE_ENV === 'development';
const isProduction = process.env.NODE_ENV === 'production';

// Custom format for console output
const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.printf(({ timestamp, level, message, ...meta }) => {
    let msg = `${timestamp} [${level}]: ${message}`;
    if (Object.keys(meta).length > 0) {
      msg += ` ${JSON.stringify(meta)}`;
    }
    return msg;
  })
);

// Custom format for file output
const fileFormat = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.json()
);

// Create transports array
const transports: winston.transport[] = [];

// Console transport (always enabled in development)
if (isDevelopment) {
  transports.push(
    new winston.transports.Console({
      format: consoleFormat,
      level: 'debug',
    })
  );
}

// File transports (production only)
if (isProduction) {
  // Error logs
  transports.push(
    new winston.transports.File({
      filename: path.join(process.cwd(), 'logs', 'error.log'),
      level: 'error',
      format: fileFormat,
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    })
  );

  // Combined logs
  transports.push(
    new winston.transports.File({
      filename: path.join(process.cwd(), 'logs', 'combined.log'),
      format: fileFormat,
      maxsize: 5242880, // 5MB
      maxFiles: 5,
    })
  );

  // Console in production (errors only)
  transports.push(
    new winston.transports.Console({
      format: consoleFormat,
      level: 'error',
    })
  );
}

// Create the logger
export const winstonLogger = winston.createLogger({
  level: isDevelopment ? 'debug' : 'info',
  format: fileFormat,
  defaultMeta: { service: 'neuroflow' },
  transports,
  exceptionHandlers: isProduction
    ? [
        new winston.transports.File({
          filename: path.join(process.cwd(), 'logs', 'exceptions.log'),
        }),
      ]
    : [],
  rejectionHandlers: isProduction
    ? [
        new winston.transports.File({
          filename: path.join(process.cwd(), 'logs', 'rejections.log'),
        }),
      ]
    : [],
});

// Helper functions for structured logging
export const structuredLogger = {
  info: (message: string, meta?: Record<string, unknown>) => {
    winstonLogger.info(message, meta);
  },
  
  error: (message: string, error?: Error | unknown, meta?: Record<string, unknown>) => {
    const errorMeta = error instanceof Error
      ? { error: error.message, stack: error.stack, ...meta }
      : { error, ...meta };
    winstonLogger.error(message, errorMeta);
  },
  
  warn: (message: string, meta?: Record<string, unknown>) => {
    winstonLogger.warn(message, meta);
  },
  
  debug: (message: string, meta?: Record<string, unknown>) => {
    winstonLogger.debug(message, meta);
  },
  
  // Game-specific logging
  gameEvent: (gameName: string, event: string, meta?: Record<string, unknown>) => {
    winstonLogger.info(`[GAME:${gameName}] ${event}`, meta);
  },
  
  // API logging
  apiRequest: (method: string, path: string, meta?: Record<string, unknown>) => {
    winstonLogger.info(`[API] ${method} ${path}`, meta);
  },
  
  apiError: (method: string, path: string, error: Error | unknown, meta?: Record<string, unknown>) => {
    const errorMeta = error instanceof Error
      ? { error: error.message, stack: error.stack, ...meta }
      : { error, ...meta };
    winstonLogger.error(`[API] ${method} ${path} failed`, errorMeta);
  },
  
  // Database logging
  dbQuery: (operation: string, collection: string, meta?: Record<string, unknown>) => {
    winstonLogger.debug(`[DB] ${operation} on ${collection}`, meta);
  },
  
  dbError: (operation: string, collection: string, error: Error | unknown, meta?: Record<string, unknown>) => {
    const errorMeta = error instanceof Error
      ? { error: error.message, stack: error.stack, ...meta }
      : { error, ...meta };
    winstonLogger.error(`[DB] ${operation} on ${collection} failed`, errorMeta);
  },
};

// Export for backward compatibility
export default winstonLogger;
