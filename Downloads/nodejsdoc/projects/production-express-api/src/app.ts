import express, { Application } from 'express';
import { createFastUserRouter } from './routes/user.routes.js';
import { healthRouter } from './routes/health.routes.js';
import { errorHandler } from './middlewares/error.middleware.js';
import { ApiError } from './utils/errors.js';

export function createApp(): Application {
  const app = express();

  // 1. Production Request Parsing Guards
  app.use(express.json({ limit: '10kb' }));
  app.use(express.urlencoded({ extended: true, limit: '10kb' }));

  // 2. Request Logging Middleware
  app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
      const duration = Date.now() - start;
      console.log(`[HTTP ${res.statusCode}] ${req.method} ${req.originalUrl} - ${duration}ms`);
    });
    next();
  });

  // 3. API Routers
  app.use('/health', healthRouter);
  app.use('/api/v1/users', createFastUserRouter());

  // 4. Fallback 404 Route Handler
  app.use('*', (req, res, next) => {
    next(ApiError.notFound(`Cannot ${req.method} ${req.originalUrl}`));
  });

  // 5. Centralized Error Middleware (Must be last!)
  app.use(errorHandler);

  return app;
}
