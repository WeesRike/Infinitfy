import { describe, expect, it } from 'vitest';
import { issueFormToken, verifyFormToken } from '@/server/security/form-token';
import { SlidingWindowLimiter } from '@/server/security/rate-limit';
import { checkBasicAuth } from '@/server/security/basic-auth';

const SECRET = 'x'.repeat(40);

describe('form token', () => {
  const t0 = 1_700_000_000_000;
  it('aceita token assinado com idade humana', () => {
    expect(verifyFormToken(issueFormToken(SECRET, t0), SECRET, t0 + 10_000)).toBe('ok');
  });
  it('rejeita preenchimento rápido demais (robô)', () => {
    expect(verifyFormToken(issueFormToken(SECRET, t0), SECRET, t0 + 500)).toBe('too_fast');
  });
  it('expira depois de 2 horas', () => {
    expect(verifyFormToken(issueFormToken(SECRET, t0), SECRET, t0 + 3 * 3600_000)).toBe('expired');
  });
  it('detecta adulteração e segredo errado', () => {
    const tok = issueFormToken(SECRET, t0);
    expect(verifyFormToken(tok.replace('v1.', 'v1.1'), SECRET, t0 + 10_000)).toBe('invalid');
    expect(verifyFormToken(tok, 'y'.repeat(40), t0 + 10_000)).toBe('invalid');
    expect(verifyFormToken(undefined, SECRET)).toBe('missing');
    expect(verifyFormToken('lixo', SECRET)).toBe('invalid');
  });
});

describe('SlidingWindowLimiter', () => {
  it('bloqueia acima do limite e libera quando a janela passa', () => {
    let now = 0;
    const rl = new SlidingWindowLimiter(3, 1000, () => now);
    expect([1, 2, 3].map(() => rl.check('ip').ok)).toEqual([true, true, true]);
    const blocked = rl.check('ip');
    expect(blocked.ok).toBe(false);
    expect(blocked.retryAfterSec).toBe(1);
    expect(rl.check('outro-ip').ok).toBe(true);
    now = 1001;
    expect(rl.check('ip').ok).toBe(true);
  });
});

describe('basic auth', () => {
  const h = (u: string, p: string) => `Basic ${Buffer.from(`${u}:${p}`).toString('base64')}`;
  it('valida credenciais', () => {
    expect(checkBasicAuth(h('admin', 'senha-muito-forte'), 'admin', 'senha-muito-forte')).toBe(true);
    expect(checkBasicAuth(h('admin', 'errada'), 'admin', 'senha-muito-forte')).toBe(false);
    expect(checkBasicAuth(null, 'admin', 'x')).toBe(false);
    expect(checkBasicAuth(h('admin', 'x'), undefined, undefined)).toBe(false);
  });
});
