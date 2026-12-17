/**
 * Cálculo de capacidade (BTU/h) — usado no navegador (resposta instantânea)
 * e recalculado no servidor (nunca confiamos no valor que vem do cliente).
 *
 * Regra prática consagrada no mercado brasileiro:
 *  - 600 BTU/h por m² (ambiente sem sol da tarde)
 *  - 800 BTU/h por m² (sol da tarde ou último andar/laje exposta)
 *  - +600 BTU/h por pessoa além da primeira
 *  - +600 BTU/h por equipamento que gera calor (TV, PC, geladeira…)
 * O resultado é arredondado para cima até a próxima capacidade comercial.
 */

export const COMMERCIAL_SIZES = [7000, 9000, 12000, 18000, 24000, 30000, 36000, 48000, 60000] as const;
export type CommercialSize = (typeof COMMERCIAL_SIZES)[number];

export interface BtuInput {
  area: number; // m²
  people: number;
  devices: number;
  sun: 'manha' | 'tarde' | 'nenhum';
}

export interface BtuResult {
  raw: number;
  recommended: CommercialSize | null;
  /** true quando a carga passa do maior split comercial → projeto sob medida */
  needsProject: boolean;
  installFrom: number | null;
}

export const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

/** Faixa de preço de instalação por capacidade (R$). Ajuste à sua tabela. */
export function installPriceFor(size: CommercialSize | null): number | null {
  if (size === null) return null;
  if (size <= 12000) return 590;
  if (size <= 18000) return 690;
  if (size <= 24000) return 790;
  if (size <= 36000) return 990;
  return 1290;
}

export function calculateBtu(input: BtuInput): BtuResult {
  const area = clamp(Number(input.area) || 0, 1, 500);
  const people = clamp(Math.round(Number(input.people) || 1), 1, 50);
  const devices = clamp(Math.round(Number(input.devices) || 0), 0, 30);
  const perM2 = input.sun === 'tarde' ? 800 : 600;

  const raw = area * perM2 + (people - 1) * 600 + devices * 600;
  const recommended = COMMERCIAL_SIZES.find((s) => s >= raw) ?? null;

  return {
    raw: Math.round(raw),
    recommended,
    needsProject: recommended === null,
    installFrom: installPriceFor(recommended),
  };
}
