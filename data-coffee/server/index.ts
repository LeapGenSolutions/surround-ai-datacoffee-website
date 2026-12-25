import express from 'express';
import type { Request, Response } from 'express';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DemoStore } from './demo-store.ts';
import { INVALID_REQUEST, parseDemoRequest } from '../api/src/demo-request.js';

const projectRoot = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const browserOutput = resolve(projectRoot, 'dist/data-coffee/browser');
const defaultDatabasePath = resolve(projectRoot, 'server/data/datacoffee.sqlite');

interface AppOptions {
  demoStore: DemoStore;
  staticDirectory?: string | null;
}

export function createApp({ demoStore, staticDirectory = browserOutput }: AppOptions) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_request: Request, response: Response) => {
    const databaseConnected = demoStore.checkHealth();
    response.status(databaseConnected ? 200 : 503).json({
      status: databaseConnected ? 'ok' : 'degraded',
      service: 'data-coffee-api',
      databaseConnected,
    });
  });

  app.post('/api/demo', (request: Request, response: Response) => {
    const demoRequest = parseDemoRequest(request.body);
    if (!demoRequest) {
      response.status(400).json({ error: INVALID_REQUEST });
      return;
    }

    try {
      const savedRequest = demoStore.createRequest(demoRequest);
      response.status(201).json({
        id: savedRequest.id,
        message: `Thanks, ${savedRequest.name}. Your demo request has been saved.`,
      });
    } catch (error) {
      console.error('Unable to save demo request:', error);
      response.status(500).json({ error: 'We could not save your request. Please try again.' });
    }
  });

  if (staticDirectory) {
    app.use(express.static(staticDirectory));
    const appRoutes = new Set([
      '/',
      '/platform',
      '/models',
      '/developers',
      '/enterprise',
      '/how-it-works-detail',
      '/faq',
      '/demo',
      '/signin',
      '/signup',
    ]);
    app.get('/why', (_request: Request, response: Response) => response.redirect(301, '/'));
    app.get(/^(?!\/api\/).*/, (request: Request, response: Response) => {
      const path = request.path.replace(/\/+$/, '') || '/';
      response.status(appRoutes.has(path) ? 200 : 404).sendFile(resolve(staticDirectory, 'index.html'));
    });
  }

  return app;
}

const isMainModule = process.argv[1]
  && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;

if (isMainModule) {
  const port = Number(process.env.PORT ?? 3100);
  const databasePath = resolve(process.env.DATABASE_PATH ?? defaultDatabasePath);
  const demoStore = new DemoStore(databasePath);
  const app = createApp({ demoStore });
  const server = app.listen(port, () => {
    console.log(`DataCoffee server listening on http://localhost:${port}`);
    console.log(`Demo requests are stored in ${databasePath}`);
  });

  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, () => {
      server.close(() => {
        demoStore.close();
        process.exit(0);
      });
    });
  }
}
