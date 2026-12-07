import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { once } from 'node:events';
import { createApp } from './index.ts';
import { DemoStore } from './demo-store.ts';

let temporaryDirectory: string;
let databasePath: string;
let demoStore: DemoStore;
let server: import('node:http').Server;
let baseUrl: string;

before(async () => {
  temporaryDirectory = mkdtempSync(join(tmpdir(), 'datacoffee-api-'));
  databasePath = join(temporaryDirectory, 'demo-requests.sqlite');
  demoStore = new DemoStore(databasePath);
  const app = createApp({ demoStore, staticDirectory: null });
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
  demoStore.close();
  rmSync(temporaryDirectory, { recursive: true, force: true });
});

test('health endpoint confirms SQLite is connected', async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: 'ok',
    service: 'data-coffee-api',
    databaseConnected: true,
  });
});

test('valid demo requests are stored and return their database ID', async () => {
  const response = await fetch(`${baseUrl}/api/demo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: '  Morgan Lee  ',
      email: 'morgan@example.com',
      company: 'Northstar Labs',
      message: 'We are evaluating a shared AI workspace.',
    }),
  });
  const payload = await response.json() as { id: number; message: string };
  const stored = demoStore.getRequestById(payload.id);

  assert.equal(response.status, 201);
  assert.equal(payload.id, 1);
  assert.ok(stored);
  assert.equal(stored.name, 'Morgan Lee');
  assert.equal(stored.email, 'morgan@example.com');
  assert.equal(stored.company, 'Northstar Labs');
  assert.equal(stored.message, 'We are evaluating a shared AI workspace.');
  assert.ok(stored.createdAt);
});

test('invalid submissions are rejected without writing to SQLite', async () => {
  const response = await fetch(`${baseUrl}/api/demo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Morgan', email: 'not-an-email', company: '' }),
  });
  const payload = await response.json() as { error: string };
  const count = demoStore.countRequests();

  assert.equal(response.status, 400);
  assert.match(payload.error, /valid email/);
  assert.equal(count, 1);
});

test('account registration, session lookup, wrong password, and logout work', async () => {
  const registerResponse = await fetch(`${baseUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Morgan Lee',
      email: 'morgan.account@example.com',
      company: 'Northstar Labs',
      password: 'secure-pass-123',
    }),
  });
  const registerPayload = await registerResponse.json() as { account: { name: string; email: string }; message: string };
  const cookie = registerResponse.headers.get('set-cookie')?.split(';')[0];

  assert.equal(registerResponse.status, 201);
  assert.equal(registerPayload.account.name, 'Morgan Lee');
  assert.ok(cookie);

  const meResponse = await fetch(`${baseUrl}/api/auth/me`, {
    headers: { Cookie: cookie ?? '' },
  });
  const mePayload = await meResponse.json() as { account: { email: string } };
  assert.equal(meResponse.status, 200);
  assert.equal(mePayload.account.email, 'morgan.account@example.com');

  const wrongPasswordResponse = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'morgan.account@example.com', password: 'incorrect-password' }),
  });
  assert.equal(wrongPasswordResponse.status, 401);

  const loginResponse = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'morgan.account@example.com', password: 'secure-pass-123' }),
  });
  assert.equal(loginResponse.status, 200);

  const duplicateResponse = await fetch(`${baseUrl}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Morgan Lee',
      email: 'morgan.account@example.com',
      company: 'Northstar Labs',
      password: 'secure-pass-123',
    }),
  });
  assert.equal(duplicateResponse.status, 409);

  const logoutResponse = await fetch(`${baseUrl}/api/auth/logout`, {
    method: 'POST',
    headers: { Cookie: cookie ?? '' },
  });
  assert.equal(logoutResponse.status, 204);

  const loggedOutResponse = await fetch(`${baseUrl}/api/auth/me`, {
    headers: { Cookie: cookie ?? '' },
  });
  assert.equal(loggedOutResponse.status, 401);
});

test('stored requests survive closing and reopening the database', () => {
  // This test is intentionally isolated from the HTTP server after all account
  // tests have completed.
  const isolatedStore = new DemoStore(databasePath);
  const stored = isolatedStore.getRequestById(1);

  assert.equal(stored?.id, 1);
  assert.equal(isolatedStore.countRequests(), 1);
  assert.equal(isolatedStore.checkHealth(), true);
  isolatedStore.close();
});
