/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  PONTE ENTRE O LAYOUT E O CLIENTE
 *  O layout Zéfiro nunca tem dados de empresa: eles vêm de `clients/<id>.ts`,
 *  escolhido no build pela variável CLIENT (padrão: zefiro).
 *    CLIENT=climatizamaas npm run build
 * ─────────────────────────────────────────────────────────────────────────────
 */
import client from '@client';

export type { Service, Area, Plan, Faq, Review, Stat, IconName, ClientConfig } from './types';

export { client };
export const brand = client.brand;
export const contact = client.contact;
export const proof = client.proof;
export const services = client.services;
export const plans = client.features.plans ? client.plans : [];
export const testimonials = client.testimonials.items;
export const faq = client.faq;
export const areas = client.areas;
export const features = client.features;
export const isPreview = Boolean(client.preview);
export const leadMode = client.leadMode;
export const showPrices = client.showPrices;

export const getService = (slug: string) => services.find((s) => s.slug === slug);

/** Navegação principal: só aparece o que o cliente tem. */
export const nav = [
  { href: '/servicos', label: 'Serviços' },
  ...(plans.length ? [{ href: '/planos-de-manutencao', label: 'Planos' }] : []),
  ...(features.calculator ? [{ href: '/calculadora-de-btus', label: 'Calculadora' }] : []),
  ...(features.blog ? [{ href: '/blog', label: 'Guias' }] : [{ href: '/areas-atendidas', label: 'Onde atendemos' }]),
];

/** Mensagem padrão do WhatsApp */
export const whatsappGreeting = `Olá, ${brand.name}! Vim pelo site e quero um orçamento.`;
