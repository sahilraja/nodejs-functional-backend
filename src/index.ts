import express, { Application } from 'express';
import cors from 'cors';
import { createHelloRouter } from './routes/helloRoutes';
import { requestLogger } from './middleware/logger';
import { errorHandler } from './middleware/errorHandler';
import { AppConfig, createConfig } from './config/appConfig';

// ─── Pure function: build the Express app ───────────────────────────────────
const buildApp = (config: AppConfig): Application => {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(requestLogger);

  // Routes
  app.use('/api', createHelloRouter());

  // Health check
  app.get('/health', (_req, res) => {
    // 👉 Breakpoint-friendly: inspect health response shape here
    const healthStatus = { status: 'ok', port: config.port, mode: 'functional' };
    res.json(healthStatus);
  });

  // Error handler (must be last)
  app.use(errorHandler);

  return app;
};

// ─── Bootstrap ──────────────────────────────────────────────────────────────
const startServer = (): void => {
  const config = createConfig();

  // 👉 Breakpoint here to inspect config before server starts
  const app = buildApp(config);

  app.listen(config.port, () => {
    console.log(`\n🚀  [Functional] Server running on http://localhost:${config.port}`);
    console.log(`📋  Health:       http://localhost:${config.port}/health`);
    console.log(`👋  Hello:        http://localhost:${config.port}/api/hello`);
    console.log(`\n🐛  Debugger listening — attach VS Code or Chrome DevTools\n`);
  });
};

startServer();
