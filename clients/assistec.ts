/**
 * Cliente: Assistec Refrigeração — Blumenau (SC). PRÉVIA DE VENDA.
 *
 * Fonte dos dados: Perfil da Empresa no Google (nota, avaliações, endereço,
 * horário, telefone). Nada aqui foi inventado:
 *  • sem preços (não conhecemos a tabela do cliente);
 *  • depoimentos são trechos reais do Google, sem edição;
 *  • cidades vizinhas aparecem como "confirme pelo WhatsApp".
 * Empresa de linha branca e comercial: sem termostato e sem calculadora de BTUs.
 */
import { defineClient, type Service } from '../src/config/types';

const NAME = 'Assistec Refrigeração';
const SHORT = 'Assistec';
const CITY = 'Blumenau';
const REGIAO = 'Blumenau e região';
const WHATS = '(47) 99251-5289';

const services: Service[] = [
  {
    slug: 'conserto-de-geladeiras',
    name: 'Geladeiras',
    short: 'Conserto de geladeiras residenciais e comerciais, incluindo troca de placas.',
    keyword: 'Conserto de geladeira',
    metaDescription: `Conserto de geladeiras residenciais e comerciais em ${REGIAO}, incluindo troca de placas. ${SHORT}, nota 4,9 no Google.`,
    promise: 'Geladeira funcionando de novo, com diagnóstico explicado.',
    icon: 'fridge',
    signs: ['Não gela', 'Placa queimada', 'Desliga sozinha', 'Faz barulho', 'Vazando água'],
    faq: [
      { q: 'Vocês trocam a placa da geladeira?', a: 'Sim. Em alguns casos, como troca de placa, a peça é buscada e instalada no mesmo atendimento.' },
      { q: 'Posso mandar foto do problema?', a: `Pode e ajuda bastante. Mande pelo WhatsApp ${WHATS} junto com a marca e o modelo do aparelho.` },
    ],
  },
  {
    slug: 'conserto-de-freezers-e-cervejeiras',
    name: 'Freezers e cervejeiras',
    short: 'Freezer que não gela ou cervejeira com defeito, resolvido no local.',
    keyword: 'Conserto de freezer e cervejeira',
    metaDescription: `Conserto de freezers e cervejeiras em ${REGIAO} com a ${SHORT}. Atendimento no local, orçamento pelo WhatsApp.`,
    promise: 'Freezer e cervejeira gelando de novo.',
    icon: 'snow',
    signs: ['Não congela', 'Cervejeira não gela', 'Motor não desliga', 'Gelo acumulando', 'Barulho diferente'],
  },
  {
    slug: 'conserto-de-maquinas-de-lavar',
    name: 'Máquinas de lavar',
    short: 'Conserto de máquinas de lavar roupa.',
    keyword: 'Conserto de máquina de lavar',
    metaDescription: `Conserto de máquina de lavar roupa em ${REGIAO} com a ${SHORT}. Orçamento pelo WhatsApp.`,
    promise: 'Máquina lavando de novo.',
    icon: 'wash',
    signs: ['Não liga', 'Não centrifuga', 'Vazando água', 'Barulho ao bater', 'Não puxa água'],
  },
  {
    slug: 'refrigeracao-comercial',
    name: 'Linha comercial',
    short: 'Equipamentos de refrigeração para comércios e restaurantes.',
    keyword: 'Refrigeração comercial',
    metaDescription: `Conserto de equipamentos de refrigeração comercial em ${REGIAO}: comércios e restaurantes. ${SHORT}, chame no WhatsApp.`,
    promise: 'Refrigeração do seu comércio funcionando.',
    icon: 'store',
    faq: [
      { q: 'Vocês atendem comércios?', a: 'Sim, atendemos a linha branca residencial e a linha comercial.' },
    ],
  },
];

export default defineClient({
  id: 'assistec',
  preview: { by: 'Coolmeia' },
  leadMode: 'whatsapp',
  showPrices: false,
  features: { thermostat: false, calculator: false, compare: false, guarantee: false, plans: false, blog: false },
  brand: {
    name: NAME,
    fullName: NAME,
    tagline: 'Assistência técnica de refrigeração em Blumenau e região.',
    titleSuffix: SHORT,
    logoWord: 'assistec',
    about: 'Assistência técnica de geladeiras, freezers e máquinas de lavar, da linha residencial à comercial, em Blumenau e região.',
  },
  contact: {
    phoneDisplay: WHATS,
    phoneE164: '+5547992515289',
    whatsappE164: '5547992515289',
    whatsappDisplay: WHATS,
    address: { street: 'R. Horácio João Mensor, 88', district: 'Itoupava Central', city: CITY, state: 'SC', country: 'BR' },
    hours: [{ days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], opens: '07:00', closes: '18:00', label: 'Seg a sex · 7h às 18h' }],
    social: {},
  },
  proof: { googleRating: 4.9, googleReviews: 101, emitRatingSchema: false },
  seo: {
    region: REGIAO,
    home: {
      title: `Assistência técnica de geladeira e freezer em ${REGIAO} | ${SHORT}`,
      description: `Conserto de geladeiras, freezers, cervejeiras e máquinas de lavar em ${REGIAO}, residencial e comercial. Nota 4,9 no Google.`,
    },
    servicesPage: {
      title: `Assistência técnica de refrigeração em ${REGIAO}`,
      description: `Geladeiras, freezers, cervejeiras, máquinas de lavar e linha comercial em ${REGIAO} com a ${SHORT}. Orçamento pelo WhatsApp.`,
    },
    areasPage: {
      title: `Área atendida — ${SHORT} em ${CITY} e região`,
      description: `A ${SHORT} atende ${CITY} e região. Veja os bairros e as cidades próximas e confirme o seu endereço pelo WhatsApp.`,
    },
    knowsAbout: ['Conserto de geladeira', 'Conserto de freezer', 'Conserto de cervejeira', 'Conserto de máquina de lavar', 'Refrigeração comercial'],
  },
  hero: {
    kicker: `Assistência técnica de refrigeração em ${REGIAO}`,
    title: ['Assistência técnica ', 'rápida e honesta', ' em Blumenau.'],
    lede: 'Geladeiras, freezers e máquinas de lavar, da linha residencial à comercial. Atendimento do Edilson e equipe, com alternativas para o conserto caber no seu bolso.',
    cta: 'Pedir orçamento',
    proof: [
      { icon: 'star', strong: '4,9', text: 'no Google · 101 avaliações' },
      { icon: 'store', text: 'Linha branca e comercial' },
      { icon: 'phone', text: 'Atendimento pelo WhatsApp' },
    ],
    device: {
      mode: 'Freezer de volta',
      outLabel: 'Avaliação no Google',
      outValue: '4,9★',
      tempFrom: 6,
      temp: -18,
      unit: '°C',
      caption: 'Congelando de novo, sem dor de cabeça.',
      feats: [
        { icon: 'fridge', text: 'Linha branca' },
        { icon: 'store', text: 'Linha comercial' },
        { icon: 'star', text: '4,9 no Google' },
      ],
    },
  },
  // ⚠️ Confirmar com o cliente quais marcas ele conserta.
  brandsStrip: {
    label: 'Conserto das principais marcas',
    list: ['Brastemp', 'Consul', 'Electrolux', 'Continental', 'Panasonic', 'LG', 'Samsung', 'Metalfrio', 'Gelopar', 'Fricon', 'Esmaltec', 'Midea'],
  },
  stats: {
    manifesto: `Nota 4,9 em 101 avaliações. Os clientes da ${SHORT} falam de <em>rapidez</em>, <em>preço justo</em> e <em>explicação que dá para entender</em>.`,
    items: [
      { value: 4.9, decimals: 1, suffix: '★', label: 'nota no Google' },
      { value: 101, label: 'avaliações de clientes' },
      { value: 'Linha branca', label: 'e comercial' },
      { value: REGIAO, label: 'onde atendemos' },
    ],
  },
  servicesSection: {
    title: 'Do freezer que não gela à placa queimada.',
    lede: 'Diagnóstico técnico, explicação clara e alternativas antes de qualquer conserto.',
    pageTitle: 'Refrigeração residencial e comercial, <em>com quem entende</em>.',
    pageLede: 'Geladeiras, freezers, cervejeiras, máquinas de lavar e linha comercial em Blumenau e região.',
  },
  services,
  process: {
    title: 'Do chamado <em>ao aparelho funcionando</em>.',
    lede: 'Atendimento rápido pelo WhatsApp e serviço explicado do começo ao fim.',
    steps: [
      { t: 'Chame no WhatsApp', d: 'Conte o problema ou mande uma foto. A resposta vem rápido.' },
      { t: 'Combine o horário', d: 'Você recebe o orçamento e marca a visita no melhor horário.' },
      { t: 'Serviço no local', d: 'Diagnóstico técnico e conserto feito com rapidez, explicado de um jeito fácil de entender.' },
      { t: 'Tudo funcionando', d: 'Teste na sua frente e local limpo no fim do serviço.' },
    ],
  },
  plans: [],
  testimonials: {
    eyebrow: 'Avaliações no Google',
    title: 'Nota <em>4,9</em> em 101 avaliações.',
    lede: 'Trechos reais de clientes, como foram publicados no Google.',
    items: [
      {
        quote:
          'Recomendo a Assitec, foram rápidos no serviço e extremamente profissionais, queimou a placa da minha geladeira, serviço não demorou 1 hora entre trocar as placas e buscar na assistência. Preço foi muito justo.',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote:
          'Profissionalismo nota 10, precisei com urgência e foi muito prestativo ao atender, atendimento ao cliente top! Serviço de qualidade, explicação sobre o serviço realizado de uma forma que consigamos entender, realiza o serviço e deixa tudo organizado!',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote:
          'Fui muito bem atendida desde o contato pelo WhatsApp até o término do serviço. Prestador do serviço foi atencioso, educado e demonstrou conhecimento técnico.',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
    ],
  },
  quote: {
    title: 'Peça seu orçamento pelo WhatsApp.',
    lede: `Responda 4 perguntas rápidas. A mensagem chega pronta no WhatsApp da ${SHORT}: é só tocar em enviar.`,
    checks: ['Sem compromisso', 'Residencial e comercial', 'Seg a sex, das 7h às 18h'],
    assure: 'Nada é enviado sem você tocar em enviar no WhatsApp.',
    submit: 'Enviar no WhatsApp',
    districtPlaceholder: 'Ex.: Itoupava Central',
    phonePlaceholder: '(47) 90000-0000',
  },
  finalCta: { title: 'Assistência técnica <em>rápida e honesta</em>.', lede: `Chame a ${SHORT} no WhatsApp e receba o seu orçamento.` },
  faq: [
    { q: 'Vocês atendem comércios?', a: 'Sim, atendemos a linha branca residencial e a linha comercial.' },
    { q: 'O conserto é feito no local?', a: 'Sempre que possível. Em alguns casos, como troca de placa, a peça é buscada e instalada no mesmo atendimento.' },
    { q: 'Como peço um orçamento?', a: `Pelo WhatsApp ${WHATS} ou pelo formulário desta página.` },
    { q: 'Qual o horário de atendimento?', a: 'De segunda a sexta, das 7h às 18h.' },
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
      intro: `A ${SHORT} fica na Itoupava Central e atende ${CITY} e região. Não achou o seu bairro? Chame no WhatsApp e confirme se atendemos o seu endereço.`,
      highlight: `Assistência técnica de refrigeração residencial e comercial em ${REGIAO}.`,
    },
  ],
  areasPage: { title: `Atendemos <em>${CITY} e região</em>.`, lede: 'Não achou o seu bairro? Chame no WhatsApp e confirme se atendemos o seu endereço.' },
  footer: { big: 'Assistência técnica <em>rápida e honesta</em> em Blumenau.' },
});
