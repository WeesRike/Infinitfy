/**
 * Notificações em paralelo, com timeout e isolamento de falhas:
 * se o Telegram cair, o e-mail e o webhook continuam saindo.
 * Cada canal só é ativado se as variáveis dele existirem.
 */
import { createHmac } from 'node:crypto';
import type { Lead } from '../leads/repository';
import type { Env } from '../env';
import { getService, brand } from '@/config/site';
import { displayBrPhone, formatBRL } from '@/lib/format';
import { log } from '../logger';

type Channel = { name: string; send: (lead: Lead) => Promise<void> };

const TIMEOUT_MS = 5_000;
const tierEmoji = { quente: '🔥', morno: '🌤️', frio: '❄️' } as const;

async function post(url: string, body: string, headers: Record<string, string>) {
  const res = await fetch(url, { method: 'POST', body, headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

export function summary(lead: Lead) {
  const service = getService(lead.service)?.name ?? 'Outro';
  return [
    `${tierEmoji[lead.tier]} Lead ${lead.tier.toUpperCase()} · score ${lead.score} · ${lead.protocol}`,
    `${lead.name} — ${displayBrPhone(lead.phone)}`,
    `${service} · ${lead.units} aparelho(s) · ${lead.property} · urgência: ${lead.urgency}`,
    lead.district ? `Bairro: ${lead.district}` : '',
    lead.estValue ? `Ticket estimado: ${formatBRL(lead.estValue)}` : '',
    lead.message ? `“${lead.message}”` : '',
    `Responder no WhatsApp: https://wa.me/${lead.phone}`,
  ]
    .filter(Boolean)
    .join('\n');
}

export function channelsFrom(env: Env): Channel[] {
  const list: Channel[] = [];

  if (env.LEAD_WEBHOOK_URL) {
    const url = env.LEAD_WEBHOOK_URL;
    list.push({
      name: 'webhook',
      send: async (lead) => {
        const body = JSON.stringify({ event: 'lead.created', lead });
        const headers: Record<string, string> = { 'content-type': 'application/json' };
        // assinatura para o receptor validar a origem
        if (env.FORM_SECRET) headers['x-signature-sha256'] = createHmac('sha256', env.FORM_SECRET).update(body).digest('hex');
        await post(url, body, headers);
      },
    });
  }

  if (env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID) {
    const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chat } = env;
    list.push({
      name: 'telegram',
      send: (lead) =>
        post(
          `https://api.telegram.org/bot${token}/sendMessage`,
          JSON.stringify({ chat_id: chat, text: summary(lead), disable_web_page_preview: true }),
          { 'content-type': 'application/json' },
        ),
    });
  }

  if (env.RESEND_API_KEY && env.LEAD_EMAIL_TO) {
    const { RESEND_API_KEY: key, LEAD_EMAIL_TO: to, LEAD_EMAIL_FROM: from } = env;
    list.push({
      name: 'email',
      send: (lead) =>
        post(
          'https://api.resend.com/emails',
          JSON.stringify({
            from,
            to,
            subject: `${tierEmoji[lead.tier]} Novo lead ${lead.tier} — ${lead.name} (${lead.protocol}) · ${brand.name}`,
            text: summary(lead),
          }),
          { 'content-type': 'application/json', authorization: `Bearer ${key}` },
        ),
    });
  }

  return list;
}

export async function dispatch(lead: Lead, channels: Channel[]) {
  const results = await Promise.allSettled(channels.map((c) => c.send(lead)));
  const report = channels.map((c, i) => {
    const r = results[i]!;
    return r.status === 'fulfilled' ? { channel: c.name, ok: true } : { channel: c.name, ok: false, error: String(r.reason) };
  });
  for (const r of report) {
    if (!r.ok) log.warn('notify.failed', { protocol: lead.protocol, ...r });
  }
  return report;
}
