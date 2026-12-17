/**
 * Lead scoring: prioriza quem está pronto para comprar e quem vale mais.
 * O time comercial liga primeiro para os 🔥 quentes — e responde em minutos.
 */
import type { LeadInput } from './schema';
import { getService } from '@/config/site';
import { calculateBtu } from '@/lib/btu';

export type Tier = 'quente' | 'morno' | 'frio';

const urgencyPts = { hoje: 40, semana: 28, mes: 14, pesquisando: 4 } as const;
const propertyPts = { casa: 6, apartamento: 6, escritorio: 14, comercio: 14, industria: 18 } as const;
const servicePts: Record<string, number> = {
  'climatizacao-comercial-vrf': 22,
  pmoc: 20,
  'instalacao-de-ar-condicionado': 16,
  'conserto-de-ar-condicionado': 14,
  'manutencao-de-ar-condicionado': 10,
  'higienizacao-de-ar-condicionado': 8,
  outro: 4,
};

export interface Score {
  score: number;
  tier: Tier;
  estValue: number | null;
  reasons: string[];
}

type ScoreInput = Pick<LeadInput, 'urgency' | 'property' | 'service' | 'units'> & Partial<Pick<LeadInput, 'email' | 'message' | 'district'>>;

export function scoreLead(lead: ScoreInput): Score {
  const reasons: string[] = [];
  let score = 0;

  score += urgencyPts[lead.urgency];
  if (lead.urgency === 'hoje') reasons.push('Urgência: precisa hoje');

  score += propertyPts[lead.property];
  if (lead.property !== 'casa' && lead.property !== 'apartamento') reasons.push('Cliente empresarial');

  score += servicePts[lead.service] ?? 4;

  const units = Math.max(1, lead.units);
  const unitPts = Math.min(20, (units - 1) * 4);
  score += unitPts;
  if (units >= 3) reasons.push(`${units} aparelhos`);

  if (lead.email) score += 3;
  if (lead.district) score += 2;
  if (lead.message && lead.message.length > 30) {
    score += 4;
    reasons.push('Descreveu o problema em detalhe');
  }

  score = Math.min(100, score);
  const tier: Tier = score >= 65 ? 'quente' : score >= 40 ? 'morno' : 'frio';

  const service = getService(lead.service);
  const estValue = service?.priceFrom ? service.priceFrom * units : null;

  return { score, tier, estValue, reasons };
}

/** Recalcula BTU no servidor quando o cliente informou a área (nunca confiar no cliente). */
export const serverBtu = calculateBtu;
