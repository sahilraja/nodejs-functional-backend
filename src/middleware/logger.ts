import { Request, Response, NextFunction } from 'express';

export const requestLogger = (req: Request, _res: Response, next: NextFunction): void => {
  // 👉 Breakpoint here to inspect every incoming request
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
};
