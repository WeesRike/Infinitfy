/**
 * Servidor de produção: envolve o handler do Astro e aplica cabeçalhos de
 * segurança e de cache em TODAS as respostas — inclusive páginas estáticas,
 * que não passam pelo middleware do Astro.
 *
 *   node server.mjs        (PORT e HOST via variáveis de ambiente)
 */
import http from 'node:http';
import compression from 'compression';

process.env.ASTRO_NODE_AUTOSTART = 'disabled';
const { handler } = await import('./dist/server/entry.mjs');

const PORT = Number(process.env.PORT ?? 4321);
const HOST = process.env.HOST ?? '0.0.0.0';

const security = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-frame-options': 'DENY',
  'permissions-policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'cross-origin-opener-policy': 'same-origin',
  // frame-ancestors só funciona como cabeçalho (o resto da CSP vai em <meta>, gerado com hashes pelo Astro)
  'content-security-policy': "frame-ancestors 'none'",
};

// gzip/brotli: HTML ~5x menor na rede (Brotli quando o navegador aceita)
const compress = compression({ threshold: 1024 });

const server = http.createServer((req, res) => {
  for (const [k, v] of Object.entries(security)) res.setHeader(k, v);
  if (req.headers['x-forwarded-proto'] === 'https') {
    res.setHeader('strict-transport-security', 'max-age=63072000; includeSubDomains; preload');
  }
  const url = req.url ?? '/';
  if (url.startsWith('/_astro/') || url.startsWith('/fonts/')) {
    // arquivos com hash no nome: cache de 1 ano
    res.setHeader('cache-control', 'public, max-age=31536000, immutable');
  } else if (!url.startsWith('/api/') && !url.startsWith('/admin')) {
    // HTML: sempre revalida, mas serve rápido do cache do navegador/CDN
    res.setHeader('cache-control', 'public, max-age=0, s-maxage=600, stale-while-revalidate=86400');
  }
  compress(req, res, () => handler(req, res));
});

server.listen(PORT, HOST, () => {
  console.log(JSON.stringify({ t: new Date().toISOString(), level: 'info', msg: 'server.listening', host: HOST, port: PORT }));
});

const shutdown = () => server.close(() => process.exit(0));
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
