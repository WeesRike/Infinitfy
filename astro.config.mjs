// @ts-check
import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// Qual cliente montar: CLIENT=climatizamaas npm run build (padrão: zefiro)
const CLIENT = process.env.CLIENT ?? 'zefiro';
const clientFile = fileURLToPath(new URL(`./clients/${CLIENT}.ts`, import.meta.url));
if (!existsSync(clientFile)) throw new Error(`Cliente "${CLIENT}" não encontrado em clients/`);

const SITE = process.env.SITE_URL ?? 'https://www.zefiroclima.com.br';

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  // Páginas são pré-renderizadas (HTML estático, TTFB mínimo, SEO máximo).
  // Só a API de leads e o painel /admin rodam no servidor (prerender = false).
  output: 'static',
  adapter: node({ mode: 'standalone', bodySizeLimit: 64 * 1024 }),
  build: { inlineStylesheets: 'always', format: 'directory' },
  compressHTML: true,
  markdown: { syntaxHighlight: false },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  security: {
    checkOrigin: true,
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "base-uri 'self'",
        "form-action 'self' https://wa.me https://api.whatsapp.com",
      ],
    },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/(admin|obrigado|api)(\/|$)/.test(page),
      changefreq: 'weekly',
      i18n: { defaultLocale: 'pt-BR', locales: { 'pt-BR': 'pt-BR' } },
    }),
  ],
  vite: {
    build: { assetsInlineLimit: 2048 },
    resolve: { alias: { '@client': clientFile } },
  },
});
