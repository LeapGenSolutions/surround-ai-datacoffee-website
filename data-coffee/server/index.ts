import express from 'express';
import type { Request, Response } from 'express';
import { resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { DemoStore, type DemoRequestInput } from './demo-store.ts';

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
    const body = request.body as Record<string, unknown> | undefined;
    const { name, email, company, message = '' } = body ?? {};
    const normalized = {
      name: typeof name === 'string' ? name.trim() : '',
      email: typeof email === 'string' ? email.trim() : '',
      company: typeof company === 'string' ? company.trim() : '',
      message: typeof message === 'string' ? message.trim() : null,
    };
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !normalized.name || normalized.name.length > 150
      || !emailPattern.test(normalized.email) || normalized.email.length > 254
      || !normalized.company || normalized.company.length > 200
      || normalized.message === null || normalized.message.length > 2000
    ) {
      response.status(400).json({
        error: 'Enter your name, a valid email address, and your company. Keep the message under 2,000 characters.',
      });
      return;
    }

    try {
      const savedRequest = demoStore.createRequest(normalized as DemoRequestInput);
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
