/**
 * Respostas HTTP padronizadas. Erros seguem RFC 9457 (application/problem+json).
 */
export const json = (data: unknown, init: ResponseInit = {}) =>
  new Response(JSON.stringify(data), {
    ...init,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...init.headers },
  });

export const problem = (
  status: number,
  title: string,
  extra: Record<string, unknown> = {},
  headers: Record<string, string> = {},
) =>
  new Response(JSON.stringify({ type: 'about:blank', status, title, ...extra }), {
    status,
    headers: { 'content-type': 'application/problem+json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });

/** IP do cliente. Só confia em X-Forwarded-For atrás de proxy conhecido (TRUST_PROXY=true). */
export function clientIp(request: Request, fallback: string | undefined, trustProxy: boolean): string {
  if (trustProxy) {
    const xff = request.headers.get('x-forwarded-for');
    if (xff) return xff.split(',')[0]!.trim();
    const real = request.headers.get('x-real-ip');
    if (real) return real.trim();
  }
  return fallback ?? 'unknown';
}

/** Lê JSON ou formulário com o mesmo resultado (progressive enhancement). */
export async function readBody(request: Request): Promise<{ data: Record<string, unknown>; isForm: boolean }> {
  const type = request.headers.get('content-type') ?? '';
  if (type.includes('application/json')) {
    const data = (await request.json()) as unknown;
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new SyntaxError('JSON deve ser um objeto');
    return { data: data as Record<string, unknown>, isForm: false };
  }
  if (type.includes('application/x-www-form-urlencoded') || type.includes('multipart/form-data')) {
    const fd = await request.formData();
    const data: Record<string, unknown> = {};
    const utm: Record<string, string> = {};
    for (const [k, v] of fd) {
      if (typeof v !== 'string') continue;
      if (k.startsWith('utm_')) utm[k] = v;
      else data[k] = v;
    }
    if (Object.keys(utm).length) data.utm = utm;
    return { data, isForm: true };
  }
  throw new TypeError('Content-Type não suportado');
}
