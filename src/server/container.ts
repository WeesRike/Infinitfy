/**
 * Composição de dependências (singletons por processo).
 * Tudo que é infraestrutura é criado aqui; rotas só pedem o que precisam.
 */
import { env, formSecret } from './env';
import { openDatabase } from './db';
import { SqliteLeadRepository, type LeadRepository } from './leads/repository';
import { SlidingWindowLimiter } from './security/rate-limit';
import { channelsFrom, dispatch } from './notify';
import type { Lead } from './leads/repository';

let repo: LeadRepository | null = null;
let limiter: SlidingWindowLimiter | null = null;
let tokenLimiter: SlidingWindowLimiter | null = null;

export function leadRepository(): LeadRepository {
  repo ??= new SqliteLeadRepository(openDatabase(env().DATABASE_PATH));
  return repo;
}

export function leadLimiter() {
  const e = env();
  limiter ??= new SlidingWindowLimiter(e.RATE_LIMIT_MAX, e.RATE_LIMIT_WINDOW_SEC * 1000);
  return limiter;
}

export function formTokenLimiter() {
  tokenLimiter ??= new SlidingWindowLimiter(30, 10 * 60 * 1000);
  return tokenLimiter;
}

export function notifier() {
  const channels = channelsFrom(env());
  return channels.length ? (lead: Lead) => dispatch(lead, channels) : undefined;
}

export { env, formSecret };
