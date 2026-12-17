/**
 * Variáveis de ambiente validadas na inicialização.
 * Falha cedo e com mensagem clara em vez de quebrar silenciosamente em produção.
 */
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  SITE_URL: z.url().default('https://www.zefiroclima.com.br'),
  DATABASE_PATH: z.string().default('./data/leads.db'),
  /** Segredo para assinar tokens do formulário. Obrigatório em produção. */
  FORM_SECRET: z.string().min(32).optional(),
  ADMIN_USER: z.string().min(3).optional(),
  ADMIN_PASSWORD: z.string().min(12).optional(),
  /** Webhook genérico (n8n, Make, Zapier, CRM). Recebe o lead em JSON assinado. */
  LEAD_WEBHOOK_URL: z.url().optional(),
  TELEGRAM_BOT_TOKEN: z.string().optional(),
  TELEGRAM_CHAT_ID: z.string().optional(),
  RESEND_API_KEY: z.string().optional(),
  LEAD_EMAIL_TO: z.email().optional(),
  LEAD_EMAIL_FROM: z.string().default('Site <leads@zefiroclima.com.br>'),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(5),
  RATE_LIMIT_WINDOW_SEC: z.coerce.number().int().positive().default(600),
  TRUST_PROXY: z
    .enum(['true', 'false'])
    .default('false')
    .transform((v) => v === 'true'),
});

export type Env = z.infer<typeof schema>;

let cached: Env | null = null;

export function env(): Env {
  if (cached) return cached;
  const parsed = schema.safeParse(process.env);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `  • ${i.path.join('.')}: ${i.message}`).join('\n');
    throw new Error(`Variáveis de ambiente inválidas:\n${issues}`);
  }
  const e = parsed.data;
  if (e.NODE_ENV === 'production' && !e.FORM_SECRET) {
    throw new Error('FORM_SECRET é obrigatório em produção (mínimo 32 caracteres).');
  }
  cached = e;
  return e;
}

/** Segredo efetivo: em dev gera um efêmero para não travar o desenvolvimento. */
let devSecret: string | null = null;
export function formSecret(): string {
  const e = env();
  if (e.FORM_SECRET) return e.FORM_SECRET;
  devSecret ??= crypto.randomUUID() + crypto.randomUUID();
  return devSecret;
}

/** Só para testes. */
export function resetEnvCache() {
  cached = null;
}
