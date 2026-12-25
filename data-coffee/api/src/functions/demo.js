import { randomUUID } from 'node:crypto';
import { app } from '@azure/functions';
import { TableClient } from '@azure/data-tables';
import { INVALID_REQUEST, parseDemoRequest } from '../demo-request.js';

const NOT_SAVED = 'We could not save your request. Please try again.';
let table;

/** Demo requests go to the "demorequests" table of the storage account in DEMO_STORAGE_CONNECTION_STRING. */
async function getTable() {
  if (!table) {
    const connection = process.env.DEMO_STORAGE_CONNECTION_STRING;
    if (!connection) throw new Error('DEMO_STORAGE_CONNECTION_STRING is not set.');
    const client = TableClient.fromConnectionString(connection, 'demorequests', {
      allowInsecureConnection: connection.includes('http://127.0.0.1'),
    });
    await client.createTable();
    table = client;
  }
  return table;
}

app.http('demo', {
  route: 'demo',
  methods: ['POST'],
  authLevel: 'anonymous',
  handler: async (httpRequest, context) => {
    const request = parseDemoRequest(await httpRequest.json().catch(() => null));
    if (!request) return { status: 400, jsonBody: { error: INVALID_REQUEST } };
    try {
      const id = randomUUID();
      const createdAt = new Date().toISOString();
      const client = await getTable();
      await client.createEntity({ partitionKey: createdAt.slice(0, 7), rowKey: id, createdAt, ...request });
      return { status: 201, jsonBody: { id, message: `Thanks, ${request.name}. Your demo request has been saved.` } };
    } catch (error) {
      context.error('Unable to save demo request:', error);
      return { status: 503, jsonBody: { error: NOT_SAVED } };
    }
  },
});
