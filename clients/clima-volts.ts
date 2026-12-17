/**
 * Cliente: Clima Volts — Indaial (SC). PRÉVIA DE VENDA.
 *
 * Fonte dos dados: Perfil da Empresa no Google (nota, avaliações, endereço,
 * horário, telefone). Nada aqui foi inventado:
 *  • sem preços (não conhecemos a tabela do cliente);
 *  • depoimentos são trechos reais do Google, sem edição;
 *  • cidades vizinhas aparecem como "confirme pelo WhatsApp".
 */
import { defineClient, type Service } from '../src/config/types';

const NAME = 'Clima Volts';
const CITY = 'Indaial';
const REGIAO = 'Indaial e região';
const WHATS = '(47) 99177-2586';

const services: Service[] = [
  {
    slug: 'instalacao-de-ar-condicionado',
    name: 'Instalação de ar-condicionado',
    short: 'Instalação de split com a parte elétrica dimensionada do jeito certo.',
    keyword: 'Instalação de ar-condicionado',
    metaDescription: `Instalação de ar-condicionado em ${REGIAO} com a ${NAME}: aparelho e parte elétrica feitos pela mesma equipe. Orçamento pelo WhatsApp.`,
    promise: 'Ar-condicionado instalado com a elétrica do jeito certo.',
    icon: 'install',
    faq: [
      { q: 'A parte elétrica entra junto na instalação?', a: `Sim. A ${NAME} trabalha com elétrica e climatização, então o aparelho e a parte elétrica ficam com a mesma equipe.` },
      { q: 'Quantos BTUs eu preciso?', a: 'Use a calculadora de BTUs deste site para ter uma estimativa. Na visita, a equipe confirma o tamanho certo para o seu ambiente.' },
    ],
  },
  {
    slug: 'manutencao-de-ar-condicionado',
    name: 'Manutenção de ar-condicionado',
    short: 'Limpeza, revisão e reparo para o aparelho voltar a gelar.',
    keyword: 'Manutenção de ar-condicionado',
    metaDescription: `Manutenção, limpeza e reparo de ar-condicionado em ${REGIAO} com a ${NAME}. Atendimento residencial, comercial e industrial.`,
    promise: 'Seu ar-condicionado gelando de novo.',
    icon: 'sparkle',
    signs: ['Está gelando menos', 'Pingando água', 'Cheiro de mofo ao ligar', 'Barulho diferente', 'Desarma o disjuntor'],
    faq: [
      { q: 'De quanto em quanto tempo devo limpar o ar-condicionado?', a: 'Em casa, o recomendado é a cada 6 meses. Em comércios e ambientes com muita gente, com mais frequência.' },
      { q: 'Posso mandar foto ou vídeo do problema?', a: `Pode e ajuda bastante. Mande pelo WhatsApp ${WHATS} junto com a marca e o modelo do aparelho.` },
    ],
  },
  {
    slug: 'instalacoes-eletricas',
    name: 'Instalações elétricas',
    short: 'Residencial, comercial e industrial, incluindo subestação de energia e loteamentos.',
    keyword: 'Instalações elétricas',
    metaDescription: `Instalações elétricas residenciais, comerciais e industriais em ${REGIAO}, incluindo subestação de energia e loteamentos. ${NAME}, orçamento pelo WhatsApp.`,
    promise: 'Elétrica em dia, da casa à indústria.',
    icon: 'bolt',
    faq: [
      { q: 'Vocês atendem empresas e indústrias?', a: 'Sim, atendemos residências, comércios e indústrias, incluindo subestação de energia e loteamentos.' },
    ],
  },
  {
    slug: 'laudos-e-orcamentos',
    name: 'Laudos e orçamentos',
    short: 'Laudos técnicos e orçamentos para obras e empresas.',
    keyword: 'Laudos técnicos elétricos',
    metaDescription: `Laudos técnicos e orçamentos de elétrica e climatização em ${REGIAO} com a ${NAME}. Chame no WhatsApp e conte o que precisa.`,
    promise: 'Laudo e orçamento para a sua obra ou empresa.',
    icon: 'doc',
    faq: [
      { q: 'Vocês emitem laudos?', a: 'Sim, fazemos orçamentos e laudos. Chame no WhatsApp e conte o que precisa.' },
    ],
  },
];

export default defineClient({
  id: 'clima-volts',
  preview: { by: 'Coolmeia' },
  leadMode: 'whatsapp',
  showPrices: false,
  features: { thermostat: true, calculator: true, compare: false, guarantee: false, plans: false, blog: false },
  brand: {
    name: NAME,
    fullName: NAME,
    tagline: 'Elétrica e climatização em Indaial e região.',
    titleSuffix: NAME,
    logoWord: 'climavolts',
    about: 'Ar-condicionado e instalações elétricas para casas, comércios e indústrias em Indaial e região.',
  },
  contact: {
    phoneDisplay: WHATS,
    phoneE164: '+5547991772586',
    whatsappE164: '5547991772586',
    whatsappDisplay: WHATS,
    address: { street: 'R. Sete de Setembro, 14', district: 'Carijós', city: CITY, state: 'SC', country: 'BR' },
    hours: [
      { days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], opens: '07:30', closes: '18:00', label: 'Seg a sex · 7h30 às 18h' },
      { days: ['Sa'], opens: '07:30', closes: '12:00', label: 'Sáb · 7h30 às 12h' },
    ],
    social: {},
  },
  proof: { googleRating: 5, googleReviews: 166, emitRatingSchema: false },
  seo: {
    region: REGIAO,
    home: {
      title: `Ar-condicionado e elétrica em ${REGIAO} | ${NAME}`,
      description: `Instalação e manutenção de ar-condicionado e instalações elétricas residenciais, comerciais e industriais em ${REGIAO}. Nota 5,0 no Google.`,
    },
    servicesPage: {
      title: `Serviços de climatização e elétrica em ${REGIAO}`,
      description: `Instalação e manutenção de ar-condicionado, instalações elétricas, laudos e orçamentos em ${REGIAO} com a ${NAME}.`,
    },
    areasPage: {
      title: `Área atendida — ${NAME} em ${CITY} e região`,
      description: `A ${NAME} atende ${CITY} e região. Veja as cidades próximas e confirme o seu endereço pelo WhatsApp.`,
    },
    knowsAbout: ['Ar-condicionado split', 'Instalação de ar-condicionado', 'Instalações elétricas', 'Subestação de energia', 'Laudos técnicos'],
  },
  hero: {
    kicker: `Ar-condicionado e elétrica em ${REGIAO}`,
    title: ['Climatização e elétrica ', 'num só lugar', ', em Indaial.'],
    lede: 'Ar-condicionado e instalações elétricas para casas, comércios e indústrias. Orçamentos, laudos e atendimento direto pelo WhatsApp.',
    cta: 'Pedir orçamento',
    proof: [
      { icon: 'star', strong: '5,0', text: 'no Google · 166 avaliações' },
      { icon: 'building', text: 'Residencial, comercial e industrial' },
      { icon: 'doc', text: 'Orçamentos e laudos' },
    ],
    device: {
      mode: 'Ambiente climatizado',
      outLabel: `Lá fora em ${CITY}`,
      outValue: '34°',
      tempFrom: 34,
      temp: 22,
      unit: '°C',
      caption: 'Ar gelando, elétrica em dia.',
      feats: [
        { icon: 'bolt', text: 'Elétrica em dia' },
        { icon: 'star', text: '5,0 no Google' },
        { icon: 'snow', text: 'Climatização' },
      ],
    },
  },
  // ⚠️ Confirmar com o cliente quais marcas ele instala e faz manutenção.
  brandsStrip: {
    label: 'Instalação e manutenção das principais marcas',
    list: ['LG', 'Samsung', 'Midea', 'Gree', 'Daikin', 'Elgin', 'Carrier', 'Springer', 'Consul', 'Electrolux', 'Fujitsu', 'Philco', 'TCL', 'Agratto'],
  },
  stats: {
    manifesto: `Nota 5,0 em 166 avaliações. Os clientes da ${NAME} falam de <em>profissionalismo</em>, <em>rapidez para achar soluções</em> e <em>honestidade</em> do começo ao fim.`,
    items: [
      { value: 5, decimals: 1, suffix: '★', label: 'nota no Google' },
      { value: 166, label: 'avaliações de clientes' },
      { value: 'Elétrica', label: 'e climatização' },
      { value: REGIAO, label: 'onde atendemos' },
    ],
  },
  servicesSection: {
    title: 'Do ar-condicionado à instalação elétrica completa.',
    lede: 'Uma equipe só para climatizar e deixar a parte elétrica em ordem, sem você precisar chamar duas empresas.',
    pageTitle: 'Climatização e elétrica, <em>com uma só equipe</em>.',
    pageLede: 'Ar-condicionado, instalações elétricas, laudos e orçamentos em Indaial e região.',
  },
  services,
  process: {
    title: 'Do primeiro contato <em>ao serviço pronto</em>.',
    lede: 'Atendimento direto pelo WhatsApp, com orçamento antes do serviço.',
    steps: [
      { t: 'Chame no WhatsApp', d: 'Conte o problema ou mande uma foto. A resposta vem rápido.' },
      { t: 'Combine o horário', d: 'Você recebe o orçamento e marca a visita no melhor horário.' },
      { t: 'Serviço no local', d: 'Equipe profissional, com instalação feita com qualidade e eficiência.' },
      { t: 'Tudo funcionando', d: 'Teste na sua frente e local limpo no fim do serviço.' },
    ],
  },
  calculator: { serviceSlug: 'instalacao-de-ar-condicionado' },
  plans: [],
  testimonials: {
    eyebrow: 'Avaliações no Google',
    title: 'Nota <em>5,0</em> em 166 avaliações.',
    lede: 'Trechos reais de clientes, como foram publicados no Google.',
    items: [
      {
        quote:
          'Serviço de excelência! Pode contratar com total confiança. A equipe demonstra profissionalismo em todas as etapas do processo, desde o primeiro atendimento até a instalação final.',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote: 'Ótimo atendimento e prestação de serviços! Muito rápido em achar soluções e muito profissionalismo. Recomendo',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote: 'O proprietário da empresa é uma pessoa honesta, simpática e muito competente! Recomendo!',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
    ],
  },
  quote: {
    title: 'Peça seu orçamento pelo WhatsApp.',
    lede: `Responda 4 perguntas rápidas. A mensagem chega pronta no WhatsApp da ${NAME}: é só tocar em enviar.`,
    checks: ['Sem compromisso', 'Residencial, comercial e industrial', 'Seg a sex 7h30–18h · Sáb 7h30–12h'],
    assure: 'Nada é enviado sem você tocar em enviar no WhatsApp.',
    submit: 'Enviar no WhatsApp',
    districtPlaceholder: 'Ex.: Carijós',
    phonePlaceholder: '(47) 90000-0000',
  },
  finalCta: { title: 'Climatização e elétrica <em>num só lugar</em>.', lede: `Chame a ${NAME} no WhatsApp e receba o seu orçamento.` },
  faq: [
    { q: 'Vocês fazem a parte elétrica junto com o ar-condicionado?', a: `Sim. A ${NAME} trabalha com elétrica e climatização, então a instalação do aparelho e a parte elétrica ficam com a mesma equipe.` },
    { q: 'Atendem empresas e indústrias?', a: 'Sim, atendemos residências, comércios e indústrias, incluindo subestação de energia e loteamentos.' },
    { q: 'Vocês emitem laudos?', a: 'Sim, fazemos orçamentos e laudos. Chame no WhatsApp e conte o que precisa.' },
    { q: 'Qual o horário de atendimento?', a: 'De segunda a sexta, das 7h30 às 18h, e aos sábados, das 7h30 às 12h.' },
  ],
  areas: [
    {
      slug: 'indaial',
      name: CITY,
      prep: 'em',
      city: CITY,
      neighborhoods: [],
      nearbyLabel: 'Cidades próximas (confirme pelo WhatsApp)',
      nearby: ['Timbó', 'Pomerode', 'Blumenau', 'Ascurra', 'Rodeio'],
      intro: `A ${NAME} fica no Carijós, em ${CITY}, e atende ${REGIAO}. Atendimento residencial, comercial e industrial: chame no WhatsApp para confirmar o seu endereço.`,
      highlight: `Ar-condicionado e instalações elétricas em ${REGIAO}.`,
    },
  ],
  areasPage: { title: `Atendemos <em>${CITY} e região</em>.`, lede: 'Atendimento residencial, comercial e industrial. Chame no WhatsApp para confirmar o seu endereço.' },
  footer: { big: 'Climatização e elétrica <em>num só lugar</em>.' },
});
