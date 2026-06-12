import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  // 👉 Breakpoint here to inspect unhandled errors
  const statusCode = (err as any).status ?? 500;
  res.status(statusCode).json({ error: err.message });
};
