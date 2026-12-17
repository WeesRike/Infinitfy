import { describe, expect, it } from 'vitest';
import { calculateBtu, installPriceFor } from '@/lib/btu';

describe('calculateBtu', () => {
  it('quarto de 12 m², 2 pessoas, 1 TV, sem sol da tarde → 9.000', () => {
    const r = calculateBtu({ area: 12, people: 2, devices: 1, sun: 'manha' });
    expect(r.raw).toBe(8400);
    expect(r.recommended).toBe(9000);
    expect(r.installFrom).toBe(590);
  });
  it('sol da tarde usa 800 BTU/m²', () => {
    expect(calculateBtu({ area: 12, people: 2, devices: 1, sun: 'tarde' }).recommended).toBe(12000);
  });
  it('carga acima de 60.000 pede projeto', () => {
    const r = calculateBtu({ area: 120, people: 10, devices: 5, sun: 'tarde' });
    expect(r.needsProject).toBe(true);
    expect(r.recommended).toBeNull();
    expect(r.installFrom).toBeNull();
  });
  it('sanitiza entradas absurdas', () => {
    const r = calculateBtu({ area: -5, people: 0, devices: -3, sun: 'nenhum' });
    expect(r.raw).toBe(600);
    expect(r.recommended).toBe(7000);
  });
  it('faixas de preço', () => {
    expect(installPriceFor(18000)).toBe(690);
    expect(installPriceFor(60000)).toBe(1290);
  });
});
