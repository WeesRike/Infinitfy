/**
 * Metadados do build (qual cliente, quais páginas existem). Lido pelo
 * scripts/export-preview.mjs e apagado da prévia final; não é linkado em lugar nenhum.
 */
import type { APIRoute } from 'astro';
import { client, plans } from '@/config/site';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      id: client.id,
      name: client.brand.name,
      preview: client.preview ?? null,
      leadMode: client.leadMode,
      og: {
        logoWord: client.brand.logoWord,
        title: client.hero.title,
        temp: client.hero.device.temp,
        unit: client.hero.device.unit,
        line: client.services.map((s) => s.name).slice(0, 4).join(' · '),
        region: client.seo.region,
        accent: client.theme?.accent,
      },
      remove: [
        ...(plans.length ? [] : ['planos-de-manutencao']),
        ...(client.features.blog ? [] : ['blog']),
        ...(client.features.calculator ? [] : ['calculadora-de-btus']),
        ...(client.leadMode === 'whatsapp' ? ['obrigado'] : []),
      ],
    }),
    { headers: { 'content-type': 'application/json' } },
  );
