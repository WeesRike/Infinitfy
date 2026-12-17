/**
 * SQLite nativo do Node (node:sqlite) — zero dependências nativas para compilar,
 * WAL ligado, migrações versionadas e idempotentes.
 * Em hospedagens serverless (disco efêmero), troque o repositório por um
 * adaptador Postgres/Supabase implementando a mesma interface LeadRepository.
 */
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const migrations: string[] = [
  /* 001 — leads */ `
  CREATE TABLE IF NOT EXISTS leads (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    protocol      TEXT    NOT NULL UNIQUE,
    created_at    TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    updated_at    TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    status        TEXT    NOT NULL DEFAULT 'novo',
    name          TEXT    NOT NULL,
    phone         TEXT    NOT NULL,
    email         TEXT,
    service       TEXT    NOT NULL,
    property      TEXT    NOT NULL,
    units         INTEGER NOT NULL DEFAULT 1,
    urgency       TEXT    NOT NULL,
    district      TEXT,
    message       TEXT,
    btu           INTEGER,
    score         INTEGER NOT NULL,
    tier          TEXT    NOT NULL,
    est_value     INTEGER,
    source        TEXT,
    utm           TEXT,
    suspect       INTEGER NOT NULL DEFAULT 0,
    notified_at   TEXT,
    notify_log    TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_leads_created ON leads(created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_leads_phone   ON leads(phone, created_at DESC);
  CREATE INDEX IF NOT EXISTS idx_leads_status  ON leads(status);
  `,
  /* 002 — idempotência */ `
  CREATE TABLE IF NOT EXISTS idempotency_keys (
    key        TEXT PRIMARY KEY,
    lead_id    INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
  );
  `,
  /* 003 — trilha de auditoria de mudanças de status (mini-CRM) */ `
  CREATE TABLE IF NOT EXISTS lead_events (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    lead_id    INTEGER NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
    at         TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
    kind       TEXT NOT NULL,
    data       TEXT
  );
  CREATE INDEX IF NOT EXISTS idx_events_lead ON lead_events(lead_id);
  `,
];

export function openDatabase(path: string): DatabaseSync {
  if (path !== ':memory:') mkdirSync(dirname(path), { recursive: true });
  const db = new DatabaseSync(path);
  db.exec(`PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000; PRAGMA synchronous = NORMAL;`);
  migrate(db);
  return db;
}

function migrate(db: DatabaseSync) {
  db.exec(`CREATE TABLE IF NOT EXISTS _migrations (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL)`);
  const row = db.prepare('SELECT COALESCE(MAX(version), 0) AS v FROM _migrations').get() as { v: number };
  for (let i = row.v; i < migrations.length; i++) {
    db.exec('BEGIN');
    try {
      db.exec(migrations[i]!);
      db.prepare('INSERT INTO _migrations (version, applied_at) VALUES (?, ?)').run(i + 1, new Date().toISOString());
      db.exec('COMMIT');
    } catch (err) {
      db.exec('ROLLBACK');
      throw err;
    }
  }
}
