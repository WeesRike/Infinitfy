/**
 * Cliente: Marvifrio Assistência Técnica Especializada — Blumenau (SC). PRÉVIA DE VENDA.
 *
 * Fonte dos dados: Perfil da Empresa no Google (nota, avaliações, endereço,
 * horário, telefone, categoria) e cadastro do CNPJ. Serviços tirados do perfil e
 * do que os clientes contam nas avaliações. Nada aqui foi inventado:
 *  • sem preços (não conhecemos a tabela do cliente);
 *  • depoimentos são trechos reais do Google, sem edição;
 *  • cidades vizinhas aparecem como "confirme pelo WhatsApp".
 */
import { defineClient, type Service } from '../src/config/types';

const NAME = 'Marvifrio';
const CITY = 'Blumenau';
const REGIAO = 'Blumenau e região';
const WHATS = '(47) 99218-3511';
const MAPS = 'https://www.google.com/maps/place/?q=place_id:ChIJfafwXAUb35QRJ78VH5h1qJY';

const services: Service[] = [
  {
    slug: 'manutencao-e-limpeza-de-ar-condicionado',
    name: 'Ar-condicionado',
    short: 'Manutenção, limpeza e medição de gás, inclusive de aparelhos portáteis.',
    keyword: 'Manutenção e limpeza de ar-condicionado',
    metaDescription: `Manutenção, limpeza e medição de gás de ar-condicionado em ${REGIAO}, inclusive portáteis. ${NAME}, nota 4,8 no Google. Orçamento pelo WhatsApp.`,
    promise: 'Diagnóstico certo antes de qualquer conserto.',
    icon: 'sparkle',
    signs: ['Não gela como antes', 'Pingando água', 'Cheiro de mofo ao ligar', 'Barulho diferente', 'Faz tempo que não limpa'],
    faq: [
      { q: 'Vocês medem o gás do ar-condicionado?', a: 'Sim. Na visita técnica a equipe faz as medições necessárias, inclusive do gás, para descobrir o que o aparelho precisa de verdade.' },
      { q: 'Atendem ar-condicionado portátil?', a: 'Sim, a Marvifrio faz manutenção e limpeza também de aparelhos portáteis.' },
      { q: 'De quanto em quanto tempo devo limpar o ar-condicionado?', a: 'Em casa, o recomendado é a cada 6 meses. Em comércios e ambientes com muita gente, com mais frequência.' },
    ],
  },
  {
    slug: 'conserto-de-geladeiras',
    name: 'Geladeiras',
    short: 'Conserto de geladeiras com diagnóstico técnico e explicação clara.',
    keyword: 'Conserto de geladeira',
    metaDescription: `Conserto de geladeira em ${REGIAO} com a ${NAME}: assistência técnica especializada, nota 4,8 no Google. Chame no WhatsApp.`,
    promise: 'Sua geladeira gelando de novo.',
    icon: 'fridge',
    signs: ['Não gela', 'Faz barulho', 'Desliga sozinha', 'Forma gelo demais', 'Vazando água'],
    faq: [
      { q: 'Posso mandar foto do problema?', a: `Pode e ajuda bastante. Mande pelo WhatsApp ${WHATS} junto com a marca e o modelo da geladeira.` },
    ],
  },
  {
    slug: 'conserto-de-lava-e-seca',
    name: 'Lava e seca',
    short: 'Conserto de lava e seca e máquinas de lavar.',
    keyword: 'Conserto de lava e seca',
    metaDescription: `Conserto de lava e seca e máquinas de lavar em ${REGIAO} com a ${NAME}. Orçamento pelo WhatsApp.`,
    promise: 'Lava e seca funcionando de novo.',
    icon: 'wash',
    signs: ['Não liga', 'Não seca', 'Não centrifuga', 'Vazando água', 'Barulho ao bater'],
  },
  {
    slug: 'venda-de-ar-condicionado',
    name: 'Venda de aparelhos',
    short: 'Ar-condicionado novo, do tamanho certo para o seu ambiente.',
    keyword: 'Venda de ar-condicionado',
    metaDescription: `Compre ar-condicionado em ${REGIAO} com a ${NAME}. Use a calculadora de BTUs e peça o orçamento pelo WhatsApp.`,
    promise: 'Aparelho novo, do tamanho certo.',
    icon: 'snow',
    faq: [
      { q: 'Como sei qual aparelho comprar?', a: 'Comece pela calculadora de BTUs deste site e mande o resultado no WhatsApp. A equipe indica o aparelho e passa o orçamento.' },
    ],
  },
];

export default defineClient({
  id: 'marvifrio',
  preview: { by: 'Coolmeia' },
  leadMode: 'whatsapp',
  showPrices: false,
  features: { thermostat: true, calculator: true, compare: false, guarantee: false, plans: false, blog: false },
  brand: {
    name: NAME,
    fullName: 'Marvifrio Assistência Técnica Especializada',
    tagline: 'Ar-condicionado e eletrodomésticos em Blumenau e região.',
    titleSuffix: NAME,
    logoWord: 'marvifrio',
    about: 'Assistência técnica especializada em ar-condicionado, geladeiras e lava e seca em Blumenau e região.',
  },
  contact: {
    phoneDisplay: WHATS,
    phoneE164: '+5547992183511',
    whatsappE164: '5547992183511',
    whatsappDisplay: WHATS,
    address: { street: 'R. José Reuter, 1356 (fundos)', district: 'Velha', city: CITY, state: 'SC', postalCode: '89046-000', country: 'BR' },
    hours: [{ days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], opens: '08:00', closes: '17:00', label: 'Seg a sex · 8h às 17h' }],
    social: { google: MAPS },
  },
  proof: { googleRating: 4.8, googleReviews: 107, emitRatingSchema: false },
  seo: {
    region: REGIAO,
    home: {
      title: `Ar-condicionado, geladeira e lava e seca em ${REGIAO} | ${NAME}`,
      description: `Manutenção, limpeza e medição de gás de ar-condicionado, conserto de geladeiras e lava e seca em ${REGIAO}. Nota 4,8 no Google em 107 avaliações.`,
    },
    servicesPage: {
      title: `Assistência técnica de ar-condicionado e eletrodomésticos em ${REGIAO}`,
      description: `Ar-condicionado, geladeiras, lava e seca e venda de aparelhos em ${REGIAO} com a ${NAME}. Orçamento pelo WhatsApp.`,
    },
    areasPage: {
      title: `Área atendida — ${NAME} em ${CITY} e região`,
      description: `A ${NAME} atende ${CITY} e região. Veja os bairros e as cidades próximas e confirme o seu endereço pelo WhatsApp.`,
    },
    knowsAbout: ['Manutenção de ar-condicionado', 'Limpeza de ar-condicionado', 'Carga de gás', 'Conserto de geladeira', 'Conserto de lava e seca'],
  },
  hero: {
    kicker: `Ar-condicionado e eletrodomésticos em ${REGIAO}`,
    title: ['Ar-condicionado e eletrodomésticos com ', 'diagnóstico certo', '.'],
    lede: `Manutenção, limpeza e medição de gás de ar-condicionado, conserto de geladeiras e lava e seca em ${REGIAO}. Nota 4,8 no Google em 107 avaliações.`,
    cta: 'Pedir orçamento',
    proof: [
      { icon: 'star', strong: '4,8', text: 'no Google · 107 avaliações' },
      { icon: 'snow', text: 'Ar-condicionado e linha branca' },
      { icon: 'clock', text: 'Seg a sex, 8h às 17h' },
    ],
    device: {
      mode: 'Sala de estar · modo frio',
      outLabel: `Lá fora em ${CITY}`,
      outValue: '34°',
      tempFrom: 34,
      temp: 22,
      unit: '°C',
      caption: 'Medido, limpo e gelando de novo.',
      feats: [
        { icon: 'ruler', text: 'Medição de gás' },
        { icon: 'star', text: '4,8 no Google' },
        { icon: 'fridge', text: 'Linha branca' },
      ],
    },
  },
  // ⚠️ Confirmar com o cliente quais marcas ele atende.
  brandsStrip: {
    label: 'Atendemos as principais marcas',
    list: ['LG', 'Samsung', 'Midea', 'Gree', 'Elgin', 'Springer', 'Consul', 'Brastemp', 'Electrolux', 'Philco', 'Daikin', 'TCL'],
  },
  stats: {
    manifesto: `Nota 4,8 em 107 avaliações. Os clientes da ${NAME} falam de <em>diagnóstico honesto</em>, <em>pontualidade</em> e <em>organização</em> do começo ao fim.`,
    items: [
      { value: 4.8, decimals: 1, suffix: '★', label: 'nota no Google' },
      { value: 107, label: 'avaliações de clientes' },
      { value: 'Ar e linha branca', label: 'num só lugar' },
      { value: REGIAO, label: 'onde atendemos' },
    ],
  },
  servicesSection: {
    title: 'Do ar que parou de gelar à lava e seca parada.',
    lede: 'Visita técnica com medição antes do conserto: você paga só pelo que o aparelho precisa.',
    pageTitle: 'Ar-condicionado e linha branca, <em>com uma só equipe</em>.',
    pageLede: 'Manutenção e limpeza de ar-condicionado, geladeiras, lava e seca e venda de aparelhos em Blumenau e região.',
  },
  services,
  process: {
    title: 'Do chamado <em>ao aparelho funcionando</em>.',
    lede: 'Atendimento pelo WhatsApp e visita técnica com diagnóstico antes do serviço.',
    steps: [
      { t: 'Chame no WhatsApp', d: 'Conte o problema ou mande uma foto. A resposta vem rápido.' },
      { t: 'Combine a visita', d: 'Você recebe o orçamento e marca a visita técnica no melhor horário.' },
      { t: 'Diagnóstico no local', d: 'Medições feitas na hora, inclusive do gás, para resolver o problema certo.' },
      { t: 'Tudo funcionando', d: 'Teste na sua frente e local organizado no fim do serviço.' },
    ],
  },
  calculator: { serviceSlug: 'venda-de-ar-condicionado' },
  plans: [],
  testimonials: {
    eyebrow: 'Avaliações no Google',
    title: 'Nota <em>4,8</em> em 107 avaliações.',
    lede: 'Trechos reais de clientes, como foram publicados no Google.',
    linkLabel: 'Ver todas no Google',
    items: [
      {
        quote:
          'Pedi uma visita técnica para avaliar meu AC que parecia não gelar mais como quando comprei. Fizeram as medições necessárias, inclusive do gás mas no fim era apenas uma limpeza que foi feita na hora e de forma muito profissional. Recomendo demais!',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote:
          'Nunca estive tão satisfeito com uma empresa como estou com a Marvifrio. Ótimos profissionais, atendimento de excelente qualidade e serviço impecável. Parabéns à equipe!',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote: 'Prestaram um ótimo serviço, tanto da lava e seca como no ar condicionado. Organizados, pontuais e eficientes. Ficamos muito satisfeitos.',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
    ],
  },
  quote: {
    title: 'Peça seu orçamento pelo WhatsApp.',
    lede: `Responda 4 perguntas rápidas. A mensagem chega pronta no WhatsApp da ${NAME}: é só tocar em enviar.`,
    checks: ['Sem compromisso', 'Ar-condicionado e linha branca', 'Seg a sex, das 8h às 17h'],
    assure: 'Nada é enviado sem você tocar em enviar no WhatsApp.',
    submit: 'Enviar no WhatsApp',
    districtPlaceholder: 'Ex.: Velha',
    phonePlaceholder: '(47) 90000-0000',
  },
  finalCta: { title: 'Diagnóstico certo, <em>aparelho funcionando</em>.', lede: `Chame a ${NAME} no WhatsApp e receba o seu orçamento.` },
  faq: [
    { q: 'Vocês medem o gás do ar-condicionado?', a: 'Sim. Na visita técnica a equipe faz as medições necessárias, inclusive do gás, para descobrir o que o aparelho precisa de verdade.' },
    { q: 'Quais aparelhos vocês atendem?', a: 'Ar-condicionado (inclusive portátil), geladeiras e lava e seca. Também vendemos aparelhos de ar-condicionado.' },
    { q: 'Como peço um orçamento?', a: `Pelo WhatsApp ${WHATS} ou pelo formulário desta página. A mensagem chega pronta para a equipe.` },
    { q: 'Qual o horário de atendimento?', a: 'De segunda a sexta, das 8h às 17h.' },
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
      intro: `A ${NAME} fica na Velha e atende ${CITY} e região. Não achou o seu bairro? Chame no WhatsApp e confirme se atendemos o seu endereço.`,
      highlight: `Ar-condicionado, geladeiras e lava e seca em ${REGIAO}.`,
    },
  ],
  areasPage: { title: `Atendemos <em>${CITY} e região</em>.`, lede: 'Não achou o seu bairro? Chame no WhatsApp e confirme se atendemos o seu endereço.' },
  footer: { big: 'Ar-condicionado e eletrodomésticos com <em>diagnóstico certo</em>.' },
});
