import type { DatabaseSync } from 'node:sqlite';
import type { LeadStatus } from './schema';
import type { Tier } from './scoring';

export interface NewLead {
  protocol: string;
  name: string;
  phone: string;
  email?: string;
  service: string;
  property: string;
  units: number;
  urgency: string;
  district?: string;
  message?: string;
  btu?: number;
  score: number;
  tier: Tier;
  estValue: number | null;
  source?: string;
  utm?: Record<string, string>;
  suspect: boolean;
}

export interface Lead extends Omit<NewLead, 'utm' | 'suspect'> {
  id: number;
  createdAt: string;
  updatedAt: string;
  status: LeadStatus;
  utm: Record<string, string> | null;
  suspect: boolean;
  notifiedAt: string | null;
}

export interface LeadFilter {
  status?: LeadStatus;
  tier?: Tier;
  q?: string;
  limit?: number;
  offset?: number;
}

export interface LeadStats {
  total: number;
  last7d: number;
  hot: number;
  won: number;
  pipelineValue: number;
  byService: { service: string; n: number }[];
}

/** Contrato de persistência — troque a implementação sem tocar no resto do backend. */
export interface LeadRepository {
  insert(lead: NewLead, idempotencyKey?: string): Lead;
  findByIdempotencyKey(key: string): Lead | null;
  findRecentByPhone(phone: string, withinMinutes: number): Lead | null;
  get(id: number): Lead | null;
  list(filter?: LeadFilter): { items: Lead[]; total: number };
  updateStatus(id: number, status: LeadStatus, note?: string): Lead | null;
  markNotified(id: number, log: unknown): void;
  stats(): LeadStats;
}

type Row = Record<string, unknown>;

const toLead = (r: Row): Lead => ({
  id: Number(r.id),
  protocol: String(r.protocol),
  createdAt: String(r.created_at),
  updatedAt: String(r.updated_at),
  status: r.status as LeadStatus,
  name: String(r.name),
  phone: String(r.phone),
  email: (r.email as string) ?? undefined,
  service: String(r.service),
  property: String(r.property),
  units: Number(r.units),
  urgency: String(r.urgency),
  district: (r.district as string) ?? undefined,
  message: (r.message as string) ?? undefined,
  btu: r.btu == null ? undefined : Number(r.btu),
  score: Number(r.score),
  tier: r.tier as Tier,
  estValue: r.est_value == null ? null : Number(r.est_value),
  source: (r.source as string) ?? undefined,
  utm: r.utm ? (JSON.parse(String(r.utm)) as Record<string, string>) : null,
  suspect: Boolean(r.suspect),
  notifiedAt: (r.notified_at as string) ?? null,
});

export class SqliteLeadRepository implements LeadRepository {
  constructor(private readonly db: DatabaseSync) {}

  insert(lead: NewLead, idempotencyKey?: string): Lead {
    this.db.exec('BEGIN IMMEDIATE');
    try {
      const res = this.db
        .prepare(
          `INSERT INTO leads (protocol, name, phone, email, service, property, units, urgency, district, message, btu,
                              score, tier, est_value, source, utm, suspect)
           VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
        )
        .run(
          lead.protocol,
          lead.name,
          lead.phone,
          lead.email ?? null,
          lead.service,
          lead.property,
          lead.units,
          lead.urgency,
          lead.district ?? null,
          lead.message ?? null,
          lead.btu ?? null,
          lead.score,
          lead.tier,
          lead.estValue,
          lead.source ?? null,
          lead.utm ? JSON.stringify(lead.utm) : null,
          lead.suspect ? 1 : 0,
        );
      const id = Number(res.lastInsertRowid);
      if (idempotencyKey) {
        this.db.prepare('INSERT INTO idempotency_keys (key, lead_id) VALUES (?, ?)').run(idempotencyKey, id);
      }
      this.db.prepare(`INSERT INTO lead_events (lead_id, kind, data) VALUES (?, 'criado', ?)`).run(id, JSON.stringify({ tier: lead.tier }));
      this.db.exec('COMMIT');
      return this.get(id)!;
    } catch (err) {
      this.db.exec('ROLLBACK');
      throw err;
    }
  }

  findByIdempotencyKey(key: string): Lead | null {
    const r = this.db
      .prepare('SELECT l.* FROM idempotency_keys k JOIN leads l ON l.id = k.lead_id WHERE k.key = ?')
      .get(key) as Row | undefined;
    return r ? toLead(r) : null;
  }

  findRecentByPhone(phone: string, withinMinutes: number): Lead | null {
    const since = new Date(Date.now() - withinMinutes * 60_000).toISOString();
    const r = this.db
      .prepare('SELECT * FROM leads WHERE phone = ? AND created_at >= ? ORDER BY created_at DESC LIMIT 1')
      .get(phone, since) as Row | undefined;
    return r ? toLead(r) : null;
  }

  get(id: number): Lead | null {
    const r = this.db.prepare('SELECT * FROM leads WHERE id = ?').get(id) as Row | undefined;
    return r ? toLead(r) : null;
  }

  list(filter: LeadFilter = {}): { items: Lead[]; total: number } {
    const where: string[] = [];
    const args: (string | number)[] = [];
    if (filter.status) {
      where.push('status = ?');
      args.push(filter.status);
    }
    if (filter.tier) {
      where.push('tier = ?');
      args.push(filter.tier);
    }
    if (filter.q) {
      where.push('(name LIKE ? OR phone LIKE ? OR protocol LIKE ? OR district LIKE ?)');
      const like = `%${filter.q.replace(/[%_]/g, '')}%`;
      args.push(like, like, like, like);
    }
    const w = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const limit = Math.min(500, filter.limit ?? 50);
    const offset = Math.max(0, filter.offset ?? 0);
    const total = (this.db.prepare(`SELECT COUNT(*) AS n FROM leads ${w}`).get(...args) as { n: number }).n;
    const items = (
      this.db.prepare(`SELECT * FROM leads ${w} ORDER BY created_at DESC LIMIT ? OFFSET ?`).all(...args, limit, offset) as Row[]
    ).map(toLead);
    return { items, total: Number(total) };
  }

  updateStatus(id: number, status: LeadStatus, note?: string): Lead | null {
    const before = this.get(id);
    if (!before) return null;
    this.db.exec('BEGIN');
    try {
      this.db
        .prepare(`UPDATE leads SET status = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?`)
        .run(status, id);
      this.db
        .prepare(`INSERT INTO lead_events (lead_id, kind, data) VALUES (?, 'status', ?)`)
        .run(id, JSON.stringify({ from: before.status, to: status, note: note ?? null }));
      this.db.exec('COMMIT');
    } catch (err) {
      this.db.exec('ROLLBACK');
      throw err;
    }
    return this.get(id);
  }

  markNotified(id: number, logData: unknown): void {
    this.db
      .prepare(`UPDATE leads SET notified_at = strftime('%Y-%m-%dT%H:%M:%fZ','now'), notify_log = ? WHERE id = ?`)
      .run(JSON.stringify(logData), id);
  }

  stats(): LeadStats {
    const since = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const one = (sql: string, ...a: (string | number)[]) => Number((this.db.prepare(sql).get(...a) as { n: number }).n ?? 0);
    return {
      total: one('SELECT COUNT(*) AS n FROM leads WHERE suspect = 0'),
      last7d: one('SELECT COUNT(*) AS n FROM leads WHERE suspect = 0 AND created_at >= ?', since),
      hot: one(`SELECT COUNT(*) AS n FROM leads WHERE suspect = 0 AND tier = 'quente' AND status IN ('novo','em_contato')`),
      won: one(`SELECT COUNT(*) AS n FROM leads WHERE status = 'ganho'`),
      pipelineValue: one(
        `SELECT COALESCE(SUM(est_value),0) AS n FROM leads WHERE suspect = 0 AND status IN ('novo','em_contato','orcamento_enviado')`,
      ),
      byService: (
        this.db
          .prepare('SELECT service, COUNT(*) AS n FROM leads WHERE suspect = 0 GROUP BY service ORDER BY n DESC')
          .all() as { service: string; n: number }[]
      ).map((r) => ({ service: r.service, n: Number(r.n) })),
    };
  }
}
