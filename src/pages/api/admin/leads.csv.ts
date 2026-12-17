import type { APIRoute } from 'astro';
import { leadRepository } from '@/server/container';

export const prerender = false;

const cols = ['protocol', 'createdAt', 'status', 'tier', 'score', 'name', 'phone', 'email', 'service', 'property', 'units', 'urgency', 'district', 'estValue', 'message'] as const;

/** Escapa CSV e neutraliza injeção de fórmula no Excel/Sheets (=, +, -, @). */
const cell = (v: unknown) => {
  let s = v == null ? '' : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
};

export const GET: APIRoute = () => {
  const { items } = leadRepository().list({ limit: 500 });
  const lines = [cols.join(';'), ...items.map((l) => cols.map((c) => cell(l[c])).join(';'))];
  return new Response('\uFEFF' + lines.join('\r\n'), {
    headers: {
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': `attachment; filename="leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      'cache-control': 'no-store',
    },
  });
};
