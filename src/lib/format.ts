import { contact, brand } from '@/config/site';

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const num = new Intl.NumberFormat('pt-BR');

export const formatBRL = (v: number) => brl.format(v);
export const formatNumber = (v: number) => num.format(v);
export const formatBtu = (v: number) => `${num.format(v)} BTUs`;

/** Link de WhatsApp com mensagem pré-preenchida — o CTA que mais converte no Brasil. */
export function whatsappLink(message?: string) {
  const text = message ?? `Olá, ${brand.name}! Vim pelo site e quero um orçamento.`;
  return `https://wa.me/${contact.whatsappE164}?text=${encodeURIComponent(text)}`;
}

export const telLink = () => `tel:${contact.phoneE164}`;

/** Normaliza telefone BR para somente dígitos com DDI 55. Retorna null se inválido. */
export function normalizeBrPhone(input: string): string | null {
  let d = String(input).replace(/\D/g, '');
  if (d.startsWith('55') && (d.length === 12 || d.length === 13)) d = d.slice(2);
  if (d.startsWith('0')) d = d.replace(/^0+/, '');
  if (d.length !== 10 && d.length !== 11) return null;
  const ddd = Number(d.slice(0, 2));
  if (ddd < 11 || ddd > 99) return null;
  if (d.length === 11 && d[2] !== '9') return null;
  if (/^(\d)\1+$/.test(d.slice(2))) return null; // 999999999
  return `55${d}`;
}

export function displayBrPhone(e164digits: string) {
  const d = e164digits.replace(/^55/, '');
  return d.length === 11 ? `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}` : `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
}
