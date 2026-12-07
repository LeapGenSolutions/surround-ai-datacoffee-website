import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { randomBytes, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto';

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

export interface AuthAccount {
  id: number;
  name: string;
  email: string;
  company: string;
}

export class DemoStore {
  private readonly database: DatabaseSync;
  private readonly insertRequest;
  private readonly getRequest;
  private readonly insertAccount;
  private readonly getAccountByEmail;
  private readonly insertSession;
  private readonly getSession;
  private readonly deleteSession;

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

      CREATE TABLE IF NOT EXISTS accounts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        company TEXT NOT NULL,
        password_salt TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
      );

      CREATE TABLE IF NOT EXISTS account_sessions (
        id TEXT PRIMARY KEY,
        account_id INTEGER NOT NULL,
        expires_at TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
        FOREIGN KEY(account_id) REFERENCES accounts(id) ON DELETE CASCADE
      );
      CREATE INDEX IF NOT EXISTS account_sessions_account_idx ON account_sessions(account_id);
    `);

    this.insertRequest = this.database.prepare(`INSERT INTO demo_requests (name, email, company, message) VALUES (?, ?, ?, ?)`);
    this.getRequest = this.database.prepare(`SELECT id, name, email, company, message, created_at AS createdAt FROM demo_requests WHERE id = ?`);
    this.insertAccount = this.database.prepare(`INSERT INTO accounts (name, email, company, password_salt, password_hash) VALUES (?, ?, ?, ?, ?)`);
    this.getAccountByEmail = this.database.prepare(`SELECT id, name, email, company, password_salt AS passwordSalt, password_hash AS passwordHash FROM accounts WHERE email = ?`);
    this.insertSession = this.database.prepare(`INSERT INTO account_sessions (id, account_id, expires_at) VALUES (?, ?, ?)`);
    this.getSession = this.database.prepare(`SELECT s.id, s.expires_at AS expiresAt, a.id AS accountId, a.name, a.email, a.company FROM account_sessions s JOIN accounts a ON a.id = s.account_id WHERE s.id = ?`);
    this.deleteSession = this.database.prepare(`DELETE FROM account_sessions WHERE id = ?`);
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

  private hashPassword(password: string, salt: Buffer): Buffer {
    return scryptSync(password, salt, 64);
  }

  createAccount(name: string, email: string, company: string, password: string): AuthAccount {
    const normalizedEmail = email.trim().toLowerCase();
    const salt = randomBytes(16);
    const hash = this.hashPassword(password, salt);

    try {
      const result = this.insertAccount.run(name, normalizedEmail, company, salt.toString('hex'), hash.toString('hex'));
      return { id: Number(result.lastInsertRowid), name, email: normalizedEmail, company };
    } catch (error) {
      if (String(error).includes('UNIQUE constraint')) throw new Error('An account already exists for this email.');
      throw error;
    }
  }

  verifyAccount(email: string, password: string): AuthAccount | null {
    const account = this.getAccountByEmail.get(email.trim().toLowerCase()) as
      | (Pick<AuthAccount, 'id' | 'name' | 'email' | 'company'> & {
          passwordHash: string;
          passwordSalt: string;
        })
      | undefined;

    if (!account) return null;

    const hash = this.hashPassword(password, Buffer.from(account.passwordSalt, 'hex'));

    const storedHash = Buffer.from(account.passwordHash, 'hex');
    if (storedHash.length !== hash.length) return null;

    const isPasswordValid = timingSafeEqual(storedHash, hash);

    if (!isPasswordValid) return null;

    return {
      id: account.id,
      name: account.name,
      email: account.email,
      company: account.company,
    };
  }

  createSession(accountId: number): { id: string; expiresAt: string } {
    const id = randomUUID();
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    this.insertSession.run(id, accountId, expiresAt);
    return { id, expiresAt };
  }

  getSessionAccount(sessionId: string): AuthAccount | null {
    if (!sessionId) return null;
    const session = this.getSession.get(sessionId) as
      | { id: string; expiresAt: string; accountId: number; name: string; email: string; company: string }
      | undefined;

    if (!session) return null;
    if (new Date(session.expiresAt).getTime() <= Date.now()) {
      this.deleteSession.run(sessionId);
      return null;
    }

    return {
      id: session.accountId,
      name: session.name,
      email: session.email,
      company: session.company,
    };
  }

  deleteSessionById(sessionId: string): void {
    if (sessionId) this.deleteSession.run(sessionId);
  }

  checkHealth(): boolean {
    return this.database.prepare('SELECT 1 AS healthy').get().healthy === 1;
  }

  close(): void {
    this.database.close();
  }
}
