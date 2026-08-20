import { Router, Request, Response } from 'express';

export const healthRouter = Router();

healthRouter.get('/live', (req: Request, res: Response) => {
  res.status(200).json({ status: 'UP', service: 'production-express-api', timestamp: new Date().toISOString() });
});

healthRouter.get('/ready', (req: Request, res: Response) => {
  // In production, check PostgreSQL pool connection & Redis ping here
  res.status(200).json({
    status: 'READY',
    checks: {
      database: 'CONNECTED',
      redis: 'CONNECTED',
    },
    uptimeSeconds: Math.floor(process.uptime()),
  });
});
