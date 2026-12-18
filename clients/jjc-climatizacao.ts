/**
 * Cliente: JJC Climatização — Blumenau (SC). PRÉVIA DE VENDA.
 *
 * Fonte dos dados: Perfil da Empresa no Google (horário, serviços, sem endereço
 * físico: atende a domicílio) e site atual da empresa, jjcclimatizacao.com.br
 * (264 avaliações e os textos das avaliações do Google, pelo widget Trustindex).
 * Nada aqui foi inventado:
 *  • sem preços e sem nota em número (o site só mostra "EXCELENTE");
 *  • depoimentos são textos reais do Google, sem edição;
 *  • cidades vizinhas aparecem como "confirme pelo WhatsApp".
 */
import { defineClient, type Service } from '../src/config/types';

const NAME = 'JJC Climatização';
const SHORT = 'JJC';
const CITY = 'Blumenau';
const REGIAO = 'Blumenau e região';
const MAPS = 'https://www.google.com/maps/place/?q=place_id:ChIJUfcfA-we35QRkRY_0Krz1q8';

// WhatsApp do site antigo da própria JJC (jjc-climatizacao.ueniweb.com) e do diretório AkiLar. ⚠️ Confirmar no perfil do Google.
const WHATS = '(47) 98903-0063';
const WHATS_E164 = '5547989030063';

const services: Service[] = [
  {
    slug: 'instalacao-de-ar-condicionado',
    name: 'Instalação',
    short: 'Instalação de ar-condicionado split e multi split, com acabamento caprichado.',
    keyword: 'Instalação de ar-condicionado split e multi split',
    metaDescription: `Instalação de ar-condicionado split e multi split em ${REGIAO} com a ${NAME}. Atendimento a domicílio, orçamento pelo WhatsApp.`,
    promise: 'Split ou multi split, instalado do jeito certo.',
    icon: 'install',
    faq: [
      { q: 'Vocês instalam multi split?', a: `Sim. A ${NAME} instala ar-condicionado split e multi split, quando uma só condensadora atende vários ambientes.` },
      { q: 'Quantos BTUs eu preciso?', a: 'Use a calculadora de BTUs deste site para ter uma estimativa. Na visita, a equipe confirma o tamanho certo para cada ambiente.' },
    ],
  },
  {
    slug: 'manutencao-de-ar-condicionado',
    name: 'Manutenção',
    short: 'Manutenção preventiva e corretiva para o aparelho não parar quando você mais precisa.',
    keyword: 'Manutenção preventiva e corretiva de ar-condicionado',
    metaDescription: `Manutenção preventiva e corretiva de ar-condicionado em ${REGIAO} com a ${NAME}. Orçamento pelo WhatsApp.`,
    promise: 'Ar-condicionado funcionando o ano inteiro.',
    icon: 'wrench',
    signs: ['Parou de gelar', 'Está pingando água', 'Barulho diferente', 'Desarma o disjuntor', 'Liga e desliga sozinho'],
  },
  {
    slug: 'higienizacao-de-ar-condicionado',
    name: 'Higienização e limpeza',
    short: 'Limpeza completa para o ar sair limpo e o aparelho gastar menos energia.',
    keyword: 'Higienização de ar-condicionado',
    metaDescription: `Higienização e limpeza de ar-condicionado em ${REGIAO} com a ${NAME}. Ar mais limpo e menos gasto de energia.`,
    promise: 'Ar limpo, sem cheiro de mofo.',
    icon: 'sparkle',
    signs: ['Cheiro de mofo ao ligar', 'Está gelando menos', 'A conta de luz subiu', 'Faz tempo que não limpa'],
    faq: [
      { q: 'De quanto em quanto tempo devo higienizar o ar-condicionado?', a: 'Em casa, o recomendado é a cada 6 meses. Em comércios e ambientes com muita gente, com mais frequência.' },
    ],
  },
  {
    slug: 'recarga-de-gas-de-ar-condicionado',
    name: 'Recarga de gás e peças',
    short: 'Recarga de gás e troca de componentes em geral.',
    keyword: 'Recarga de gás de ar-condicionado',
    metaDescription: `Recarga de gás e troca de componentes de ar-condicionado em ${REGIAO} com a ${NAME}. Chame no WhatsApp.`,
    promise: 'Gás e peças em dia, aparelho gelando de novo.',
    icon: 'snow',
  },
  {
    slug: 'pmoc',
    name: 'PMOC para empresas',
    short: 'PMOC para empresas, comércios, condomínios e órgãos públicos, com laudo e ART.',
    keyword: 'PMOC em Blumenau',
    metaDescription: `Elaboração de PMOC (Plano de Manutenção, Operação e Controle) para empresas em ${REGIAO} com a ${NAME}.`,
    promise: 'Sua empresa com o PMOC em dia.',
    icon: 'clipboard',
    faq: [
      { q: 'O que é o PMOC?', a: 'É o Plano de Manutenção, Operação e Controle: manutenções periódicas com registros técnicos e controle microbiológico, para garantir a qualidade do ar e o bom funcionamento dos aparelhos.' },
      { q: 'Quem a JJC atende com PMOC?', a: 'Empresas, comércios, condomínios e órgãos públicos, com emissão de laudos e ART.' },
    ],
  },
];

export default defineClient({
  id: 'jjc-climatizacao',
  preview: { by: 'Coolmeia' },
  leadMode: 'whatsapp',
  showPrices: false,
  features: { thermostat: true, calculator: true, compare: false, guarantee: false, plans: false, blog: false },
  brand: {
    name: NAME,
    fullName: NAME,
    tagline: 'Ar-condicionado em Blumenau e região, a domicílio.',
    titleSuffix: SHORT,
    logoWord: 'jjc',
    logoImage: { src: '/logos/jjc-climatizacao.webp', width: 1000, height: 365 },
    about: 'Instalação de split e multi split, manutenção, higienização, recarga de gás e PMOC em Blumenau e região, com atendimento a domicílio.',
  },
  contact: {
    phoneDisplay: WHATS,
    phoneE164: WHATS_E164 ? `+${WHATS_E164}` : '',
    whatsappE164: WHATS_E164,
    whatsappDisplay: WHATS,
    address: { city: CITY, state: 'SC', country: 'BR' },
    hours: [
      { days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], opens: '08:00', closes: '18:00', label: 'Seg a sex · 8h às 18h' },
      { days: ['Sa'], opens: '08:00', closes: '12:00', label: 'Sáb · 8h às 12h' },
    ],
    social: { google: MAPS, instagram: 'https://www.instagram.com/jjcclimatizacao/' },
  },
  proof: { googleReviews: 264, emitRatingSchema: false },
  seo: {
    region: REGIAO,
    home: {
      title: `Instalação e manutenção de ar-condicionado em ${REGIAO} | ${SHORT}`,
      description: `Instalação de split e multi split, manutenção, higienização, recarga de gás e PMOC em ${REGIAO}. Atendimento a domicílio.`,
    },
    servicesPage: {
      title: `Serviços de ar-condicionado em ${REGIAO}`,
      description: `Instalação, manutenção, higienização, recarga de gás e PMOC em ${REGIAO} com a ${NAME}. Orçamento pelo WhatsApp.`,
    },
    areasPage: {
      title: `Área atendida — ${NAME} em ${CITY} e região`,
      description: `A ${NAME} atende a domicílio em ${CITY} e região. Confirme o seu endereço pelo WhatsApp.`,
    },
    knowsAbout: ['Instalação de ar-condicionado', 'Multi split', 'Higienização de ar-condicionado', 'Recarga de gás', 'PMOC'],
  },
  hero: {
    kicker: `Ar-condicionado em ${REGIAO}: instalação, manutenção e PMOC`,
    title: ['Split ou multi split, ', 'instalado com capricho', ' na sua casa ou empresa.'],
    lede: `Instalação, manutenção, higienização, recarga de gás e PMOC em ${REGIAO}. A equipe vai até você.`,
    cta: 'Pedir orçamento',
    proof: [
      { icon: 'star', strong: '264', text: 'avaliações no Google' },
      { icon: 'pin', text: 'Atendimento a domicílio' },
      { icon: 'clipboard', text: 'PMOC para empresas' },
    ],
    device: {
      mode: 'Sala de estar · modo frio',
      outLabel: `Lá fora em ${CITY}`,
      outValue: '34°',
      tempFrom: 34,
      temp: 22,
      unit: '°C',
      caption: 'Instalado com capricho, gelando de verdade.',
      feats: [
        { icon: 'install', text: 'Split e multi split' },
        { icon: 'sparkle', text: 'Higienização' },
        { icon: 'clipboard', text: 'PMOC' },
      ],
    },
  },
  // ⚠️ Confirmar com o cliente quais marcas ele instala e faz manutenção.
  brandsStrip: {
    label: 'Instalação e manutenção das principais marcas',
    list: ['LG', 'Samsung', 'Midea', 'Gree', 'Daikin', 'Elgin', 'Carrier', 'Springer', 'Fujitsu', 'TCL', 'Agratto', 'Philco'],
  },
  stats: {
    manifesto: `São 264 avaliações no Google. Os clientes da ${SHORT} falam de <em>atendimento rápido</em>, <em>equipe cuidadosa</em> e <em>acabamento</em> na instalação.`,
    items: [
      { value: 264, label: 'avaliações no Google' },
      { value: 'Multi split', label: 'e split' },
      { value: 'PMOC', label: 'para empresas' },
      { value: REGIAO, label: 'atendimento a domicílio' },
    ],
  },
  servicesSection: {
    title: 'Da instalação nova ao PMOC da sua empresa.',
    lede: 'Fale pelo WhatsApp, receba o orçamento e combine a visita no melhor horário.',
    pageTitle: 'Tudo para o seu ar-condicionado, <em>com uma só equipe</em>.',
    pageLede: 'Instalação, manutenção, higienização, recarga de gás e PMOC em Blumenau e região.',
  },
  services,
  process: {
    title: 'Do primeiro contato <em>ao ar gelando</em>.',
    lede: 'Atendimento pelo WhatsApp e equipe que vai até você.',
    steps: [
      { t: 'Chame no WhatsApp', d: 'Conte o que precisa ou mande uma foto. A resposta vem rápido.' },
      { t: 'Combine o horário', d: 'Você recebe o orçamento e marca a visita no melhor horário.' },
      { t: 'Serviço no local', d: 'A equipe vai até a sua casa ou empresa com o material para o serviço.' },
      { t: 'Tudo funcionando', d: 'Teste na sua frente e local limpo no fim do serviço.' },
    ],
  },
  calculator: { serviceSlug: 'instalacao-de-ar-condicionado' },
  plans: [],
  testimonials: {
    eyebrow: 'Avaliações no Google',
    title: '<em>264</em> avaliações no Google.',
    lede: 'Trechos reais de clientes, como foram publicados no Google.',
    linkLabel: 'Ver todas no Google',
    items: [
      { quote: 'Excelente, usei o serviço de instalação de ar condicionado e recomendo.', name: 'Cliente', context: 'Avaliação no Google' },
      { quote: 'Atendimento rápido, equipe que veio realizar atendimento muito atenciosa, cuidadosa e responsável.', name: 'Cliente', context: 'Avaliação no Google' },
      {
        quote:
          'Profissionais de qualidade, vieram de Blumenau até Floripa instalar 4 máquinas na minha casa, ficou excelente a instalação e acabamento, preço justo, qualidade e confiança, recomendo 100%!!!',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
    ],
  },
  quote: {
    title: 'Peça seu orçamento pelo WhatsApp.',
    lede: `Responda 4 perguntas rápidas. A mensagem chega pronta no WhatsApp da ${SHORT}: é só tocar em enviar.`,
    checks: ['Sem compromisso', 'Atendimento a domicílio', 'Seg a sex 8h–18h · Sáb 8h–12h'],
    assure: 'Nada é enviado sem você tocar em enviar no WhatsApp.',
    submit: 'Enviar no WhatsApp',
    districtPlaceholder: 'Ex.: Garcia',
    phonePlaceholder: '(47) 90000-0000',
  },
  finalCta: { title: 'Ar-condicionado instalado <em>com capricho</em>.', lede: `Chame a ${SHORT} no WhatsApp e receba o seu orçamento.` },
  faq: [
    { q: 'Vocês têm loja ou atendem a domicílio?', a: `A ${NAME} atende a domicílio: a equipe vai até a sua casa ou empresa em ${REGIAO}.` },
    { q: 'Vocês instalam multi split?', a: 'Sim, instalamos ar-condicionado split e multi split.' },
    { q: 'Vocês fazem PMOC para empresas?', a: 'Sim, elaboramos o PMOC (Plano de Manutenção, Operação e Controle) para empresas.' },
    { q: 'Qual o horário de atendimento?', a: 'De segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h.' },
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
      nearby: ['Gaspar', 'Pomerode', 'Indaial', 'Timbó'],
      intro: `A ${NAME} atende a domicílio em ${CITY} e região. Não achou o seu bairro? Chame no WhatsApp e confirme se atendemos o seu endereço.`,
      highlight: `Instalação, manutenção, higienização e PMOC em ${REGIAO}.`,
    },
  ],
  areasPage: { title: `Atendemos <em>${CITY} e região</em>.`, lede: 'Atendimento a domicílio. Chame no WhatsApp e confirme se atendemos o seu endereço.' },
  footer: { big: 'Split ou multi split, <em>instalado com capricho</em>.' },
});
