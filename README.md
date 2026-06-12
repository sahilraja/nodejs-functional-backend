# backend-functional

Express + TypeScript backend in **functional style** — breakpoint-ready.

| Setting | Value |
|---------|-------|
| HTTP port | 4020 |
| Debug (inspector) port | 9229 |

## Quick start

```bash
npm install
npm run dev        # ts-node + --inspect=9229
```

## VS Code debugging

Open this folder in VS Code, then press **F5** or use the Run & Debug panel (Ctrl+Shift+D).

| Config | What it does |
|--------|-------------|
| 🚀 Launch (ts-node, port 4020) | Starts server directly, breakpoints in `.ts` files |
| 🏗️ Launch (compiled JS, port 4020) | Builds first, then runs `dist/` with source maps |
| 🔌 Attach to running server (port 9229) | Attaches to `npm run dev` already running in terminal |

## API endpoints

```
GET /health
GET /api/hello
GET /api/hello?name=Alice
GET /api/hello/Alice
```

## Where to place breakpoints

| File | Line to break | What you see |
|------|--------------|--------------|
| `src/index.ts` | `createConfig()` call | env vars before server boots |
| `src/config/appConfig.ts` | inside function body | port/env values |
| `src/routes/helloRoutes.ts` | `const name = ...` | raw query/param |
| `src/services/helloService.ts` | `greet()` body | name before greeting |
| `src/middleware/logger.ts` | first line | every incoming request |
| `src/middleware/errorHandler.ts` | `statusCode = ...` | unhandled errors |
