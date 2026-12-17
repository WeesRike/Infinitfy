import { beforeEach, describe, expect, it, vi } from 'vitest';
import { openDatabase } from '@/server/db';
import { SqliteLeadRepository } from '@/server/leads/repository';
import { createLead } from '@/server/leads/service';
import { scoreLead } from '@/server/leads/scoring';
import { issueFormToken } from '@/server/security/form-token';
import { newProtocol } from '@/server/leads/protocol';

const SECRET = 's'.repeat(40);
const NOW = 1_765_000_000_000;

const valid = (over: Record<string, unknown> = {}) => ({
  name: 'Maria Silva',
  phone: '(11) 98765-4321',
  email: 'MARIA@EXEMPLO.COM',
  service: 'instalacao-de-ar-condicionado',
  property: 'apartamento',
  units: 2,
  urgency: 'semana',
  district: 'Pinheiros',
  consent: true,
  token: issueFormToken(SECRET, NOW - 20_000),
  ...over,
});

let repo: SqliteLeadRepository;
const deps = (notify?: () => Promise<unknown>) => ({ repo, secret: SECRET, now: () => NOW, notify });

beforeEach(() => {
  repo = new SqliteLeadRepository(openDatabase(':memory:'));
});

describe('createLead', () => {
  it('cria, normaliza, pontua e notifica', async () => {
    const notify = vi.fn().mockResolvedValue([{ channel: 'test', ok: true }]);
    const r = await createLead(valid(), deps(notify));
    expect(r.kind).toBe('created');
    if (r.kind !== 'created') return;
    expect(r.lead.phone).toBe('5511987654321');
    expect(r.lead.email).toBe('maria@exemplo.com');
    expect(r.lead.protocol).toMatch(/^ZF-\d{4}-[2-9A-Z]{4}$/);
    expect(r.lead.estValue).toBe(1180);
    expect(r.lead.suspect).toBe(false);
    await vi.waitFor(() => expect(notify).toHaveBeenCalledOnce());
    await vi.waitFor(() => expect(repo.get(r.lead.id)!.notifiedAt).not.toBeNull());
  });

  it('retorna erros por campo', async () => {
    const r = await createLead(valid({ name: 'A', phone: '123', consent: false, service: 'xpto' }), deps());
    expect(r.kind).toBe('invalid');
    if (r.kind === 'invalid') expect(Object.keys(r.errors).sort()).toEqual(['consent', 'name', 'phone', 'service']);
  });

  it('honeypot e envio instantâneo são tratados como spam (sem gravar)', async () => {
    expect((await createLead(valid({ website: 'http://spam' }), deps())).kind).toBe('spam');
    expect((await createLead(valid({ token: issueFormToken(SECRET, NOW - 100) }), deps())).kind).toBe('spam');
    expect(repo.list().total).toBe(0);
  });

  it('sem token (navegador sem JS) entra marcado como suspeito e não notifica', async () => {
    const notify = vi.fn();
    const r = await createLead(valid({ token: undefined }), deps(notify));
    expect(r.kind).toBe('created');
    if (r.kind === 'created') expect(r.lead.suspect).toBe(true);
    expect(notify).not.toHaveBeenCalled();
  });

  it('Idempotency-Key devolve o mesmo lead (duplo clique não duplica)', async () => {
    const key = 'abcdef12-3456-7890-abcd-ef1234567890';
    const a = await createLead(valid(), deps(), key);
    const b = await createLead(valid({ name: 'Outro Nome' }), deps(), key);
    expect(a.kind).toBe('created');
    expect(b.kind).toBe('replayed');
    if (a.kind === 'created' && b.kind === 'replayed') expect(b.lead.id).toBe(a.lead.id);
    expect(repo.list().total).toBe(1);
  });

  it('mesmo telefone em poucos minutos é deduplicado', async () => {
    await createLead(valid(), deps());
    const r = await createLead(valid({ phone: '+55 11 98765-4321' }), deps());
    expect(r.kind).toBe('duplicate');
    expect(repo.list().total).toBe(1);
  });
});

describe('repositório', () => {
  it('pipeline de status, filtros e estatísticas', async () => {
    const r = await createLead(valid({ urgency: 'hoje', property: 'comercio', units: 5, service: 'pmoc' }), deps());
    await createLead(valid({ phone: '11912345678', urgency: 'pesquisando', service: 'higienizacao-de-ar-condicionado', units: 1 }), deps());
    if (r.kind !== 'created') throw new Error();
    expect(r.lead.tier).toBe('quente');
    expect(repo.list({ tier: 'quente' }).total).toBe(1);
    expect(repo.list({ q: 'Pinheiros' }).total).toBe(2);
    expect(repo.list({ q: r.lead.protocol }).total).toBe(1);
    const updated = repo.updateStatus(r.lead.id, 'ganho', 'fechou 5 splits');
    expect(updated?.status).toBe('ganho');
    expect(repo.updateStatus(9999, 'ganho')).toBeNull();
    const s = repo.stats();
    expect(s.total).toBe(2);
    expect(s.won).toBe(1);
    expect(s.byService.length).toBe(2);
  });
});

describe('scoring', () => {
  it('urgência + empresa + volume = quente; pesquisa residencial = frio', () => {
    expect(scoreLead({ urgency: 'hoje', property: 'escritorio', service: 'climatizacao-comercial-vrf', units: 6 }).tier).toBe('quente');
    expect(scoreLead({ urgency: 'pesquisando', property: 'casa', service: 'higienizacao-de-ar-condicionado', units: 1 }).tier).toBe('frio');
  });
});

describe('protocolo', () => {
  it('formato legível e sem caracteres ambíguos', () => {
    const set = new Set(Array.from({ length: 200 }, () => newProtocol(new Date('2026-12-17T12:00:00Z'))));
    for (const p of set) expect(p).toMatch(/^ZF-2612-[2-9A-HJKMNP-Z]{4}$/);
    expect(set.size).toBeGreaterThan(190);
  });
});
