import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export interface DemoRequestInput {
  name: string;
  email: string;
  company: string;
  message: string;
}

export interface SavedDemoRequest extends DemoRequestInput {
  id: number;
  createdAt: string;
}

export class DemoStore {
  private readonly database: DatabaseSync;
  private readonly insertRequest;
  private readonly getRequest;

  constructor(databasePath: string) {
    mkdirSync(dirname(databasePath), { recursive: true });
    this.database = new DatabaseSync(databasePath);
    this.database.exec(`
      PRAGMA journal_mode = WAL;
      CREATE TABLE IF NOT EXISTS demo_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        company TEXT NOT NULL,
        message TEXT NOT NULL DEFAULT '',
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      );
      CREATE INDEX IF NOT EXISTS demo_requests_created_at_idx ON demo_requests(created_at);

    `);

    this.insertRequest = this.database.prepare(`INSERT INTO demo_requests (name, email, company, message) VALUES (?, ?, ?, ?)`);
    this.getRequest = this.database.prepare(`SELECT id, name, email, company, message, created_at AS createdAt FROM demo_requests WHERE id = ?`);
  }

  createRequest(input: DemoRequestInput): SavedDemoRequest {
    const result = this.insertRequest.run(input.name, input.email, input.company, input.message);
    const savedRequest = this.getRequest.get(Number(result.lastInsertRowid)) as SavedDemoRequest | undefined;
    if (!savedRequest) throw new Error('The saved demo request could not be loaded.');
    return savedRequest;
  }

  getRequestById(id: number): SavedDemoRequest | undefined {
    return this.getRequest.get(id) as SavedDemoRequest | undefined;
  }

  countRequests(): number {
    return this.database.prepare('SELECT COUNT(*) AS count FROM demo_requests').get().count;
  }

  checkHealth(): boolean {
    return this.database.prepare('SELECT 1 AS healthy').get().healthy === 1;
  }

  close(): void {
    this.database.close();
  }
}
