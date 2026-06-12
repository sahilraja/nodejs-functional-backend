import { Router } from 'express';
import { buildHelloResponse } from '../services/helloService';

export const createHelloRouter = (): Router => {
  const router = Router();

  // GET /api/hello  or  /api/hello?name=Alice
  router.get('/hello', (req, res) => {
    // 👉 Breakpoint here to inspect query params
    const name = (req.query.name as string | undefined) ?? null;
    res.json(buildHelloResponse(name));
  });

  // GET /api/hello/Alice
  router.get('/hello/:name', (req, res) => {
    // 👉 Breakpoint here to inspect route params
    const name = req.params.name ?? null;
    res.json(buildHelloResponse(name));
  });

  return router;
};
