import { defineMiddleware } from 'astro:middleware';
import { checkBasicAuth } from '@/server/security/basic-auth';
import { env } from '@/server/env';
import { log } from '@/server/logger';

const PROTECTED = /^\/(admin|api\/admin)(\/|$|\.)/;

/**
 * Roda só nas rotas dinâmicas (API e /admin). As páginas estáticas recebem
 * cabeçalhos do servidor/CDN (veja server.mjs / netlify.toml / vercel.json).
 */
export const onRequest = defineMiddleware(async (ctx, next) => {
  const { pathname } = ctx.url;
  if (ctx.isPrerendered) return next();

  const started = performance.now();
  const requestId = ctx.request.headers.get('x-request-id') ?? crypto.randomUUID();

  if (PROTECTED.test(pathname)) {
    const e = env();
    if (!e.ADMIN_USER || !e.ADMIN_PASSWORD) {
      return new Response('Painel desativado: defina ADMIN_USER e ADMIN_PASSWORD.', { status: 503 });
    }
    if (!checkBasicAuth(ctx.request.headers.get('authorization'), e.ADMIN_USER, e.ADMIN_PASSWORD)) {
      return new Response('Autenticação necessária', {
        status: 401,
        headers: { 'www-authenticate': 'Basic realm="Painel", charset="UTF-8"' },
      });
    }
  }

  const res = await next();
  const h = res.headers;
  h.set('x-request-id', requestId);
  h.set('x-content-type-options', 'nosniff');
  h.set('referrer-policy', 'strict-origin-when-cross-origin');
  h.set('x-frame-options', 'DENY');
  h.set('permissions-policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  h.set('cross-origin-opener-policy', 'same-origin');
  if (ctx.url.protocol === 'https:') h.set('strict-transport-security', 'max-age=63072000; includeSubDomains; preload');
  if (PROTECTED.test(pathname)) h.set('x-robots-tag', 'noindex, nofollow');

  if (pathname.startsWith('/api/')) {
    log.info('http', { id: requestId, method: ctx.request.method, path: pathname, status: res.status, ms: Math.round(performance.now() - started) });
  }
  return res;
});
