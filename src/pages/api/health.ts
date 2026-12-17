import type { APIRoute } from 'astro';
import { leadRepository } from '@/server/container';
import { json } from '@/server/http';

export const prerender = false;
const startedAt = Date.now();

/** Health check para load balancer / uptime monitor. */
export const GET: APIRoute = () => {
  let db = 'ok';
  try {
    leadRepository().list({ limit: 1 });
  } catch {
    db = 'down';
  }
  const ok = db === 'ok';
  return json({ status: ok ? 'ok' : 'degraded', db, uptimeSec: Math.round((Date.now() - startedAt) / 1000) }, { status: ok ? 200 : 503 });
};
