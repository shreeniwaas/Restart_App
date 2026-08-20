import { Request, Response, NextFunction } from 'express';
import { ApiError } from '../utils/errors.js';

/**
 * Production 4-Arity Centralized Error Middleware
 */
export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void => {
  let statusCode = 500;
  let message = 'Internal Server Error';
  let isOperational = false;

  if (err instanceof ApiError) {
    statusCode = err.statusCode;
    message = err.message;
    isOperational = err.isOperational;
  } else if (err.name === 'SyntaxError') {
    statusCode = 400;
    message = 'Invalid JSON request payload payload';
    isOperational = true;
  }

  // Structured Log Output
  console.error(`[ERROR LOG] ${req.method} ${req.url} -> Status: ${statusCode} | Message: ${message}`, {
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    isOperational
  });

  res.status(statusCode).json({
    success: false,
    error: {
      code: statusCode,
      message,
      timestamp: new Date().toISOString(),
      path: req.originalUrl,
    },
  });
};
