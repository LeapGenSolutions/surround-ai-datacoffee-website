import express from 'express';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const app = express();
const port = Number(process.env.PORT ?? 3100);
const projectRoot = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const browserOutput = resolve(projectRoot, 'dist/data-coffee/browser');

app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', service: 'data-coffee-api' });
});

app.post('/api/demo', (request, response) => {
  const { name, email, company, message = '' } = request.body ?? {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (
    typeof name !== 'string' || !name.trim()
    || typeof email !== 'string' || !emailPattern.test(email.trim())
    || typeof company !== 'string' || !company.trim()
    || typeof message !== 'string'
  ) {
    response.status(400).json({ error: 'Enter your name, a valid email address, and your company.' });
    return;
  }

  response.status(202).json({
    message: `Thanks, ${name.trim()}. Your request reached the DataCoffee demo API. It is not stored or forwarded yet.`,
  });
});

app.use(express.static(browserOutput));
app.get(/^(?!\/api\/).*/, (_request, response) => {
  response.sendFile(resolve(browserOutput, 'index.html'));
});

app.listen(port, () => {
  console.log(`DataCoffee server listening on http://localhost:${port}`);
});