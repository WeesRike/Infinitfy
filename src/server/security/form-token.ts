/**
 * Token anti-bot sem CAPTCHA (zero atrito = mais conversão).
 * O navegador pede um token quando o usuário começa a preencher; o token é
 * um timestamp assinado com HMAC. No envio verificamos:
 *   • assinatura válida (não foi forjado)
 *   • idade mínima (humanos não preenchem um formulário em 2 segundos)
 *   • idade máxima (token não é reaproveitado eternamente)
 */
import { createHmac, timingSafeEqual } from 'node:crypto';

const MIN_AGE_MS = 2_500;
const MAX_AGE_MS = 2 * 60 * 60 * 1000;

const sign = (payload: string, secret: string) => createHmac('sha256', secret).update(payload).digest('base64url');

export function issueFormToken(secret: string, now = Date.now()): string {
  const payload = `v1.${now.toString(36)}`;
  return `${payload}.${sign(payload, secret)}`;
}

export type TokenVerdict = 'ok' | 'missing' | 'invalid' | 'too_fast' | 'expired';

export function verifyFormToken(token: string | undefined, secret: string, now = Date.now()): TokenVerdict {
  if (!token) return 'missing';
  const parts = token.split('.');
  if (parts.length !== 3 || parts[0] !== 'v1') return 'invalid';
  const payload = `${parts[0]}.${parts[1]}`;
  const expected = Buffer.from(sign(payload, secret));
  const given = Buffer.from(parts[2]!);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return 'invalid';
  const issued = parseInt(parts[1]!, 36);
  if (!Number.isFinite(issued)) return 'invalid';
  const age = now - issued;
  if (age < MIN_AGE_MS) return 'too_fast';
  if (age > MAX_AGE_MS) return 'expired';
  return 'ok';
}
