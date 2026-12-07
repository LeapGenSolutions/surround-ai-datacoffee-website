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

  const sessionCookieName = 'datacoffee_session';

  const getSessionCookie = (request: Request): string => {
    const cookieHeader = request.headers.cookie ?? '';
    const match = cookieHeader
      .split(';')
      .map((item) => item.trim())
      .find((item) => item.startsWith(`${sessionCookieName}=`));
    return match ? decodeURIComponent(match.slice(match.indexOf('=') + 1)) : '';
  };

  const setSessionCookie = (response: Response, sessionId: string, expiresAt: string) => {
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    response.setHeader('Set-Cookie', `${sessionCookieName}=${encodeURIComponent(sessionId)}; Path=/; HttpOnly; SameSite=Lax; Expires=${new Date(expiresAt).toUTCString()}${secure}`);
  };

  const clearSessionCookie = (response: Response) => {
    const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
    response.setHeader('Set-Cookie', `${sessionCookieName}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`);
  };

  app.post('/api/auth/register', (request: Request, response: Response) => {
    const body = request.body as Record<string, unknown> | undefined;
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const company = typeof body?.company === 'string' ? body.company.trim() : '';
    const password = typeof body?.password === 'string' ? body.password : '';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || name.length > 150 || !company || company.length > 200
      || !emailPattern.test(email) || email.length > 254
      || password.length < 8 || password.length > 128) {
      response.status(400).json({ error: 'Enter a name, company, valid email, and password with 8–128 characters.' });
      return;
    }

    try {
      const account = demoStore.createAccount(name, email, company, password);
      const session = demoStore.createSession(account.id);
      setSessionCookie(response, session.id, session.expiresAt);
      response.status(201).json({ account, message: 'Account created successfully.' });
    } catch (error) {
      if (error instanceof Error && error.message.includes('already exists')) {
        response.status(409).json({ error: error.message });
        return;
      }
      console.error('Unable to register account:', error);
      response.status(500).json({ error: 'We could not create your account.' });
    }
  });

  app.post('/api/auth/login', (request: Request, response: Response) => {
    const body = request.body as Record<string, unknown> | undefined;
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!email || !password) {
      response.status(400).json({ error: 'Enter your email address and password.' });
      return;
    }

    const account = demoStore.verifyAccount(email, password);
    if (!account) {
      response.status(401).json({ error: 'Invalid email or password.' });
      return;
    }

    const session = demoStore.createSession(account.id);
    setSessionCookie(response, session.id, session.expiresAt);
    response.json({ account, message: 'Signed in successfully.' });
  });

  app.get('/api/auth/me', (request: Request, response: Response) => {
    const account = demoStore.getSessionAccount(getSessionCookie(request));
    if (!account) {
      response.status(401).json({ account: null });
      return;
    }
    response.json({ account });
  });

  app.post('/api/auth/logout', (request: Request, response: Response) => {
    demoStore.deleteSessionById(getSessionCookie(request));
    clearSessionCookie(response);
    response.status(204).end();
  });

  if (staticDirectory) {
    app.use(express.static(staticDirectory));
    app.get(/^(?!\/api\/).*/, (_request: Request, response: Response) => {
      response.sendFile(resolve(staticDirectory, 'index.html'));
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
