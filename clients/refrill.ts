/**
 * Cliente: Refrigeração Refrill — Blumenau (SC). PRÉVIA DE VENDA.
 *
 * Fonte dos dados: Perfil da Empresa no Google (nota, avaliações, endereço,
 * horário, telefone). Nada aqui foi inventado:
 *  • sem preços (não conhecemos a tabela do cliente);
 *  • depoimentos são trechos reais do Google, sem edição;
 *  • cidades vizinhas aparecem como "confirme pelo WhatsApp".
 * Empresa de linha branca: sem termostato e sem calculadora de BTUs.
 */
import { defineClient, type Service } from '../src/config/types';

const NAME = 'Refrigeração Refrill';
const SHORT = 'Refrill';
const CITY = 'Blumenau';
const REGIAO = 'Blumenau e região';
const WHATS = '(47) 99146-2992';

const services: Service[] = [
  {
    slug: 'conserto-de-geladeiras',
    name: 'Geladeiras',
    short: 'Não gela, faz barulho ou desliga sozinha? Diagnóstico e conserto no local.',
    keyword: 'Conserto de geladeira',
    metaDescription: `Conserto de geladeira em ${REGIAO}, na sua casa. A ${SHORT} tem nota 5,0 no Google e preço justo. Chame no WhatsApp.`,
    promise: 'Sua geladeira gelando de novo, sem sair de casa.',
    icon: 'fridge',
    signs: ['Não gela', 'Faz barulho', 'Desliga sozinha', 'Forma gelo demais', 'Vazando água'],
    faq: [
      { q: 'O conserto é feito na minha casa?', a: 'Na maioria dos casos, sim. Chame no WhatsApp com o modelo do aparelho e o problema.' },
      { q: 'Posso mandar foto do problema?', a: `Pode e ajuda bastante. Mande pelo WhatsApp ${WHATS} junto com a marca e o modelo da geladeira.` },
    ],
  },
  {
    slug: 'conserto-de-freezers',
    name: 'Freezers',
    short: 'Conserto de freezers residenciais e comerciais.',
    keyword: 'Conserto de freezer',
    metaDescription: `Conserto de freezers residenciais e comerciais em ${REGIAO} com a ${SHORT}. Atendimento no local, orçamento pelo WhatsApp.`,
    promise: 'Freezer congelando de novo, em casa ou no comércio.',
    icon: 'snow',
    signs: ['Não congela', 'Motor não desliga', 'Faz barulho', 'Gelo acumulando', 'Vazando água'],
    faq: [
      { q: 'Vocês atendem freezer de comércio?', a: 'Sim, consertamos freezers residenciais e comerciais.' },
    ],
  },
  {
    slug: 'conserto-de-lavadoras',
    name: 'Lavadoras',
    short: 'Conserto de máquinas de lavar roupa.',
    keyword: 'Conserto de máquina de lavar',
    metaDescription: `Conserto de máquina de lavar roupa em ${REGIAO} com a ${SHORT}. Orçamento pelo WhatsApp.`,
    promise: 'Máquina lavando de novo.',
    icon: 'wash',
    signs: ['Não liga', 'Não centrifuga', 'Vazando água', 'Barulho ao bater', 'Não puxa água'],
  },
  {
    slug: 'conserto-de-micro-ondas',
    name: 'Micro-ondas e outros',
    short: 'Micro-ondas e serviços de refrigeração em geral.',
    keyword: 'Conserto de micro-ondas',
    metaDescription: `Conserto de micro-ondas e serviços de refrigeração em geral em ${REGIAO} com a ${SHORT}. Chame no WhatsApp.`,
    promise: 'Micro-ondas e refrigeração em geral.',
    icon: 'wrench',
  },
];

export default defineClient({
  id: 'refrill',
  preview: { by: 'Coolmeia' },
  leadMode: 'whatsapp',
  showPrices: false,
  features: { thermostat: false, calculator: false, compare: false, guarantee: false, plans: false, blog: false },
  brand: {
    name: NAME,
    fullName: NAME,
    tagline: 'Conserto de geladeiras e eletrodomésticos em Blumenau e região.',
    titleSuffix: SHORT,
    logoWord: 'refrill',
    about: 'Conserto de geladeiras, freezers, lavadoras e micro-ondas em Blumenau e região, feito na sua casa.',
  },
  contact: {
    phoneDisplay: WHATS,
    phoneE164: '+5547991462992',
    whatsappE164: '5547991462992',
    whatsappDisplay: WHATS,
    address: { street: 'R. Bruno Rudiger, 1160', district: 'Velha Central', city: CITY, state: 'SC', country: 'BR' },
    hours: [{ days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], opens: '08:00', closes: '18:00', label: 'Seg a sex · 8h às 18h' }],
    social: {},
  },
  proof: { googleRating: 5, googleReviews: 148, emitRatingSchema: false },
  seo: {
    region: REGIAO,
    home: {
      title: `Conserto de geladeira em ${REGIAO}: na sua casa | ${SHORT}`,
      description: `Conserto de geladeiras, freezers, lavadoras e micro-ondas em ${REGIAO}, feito na sua casa. Preço justo e nota 5,0 no Google.`,
    },
    servicesPage: {
      title: `Conserto de geladeiras e eletrodomésticos em ${REGIAO}`,
      description: `Geladeiras, freezers, lavadoras e micro-ondas em ${REGIAO} com a ${SHORT}. Orçamento pelo WhatsApp.`,
    },
    areasPage: {
      title: `Área atendida — ${SHORT} em ${CITY} e região`,
      description: `A ${SHORT} atende ${CITY} e região. Veja os bairros e as cidades próximas e confirme o seu endereço pelo WhatsApp.`,
    },
    knowsAbout: ['Conserto de geladeira', 'Conserto de freezer', 'Conserto de máquina de lavar', 'Conserto de micro-ondas', 'Refrigeração'],
  },
  hero: {
    kicker: `Conserto de geladeira em ${REGIAO}`,
    title: ['Sua geladeira gelando de novo, ', 'sem sair de casa', '.'],
    lede: `Conserto de geladeiras, freezers, lavadoras e micro-ondas em ${REGIAO}. Atendimento do Fabrício, preço justo e nota máxima no Google.`,
    cta: 'Pedir orçamento',
    proof: [
      { icon: 'star', strong: '5,0', text: 'no Google · 148 avaliações' },
      { icon: 'pin', text: 'Conserto na sua casa' },
      { icon: 'check', text: 'Preço justo' },
    ],
    device: {
      mode: 'Geladeira consertada',
      outLabel: 'Avaliação no Google',
      outValue: '5,0★',
      tempFrom: 14,
      temp: 4,
      unit: '°C',
      caption: 'Gelando de novo, sem sair de casa.',
      feats: [
        { icon: 'pin', text: 'Conserto em casa' },
        { icon: 'star', text: '5,0 no Google' },
        { icon: 'check', text: 'Preço justo' },
      ],
    },
  },
  // ⚠️ Confirmar com o cliente quais marcas ele conserta.
  brandsStrip: {
    label: 'Conserto das principais marcas',
    list: ['Brastemp', 'Consul', 'Electrolux', 'Continental', 'Panasonic', 'LG', 'Samsung', 'Midea', 'Philco', 'Esmaltec', 'Metalfrio', 'Bosch'],
  },
  stats: {
    manifesto: `Nota 5,0 em 148 avaliações. Os clientes da ${SHORT} falam de <em>conserto na própria casa</em>, <em>agilidade</em> e <em>preço justo</em>.`,
    items: [
      { value: 5, decimals: 1, suffix: '★', label: 'nota no Google' },
      { value: 148, label: 'avaliações de clientes' },
      { value: 'Em casa', label: 'conserto no local' },
      { value: REGIAO, label: 'onde atendemos' },
    ],
  },
  servicesSection: {
    title: 'Refrigeração e eletrodomésticos em geral.',
    lede: 'Diga o problema pelo WhatsApp e combine a visita. O conserto é feito na sua casa sempre que possível.',
    pageTitle: 'Geladeira, freezer e lavadora <em>funcionando de novo</em>.',
    pageLede: 'Conserto de geladeiras, freezers, lavadoras e micro-ondas em Blumenau e região.',
  },
  services,
  process: {
    title: 'Do chamado <em>à geladeira gelando</em>.',
    lede: 'Atendimento direto com quem faz o serviço.',
    steps: [
      { t: 'Chame no WhatsApp', d: 'Conte o problema ou mande uma foto. A resposta vem rápido.' },
      { t: 'Combine o horário', d: 'Você recebe o orçamento e marca a visita no melhor horário.' },
      { t: 'Serviço no local', d: 'Conserto feito na sua casa, com explicação do que foi feito.' },
      { t: 'Tudo funcionando', d: 'Teste na sua frente e local limpo no fim do serviço.' },
    ],
  },
  plans: [],
  testimonials: {
    eyebrow: 'Avaliações no Google',
    title: 'Nota <em>5,0</em> em 148 avaliações.',
    lede: 'Trechos reais de clientes, como foram publicados no Google.',
    items: [
      {
        quote:
          'Minha geladeiras apresentou problemas, pesquisei várias empresas e acabei chamando o Fabrício da Refrill por conta das boas avaliações no Google. Foi uma ótima escolha! Consertou ela na minha casa, demonstrou muito conhecimento e ficou 100%.',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote: 'Ótimo atendimento, desde a solicitação de orçamento via whats, agilidade, serviço bem feito, valor justo, super recomendo.',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote: 'Excelente atendimento, honesto, preço justo, foi ágil em resolver o problema do refrigerador. Recomendo os serviços.',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
    ],
  },
  quote: {
    title: 'Peça seu orçamento pelo WhatsApp.',
    lede: `Responda 4 perguntas rápidas. A mensagem chega pronta no WhatsApp da ${SHORT}: é só tocar em enviar.`,
    checks: ['Sem compromisso', 'Conserto na sua casa', 'Seg a sex, das 8h às 18h'],
    assure: 'Nada é enviado sem você tocar em enviar no WhatsApp.',
    submit: 'Enviar no WhatsApp',
    districtPlaceholder: 'Ex.: Velha',
    phonePlaceholder: '(47) 90000-0000',
  },
  finalCta: { title: 'Sua geladeira gelando, <em>sem sair de casa</em>.', lede: `Chame a ${SHORT} no WhatsApp e receba o seu orçamento.` },
  faq: [
    { q: 'O conserto é feito na minha casa?', a: 'Na maioria dos casos, sim. Chame no WhatsApp com o modelo do aparelho e o problema.' },
    { q: 'Quais aparelhos vocês consertam?', a: 'Geladeiras, freezers, lavadoras, micro-ondas e serviços de refrigeração em geral.' },
    { q: 'Como peço um orçamento?', a: `Pelo WhatsApp ${WHATS} ou pelo formulário desta página.` },
    { q: 'Qual o horário de atendimento?', a: 'De segunda a sexta, das 8h às 18h.' },
  ],
  areas: [
    {
      slug: 'blumenau',
      name: CITY,
      prep: 'em',
      city: CITY,
      neighborhoodsLabel: 'Bairros de Blumenau',
      neighborhoods: ['Centro', 'Velha', 'Velha Central', 'Garcia', 'Vila Nova', 'Victor Konder', 'Ponta Aguda', 'Itoupava Norte', 'Itoupava Seca', 'Itoupava Central', 'Fortaleza', 'Escola Agrícola', 'Água Verde', 'Boa Vista', 'Salto do Norte', 'Salto Weissbach', 'Badenfurt', 'Progresso'],
      nearbyLabel: 'Cidades próximas (confirme pelo WhatsApp)',
      nearby: ['Gaspar', 'Pomerode', 'Indaial'],
      intro: `A ${SHORT} fica na Velha Central e atende ${CITY} e região. Não achou o seu bairro? Chame no WhatsApp e confirme se atendemos o seu endereço.`,
      highlight: `Conserto de geladeiras, freezers e eletrodomésticos em ${REGIAO}.`,
    },
  ],
  areasPage: { title: `Atendemos <em>${CITY} e região</em>.`, lede: 'Não achou o seu bairro? Chame no WhatsApp e confirme se atendemos o seu endereço.' },
  footer: { big: 'Sua geladeira gelando de novo, <em>sem sair de casa</em>.' },
});
