/**
 * Orquestra a criação de um lead:
 *   validação → anti-spam → idempotência → deduplicação → scoring → persistência → notificação
 * Puro em relação ao HTTP: recebe dados, devolve um resultado tipado. Fácil de testar.
 */
import { leadInput, fieldErrors } from './schema';
import { scoreLead } from './scoring';
import { newProtocol } from './protocol';
import type { Lead, LeadRepository } from './repository';
import { verifyFormToken } from '../security/form-token';
import { log } from '../logger';

export type CreateLeadResult =
  | { kind: 'created'; lead: Lead }
  | { kind: 'replayed'; lead: Lead } // mesma Idempotency-Key: devolve o mesmo lead
  | { kind: 'duplicate'; lead: Lead } // mesmo telefone em poucos minutos
  | { kind: 'invalid'; errors: Record<string, string> }
  | { kind: 'spam' };

export interface CreateLeadDeps {
  repo: LeadRepository;
  secret: string;
  notify?: (lead: Lead) => Promise<unknown>;
  now?: () => number;
}

const DEDUPE_MINUTES = 15;
const IDEMPOTENCY_KEY = /^[A-Za-z0-9-]{16,80}$/;

export async function createLead(raw: unknown, deps: CreateLeadDeps, idempotencyKey?: string | null): Promise<CreateLeadResult> {
  const key = idempotencyKey && IDEMPOTENCY_KEY.test(idempotencyKey) ? idempotencyKey : undefined;
  if (key) {
    const existing = deps.repo.findByIdempotencyKey(key);
    if (existing) return { kind: 'replayed', lead: existing };
  }

  // Honeypot preenchido = robô. Checado antes da validação: fingimos sucesso para não ensinar o bot.
  if (raw && typeof raw === 'object' && typeof (raw as Record<string, unknown>).website === 'string' && (raw as Record<string, string>).website.trim()) {
    return { kind: 'spam' };
  }

  const parsed = leadInput.safeParse(raw);
  if (!parsed.success) return { kind: 'invalid', errors: fieldErrors(parsed.error) };
  const input = parsed.data;

  const verdict = verifyFormToken(input.token, deps.secret, deps.now?.() ?? Date.now());
  if (verdict === 'invalid' || verdict === 'too_fast') return { kind: 'spam' };
  // Sem token (navegador sem JS) ou expirado: aceitamos, mas marcamos para revisão.
  const suspect = verdict !== 'ok';

  const recent = deps.repo.findRecentByPhone(input.phone, DEDUPE_MINUTES);
  if (recent) return { kind: 'duplicate', lead: recent };

  const s = scoreLead(input);
  const lead = deps.repo.insert(
    {
      protocol: newProtocol(new Date(deps.now?.() ?? Date.now())),
      name: input.name,
      phone: input.phone,
      email: input.email,
      service: input.service,
      property: input.property,
      units: input.units,
      urgency: input.urgency,
      district: input.district,
      message: input.message,
      btu: input.btu,
      score: s.score,
      tier: s.tier,
      estValue: s.estValue,
      source: input.source,
      utm: input.utm,
      suspect,
    },
    key,
  );

  log.info('lead.created', { protocol: lead.protocol, tier: lead.tier, score: lead.score, service: lead.service, suspect });

  // Notifica sem segurar a resposta do usuário.
  if (deps.notify && !suspect) {
    deps.notify(lead).then(
      (report) => deps.repo.markNotified(lead.id, report),
      (err) => log.error('notify.crashed', { protocol: lead.protocol, err }),
    );
  }

  return { kind: 'created', lead };
}
