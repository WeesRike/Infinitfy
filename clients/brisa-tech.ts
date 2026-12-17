/**
 * Cliente: Brisa Tech — Rio do Sul (SC). PRÉVIA DE VENDA.
 *
 * Fonte dos dados: Perfil da Empresa no Google (nota, avaliações, endereço,
 * horário, telefone, "Representante autorizado Electrolux"). Nada aqui foi inventado:
 *  • sem preços (não conhecemos a tabela do cliente);
 *  • depoimentos são trechos reais do Google, sem edição;
 *  • cidades vizinhas aparecem como "confirme pelo WhatsApp".
 */
import { defineClient, type Service } from '../src/config/types';

const NAME = 'Brisa Tech';
const CITY = 'Rio do Sul';
const REGIAO = 'Rio do Sul e região';
const WHATS = '(47) 98855-4987';

const services: Service[] = [
  {
    slug: 'ar-condicionado',
    name: 'Ar-condicionado',
    short: 'Instalação, limpeza e manutenção para o aparelho gelar bem e gastar menos.',
    keyword: 'Instalação e manutenção de ar-condicionado',
    metaDescription: `Instalação, limpeza e manutenção de ar-condicionado em ${REGIAO} com a ${NAME}. Orçamento pelo WhatsApp.`,
    promise: 'Ar-condicionado gelando bem e gastando menos.',
    icon: 'snow',
    signs: ['Está gelando menos', 'Pingando água', 'Cheiro de mofo ao ligar', 'Barulho diferente', 'Faz tempo que não limpa'],
    faq: [
      { q: 'De quanto em quanto tempo devo limpar o ar-condicionado?', a: 'Em casa, o recomendado é a cada 6 meses. Em comércios e ambientes com muita gente, com mais frequência.' },
      { q: 'Quantos BTUs eu preciso?', a: 'Use a calculadora de BTUs deste site para ter uma estimativa. Na visita, o técnico confirma o tamanho certo para o seu ambiente.' },
    ],
  },
  {
    slug: 'conserto-de-geladeiras',
    name: 'Geladeiras',
    short: 'Conserto de geladeiras e freezers na sua casa, com as peças certas.',
    keyword: 'Conserto de geladeira',
    metaDescription: `Conserto de geladeiras e freezers em ${REGIAO}, na sua casa. ${NAME}, representante autorizado Electrolux. Chame no WhatsApp.`,
    promise: 'Sua geladeira gelando de novo, sem sair de casa.',
    icon: 'fridge',
    signs: ['Não gela', 'Faz barulho', 'Desliga sozinha', 'Forma gelo demais', 'Vazando água'],
    faq: [
      { q: 'O conserto é feito em casa?', a: 'Na maioria dos casos, sim. O técnico chega com as peças e ferramentas e resolve no local sempre que possível.' },
      { q: 'Posso mandar foto do problema?', a: `Pode e ajuda bastante. Mande pelo WhatsApp ${WHATS} junto com a marca e o modelo do aparelho.` },
    ],
  },
  {
    slug: 'conserto-de-lava-roupas',
    name: 'Lava-roupas',
    short: 'Conserto de máquinas de lavar, sem precisar levar a máquina embora.',
    keyword: 'Conserto de máquina de lavar',
    metaDescription: `Conserto de máquina de lavar roupa em ${REGIAO}, feito na sua casa. ${NAME}, orçamento pelo WhatsApp.`,
    promise: 'Máquina lavando de novo, sem sair da sua casa.',
    icon: 'wash',
    signs: ['Não liga', 'Não centrifuga', 'Vazando água', 'Barulho ao bater', 'Não puxa água'],
    faq: [
      { q: 'Precisam levar a máquina embora?', a: 'Na maioria dos casos o conserto é feito no local, sem precisar levar a máquina.' },
    ],
  },
  {
    slug: 'garantia-electrolux',
    name: 'Garantia Electrolux',
    short: 'Atendimento de garantia como representante autorizado Electrolux.',
    keyword: 'Assistência técnica autorizada Electrolux',
    metaDescription: `Assistência técnica autorizada Electrolux em ${REGIAO}: atendimento de garantia com a ${NAME}. Chame no WhatsApp com o modelo do aparelho.`,
    promise: 'Garantia Electrolux atendida aqui em Rio do Sul.',
    icon: 'shield',
    faq: [
      { q: 'Vocês atendem a garantia da Electrolux?', a: `Sim. A ${NAME} é representante autorizado Electrolux. Chame no WhatsApp com o modelo do aparelho.` },
    ],
  },
];

export default defineClient({
  id: 'brisa-tech',
  preview: { by: 'Coolmeia' },
  leadMode: 'whatsapp',
  showPrices: false,
  features: { thermostat: true, calculator: true, compare: false, guarantee: false, plans: false, blog: false },
  brand: {
    name: NAME,
    fullName: NAME,
    tagline: 'Ar-condicionado e eletrodomésticos em Rio do Sul e região.',
    titleSuffix: NAME,
    logoWord: 'brisatech',
    about: 'Conserto e manutenção de ar-condicionado, geladeiras e lava-roupas em Rio do Sul e região. Representante autorizado Electrolux.',
  },
  contact: {
    phoneDisplay: WHATS,
    phoneE164: '+5547988554987',
    whatsappE164: '5547988554987',
    whatsappDisplay: WHATS,
    address: { street: 'Tv. Heitor Luz, 430', district: 'Centro', city: CITY, state: 'SC', country: 'BR' },
    hours: [{ days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], opens: '08:00', closes: '18:00', label: 'Seg a sex · 8h às 18h' }],
    social: {},
  },
  proof: { googleRating: 4.8, googleReviews: 201, emitRatingSchema: false },
  seo: {
    region: REGIAO,
    home: {
      title: `Conserto de ar-condicionado, geladeira e lava-roupas em ${CITY} | ${NAME}`,
      description: `Conserto e manutenção de ar-condicionado, geladeiras e lava-roupas em ${REGIAO}. Representante autorizado Electrolux, nota 4,8 no Google.`,
    },
    servicesPage: {
      title: `Serviços de ar-condicionado e eletrodomésticos em ${REGIAO}`,
      description: `Ar-condicionado, geladeiras, lava-roupas e garantia Electrolux em ${REGIAO} com a ${NAME}. Orçamento pelo WhatsApp.`,
    },
    areasPage: {
      title: `Área atendida — ${NAME} em ${CITY} e região`,
      description: `A ${NAME} atende ${CITY} e região. Veja as cidades próximas e confirme o seu endereço pelo WhatsApp.`,
    },
    knowsAbout: ['Ar-condicionado', 'Conserto de geladeira', 'Conserto de máquina de lavar', 'Electrolux', 'Assistência técnica'],
  },
  hero: {
    kicker: `Ar-condicionado e eletrodomésticos em ${REGIAO}`,
    title: ['Ar-condicionado e eletrodomésticos ', 'funcionando', ' de novo.'],
    lede: `Conserto e manutenção de ar-condicionado, geladeiras e lava-roupas em ${CITY}. Representante autorizado Electrolux.`,
    cta: 'Pedir orçamento',
    proof: [
      { icon: 'shield', text: 'Representante autorizado Electrolux' },
      { icon: 'star', strong: '4,8', text: 'no Google · 201 avaliações' },
      { icon: 'pin', text: 'Técnico vai até você' },
    ],
    device: {
      mode: 'Sala de estar · modo frio',
      outLabel: `Lá fora em ${CITY}`,
      outValue: '33°',
      tempFrom: 33,
      temp: 22,
      unit: '°C',
      caption: 'Aparelho gelando, conta sob controle.',
      feats: [
        { icon: 'shield', text: 'Autorizado Electrolux' },
        { icon: 'star', text: '4,8 no Google' },
        { icon: 'wrench', text: 'Conserto no local' },
      ],
    },
  },
  // ⚠️ Só a Electrolux (representante autorizado) é verificada. Confirmar com o cliente as outras marcas.
  brandsStrip: {
    highlight: 'Representante autorizado Electrolux',
    label: 'Conserto e manutenção das principais marcas',
    list: ['Electrolux', 'Brastemp', 'Consul', 'LG', 'Samsung', 'Midea', 'Philco', 'Panasonic', 'Gree', 'Springer', 'Elgin', 'Continental'],
  },
  stats: {
    manifesto: `Nota 4,8 em 201 avaliações. Os clientes da ${NAME} falam de <em>técnico atencioso</em>, <em>agendamento cumprido</em> e <em>problema resolvido no mesmo dia</em>.`,
    items: [
      { value: 4.8, decimals: 1, suffix: '★', label: 'nota no Google' },
      { value: 201, label: 'avaliações de clientes' },
      { value: 'Electrolux', label: 'representante autorizado' },
      { value: REGIAO, label: 'onde atendemos' },
    ],
  },
  servicesSection: {
    title: 'Conserto e manutenção sem complicação.',
    lede: 'Fale pelo WhatsApp, agende a visita e resolva o problema, muitas vezes no mesmo dia.',
    pageTitle: 'Ar-condicionado e eletrodomésticos, <em>com uma só equipe</em>.',
    pageLede: 'Ar-condicionado, geladeiras, lava-roupas e garantia Electrolux em Rio do Sul e região.',
  },
  services,
  process: {
    title: 'Do chamado <em>ao aparelho funcionando</em>.',
    lede: 'Agendamento simples e técnico que chega com as peças e ferramentas.',
    steps: [
      { t: 'Chame no WhatsApp', d: 'Conte o problema ou mande uma foto. A resposta vem rápido.' },
      { t: 'Combine o horário', d: 'Você recebe o orçamento e marca a visita no melhor horário.' },
      { t: 'Serviço no local', d: 'O técnico chega com as peças e ferramentas e resolve no local sempre que possível.' },
      { t: 'Tudo funcionando', d: 'Teste na sua frente e local limpo no fim do serviço.' },
    ],
  },
  calculator: { serviceSlug: 'ar-condicionado' },
  plans: [],
  testimonials: {
    eyebrow: 'Avaliações no Google',
    title: 'Nota <em>4,8</em> em 201 avaliações.',
    lede: 'Trechos reais de clientes, como foram publicados no Google.',
    items: [
      {
        quote:
          'Atendimento de alta qualidade! Profissional capacitado e ágil... Precisei para um concerto de geladeira o técnico já veio com todas às peças e ferramentas e resolveu o problema!',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote:
          'Muito satisfeita com o atendimento. Cumpriram o agendamento, o técnico foi muito atencioso e resolveu o problema no mesmo dia, sem precisar levar a máquina. Serviço rápido e eficiente.',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote:
          'Acionamos a garantia da Electrolux para conserto de nossa geladeira e tivemos um bom retorno da assistência. O técnico foi muito atencioso e prático, estamos com a geladeira nova em folha, funcionando a todo vapor!!',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
    ],
  },
  quote: {
    title: 'Peça seu orçamento pelo WhatsApp.',
    lede: `Responda 4 perguntas rápidas. A mensagem chega pronta no WhatsApp da ${NAME}: é só tocar em enviar.`,
    checks: ['Sem compromisso', 'Técnico vai até você', 'Seg a sex, das 8h às 18h'],
    assure: 'Nada é enviado sem você tocar em enviar no WhatsApp.',
    submit: 'Enviar no WhatsApp',
    districtPlaceholder: 'Ex.: Centro',
    phonePlaceholder: '(47) 90000-0000',
  },
  finalCta: { title: 'Seu aparelho <em>funcionando de novo</em>.', lede: `Chame a ${NAME} no WhatsApp e receba o seu orçamento.` },
  faq: [
    { q: 'Vocês atendem a garantia da Electrolux?', a: `Sim. A ${NAME} é representante autorizado Electrolux. Chame no WhatsApp com o modelo do aparelho.` },
    { q: 'Precisam levar o aparelho embora?', a: 'Na maioria dos casos o conserto é feito no local, sem precisar levar a máquina.' },
    { q: 'Quais aparelhos vocês consertam?', a: 'Ar-condicionado, geladeiras, freezers e lava-roupas.' },
    { q: 'Qual o horário de atendimento?', a: 'De segunda a sexta, das 8h às 18h.' },
  ],
  areas: [
    {
      slug: 'rio-do-sul',
      name: CITY,
      prep: 'em',
      city: CITY,
      neighborhoods: [],
      nearbyLabel: 'Cidades próximas (confirme pelo WhatsApp)',
      nearby: ['Lontras', 'Aurora', 'Agronômica', 'Laurentino', 'Ibirama'],
      intro: `A ${NAME} fica no Centro de ${CITY} e atende ${REGIAO}. Chame no WhatsApp para confirmar o atendimento no seu endereço.`,
      highlight: `Ar-condicionado, geladeiras e lava-roupas em ${REGIAO}.`,
    },
  ],
  areasPage: { title: `Atendemos <em>${CITY} e região</em>.`, lede: 'Chame no WhatsApp para confirmar o atendimento no seu endereço.' },
  footer: { big: 'Ar-condicionado e eletrodomésticos <em>funcionando</em> de novo.' },
});
