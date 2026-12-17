import { describe, expect, it } from 'vitest';
import { normalizeBrPhone, displayBrPhone, whatsappLink } from '@/lib/format';

describe('normalizeBrPhone', () => {
  it.each([
    ['(11) 98765-4321', '5511987654321'],
    ['+55 11 98765-4321', '5511987654321'],
    ['011 3456-7890', '551134567890'],
    ['21987654321', '5521987654321'],
  ])('%s → %s', (input, out) => expect(normalizeBrPhone(input)).toBe(out));

  it.each(['123', '(11) 88765-4321', '(00) 98765-4321', '(11) 99999-9999', 'abc'])('rejeita %s', (v) =>
    expect(normalizeBrPhone(v)).toBeNull(),
  );
  it('formata para exibição', () => {
    expect(displayBrPhone('5511987654321')).toBe('(11) 98765-4321');
    expect(displayBrPhone('551134567890')).toBe('(11) 3456-7890');
  });
  it('gera link de WhatsApp com mensagem codificada', () => {
    expect(whatsappLink('Olá & tchau')).toMatch(/^https:\/\/wa\.me\/\d+\?text=Ol%C3%A1%20%26%20tchau$/);
  });
});
