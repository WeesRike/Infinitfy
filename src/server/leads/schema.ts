import { z } from 'zod';
import { normalizeBrPhone } from '@/lib/format';
import { services } from '@/config/site';

export const SERVICE_IDS: [string, ...string[]] = ['outro', ...services.map((s): string => s.slug)];
export const PROPERTY = ['casa', 'apartamento', 'escritorio', 'comercio', 'industria'] as const;
export const URGENCY = ['hoje', 'semana', 'mes', 'pesquisando'] as const;
export const STATUS = ['novo', 'em_contato', 'orcamento_enviado', 'ganho', 'perdido'] as const;
export type LeadStatus = (typeof STATUS)[number];

const trimmed = (max: number) => z.string().trim().max(max);
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

/**
 * Contrato de entrada do lead. Aceita JSON (fetch) ou form-urlencoded
 * (navegador sem JavaScript) — os dois passam pelo mesmo schema.
 */
export const leadInput = z.object({
  name: trimmed(80).min(2, 'Digite seu nome'),
  phone: z
    .string({ message: 'Digite seu WhatsApp com DDD.' })
    .transform((v, ctx) => {
      const n = normalizeBrPhone(v);
      if (!n) {
        ctx.addIssue({ code: 'custom', message: 'WhatsApp inválido. Use DDD + número.' });
        return z.NEVER;
      }
      return n;
    }),
  email: z
    .union([z.literal(''), z.email('E-mail inválido').max(120)])
    .optional()
    .transform((v) => (v ? v.toLowerCase() : undefined)),
  service: z.enum(SERVICE_IDS, { message: 'Escolha um serviço' }),
  property: z.enum(PROPERTY, { message: 'Escolha o tipo de imóvel' }),
  units: z.coerce.number({ message: 'Quantidade inválida' }).int().min(1).max(200).default(1),
  urgency: z.enum(URGENCY, { message: 'Quando você precisa?' }),
  district: optionalText(80),
  message: optionalText(1000),
  btu: z.coerce.number().int().min(0).max(1_000_000).optional(),
  consent: z
    .union([z.literal(true), z.literal('on'), z.literal('true')], { message: 'Precisamos do seu aceite para retornar o contato' })
    .transform(() => true as const),
  // anti-spam
  website: z.string().max(2000).optional(), // honeypot: humanos não veem esse campo
  token: z.string().max(200).optional(),
  // atribuição
  source: optionalText(200),
  utm: z.record(z.string(), z.string().max(120)).optional(),
});

export type LeadInput = z.infer<typeof leadInput>;

export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? '_');
    out[key] ??= issue.message;
  }
  return out;
}
