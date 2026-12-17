import { timingSafeEqual, createHash } from 'node:crypto';

/** Comparação em tempo constante (hash antes para igualar tamanhos). */
const safeEqual = (a: string, b: string) => {
  const ha = createHash('sha256').update(a).digest();
  const hb = createHash('sha256').update(b).digest();
  return timingSafeEqual(ha, hb);
};

export function checkBasicAuth(header: string | null, user?: string, pass?: string): boolean {
  if (!user || !pass || !header?.startsWith('Basic ')) return false;
  let decoded: string;
  try {
    decoded = Buffer.from(header.slice(6), 'base64').toString('utf8');
  } catch {
    return false;
  }
  const i = decoded.indexOf(':');
  if (i < 0) return false;
  // avalia os dois lados sempre, para não vazar qual parte errou pelo tempo
  const okUser = safeEqual(decoded.slice(0, i), user);
  const okPass = safeEqual(decoded.slice(i + 1), pass);
  return okUser && okPass;
}
