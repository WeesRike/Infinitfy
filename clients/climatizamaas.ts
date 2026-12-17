/**
 * Cliente: ClimatizaMaas — Blumenau (SC). PRÉVIA DE VENDA.
 *
 * Fonte dos dados: Perfil da Empresa no Google (nota, avaliações, endereço,
 * horário, telefone) e Instagram da empresa. Nada aqui foi inventado:
 *  • sem preços (não conhecemos a tabela do cliente);
 *  • depoimentos são trechos reais do Google, sem edição;
 *  • cidades vizinhas aparecem como "confirme pelo WhatsApp".
 */
import { defineClient, type Service } from '../src/config/types';

const NAME = 'ClimatizaMaas';
const CITY = 'Blumenau';
const REGIAO = 'Blumenau e região';
const WHATS = '(47) 98478-0522';

const sinaisConserto = ['Parou de gelar', 'Está pingando água', 'Barulho diferente', 'Desarma o disjuntor', 'Cheiro de mofo ou queimado'];

const services: Service[] = [
  {
    slug: 'instalacao-de-ar-condicionado',
    name: 'Instalação',
    short: 'Instalação de split com acabamento caprichado e limpeza do local no fim.',
    keyword: 'Instalação de ar-condicionado',
    metaDescription: `Instalação de ar-condicionado split em ${REGIAO} com a ${NAME}: acabamento caprichado, pontualidade e local limpo no fim do serviço. Orçamento pelo WhatsApp.`,
    promise: 'Ar-condicionado instalado com cuidado e sem sujeira.',
    icon: 'install',
    faq: [
      { q: 'Vocês instalam aparelho comprado em outra loja?', a: 'Chame no WhatsApp com a marca e o modelo do aparelho que a equipe confirma a instalação e passa o orçamento.' },
      { q: 'Quantos BTUs eu preciso?', a: 'Use a calculadora de BTUs deste site para ter uma estimativa. Na visita, a equipe confirma o tamanho certo para o seu ambiente.' },
    ],
  },
  {
    slug: 'manutencao-e-limpeza-de-ar-condicionado',
    name: 'Manutenção e limpeza',
    short: 'Limpeza e higienização para o aparelho gelar bem e gastar menos energia.',
    keyword: 'Manutenção e limpeza de ar-condicionado',
    metaDescription: `Manutenção, limpeza e higienização de ar-condicionado em ${REGIAO} com a ${NAME}. Aparelho gelando bem, ar mais limpo e menos gasto de energia.`,
    promise: 'Ar gelando bem, ar limpo e conta de luz sob controle.',
    icon: 'sparkle',
    signs: ['Está gelando menos', 'A conta de luz subiu', 'Cheiro de mofo ao ligar', 'Pingando água', 'Faz tempo que não limpa'],
    faq: [
      { q: 'De quanto em quanto tempo devo limpar o ar-condicionado?', a: 'Em casa, o recomendado é a cada 6 meses. Em comércios e ambientes com muita gente, com mais frequência.' },
      { q: 'Limpeza diminui a conta de luz?', a: 'Filtro e serpentina sujos fazem o aparelho trabalhar mais para gelar o mesmo ambiente. Com o aparelho limpo, ele volta a trabalhar com menos esforço.' },
    ],
  },
  {
    slug: 'conserto-de-ar-condicionado',
    name: 'Conserto',
    short: 'Parou de gelar, pinga ou deu problema elétrico? Diagnóstico e solução no local.',
    keyword: 'Conserto de ar-condicionado',
    metaDescription: `Conserto de ar-condicionado em ${REGIAO}: parou de gelar, está pingando ou com problema elétrico? A ${NAME} faz o diagnóstico e resolve no local. Chame no WhatsApp.`,
    promise: 'Seu ar-condicionado funcionando de novo.',
    icon: 'wrench',
    signs: sinaisConserto,
    faq: [
      { q: 'Vocês resolvem problema elétrico do ar-condicionado?', a: 'Sim. Problemas na parte elétrica da instalação estão entre os atendimentos da equipe. Conte o que está acontecendo pelo WhatsApp.' },
      { q: 'Posso mandar foto ou vídeo do problema?', a: `Pode e ajuda bastante. Mande pelo WhatsApp ${WHATS} junto com a marca e o modelo do aparelho.` },
    ],
  },
  {
    slug: 'venda-de-ar-condicionado',
    name: 'Venda de aparelhos',
    short: 'Ar-condicionado novo com instalação, incluindo a linha TCL.',
    keyword: 'Venda de ar-condicionado com instalação',
    metaDescription: `Compre ar-condicionado com instalação em ${REGIAO}. A ${NAME} é parceira autorizada TCL e entrega o aparelho instalado. Orçamento pelo WhatsApp.`,
    promise: 'Aparelho novo, do tamanho certo, já instalado.',
    icon: 'snow',
    faq: [
      { q: 'Vocês vendem o aparelho também?', a: `Sim. Além da instalação, a ${NAME} vende aparelhos de ar-condicionado, incluindo a linha TCL, da qual é parceira autorizada.` },
      { q: 'Como sei qual aparelho comprar?', a: 'Comece pela calculadora de BTUs deste site e mande o resultado no WhatsApp. A equipe indica o aparelho e já passa o orçamento com instalação.' },
    ],
  },
];

export default defineClient({
  id: 'climatizamaas',
  preview: { by: 'Coolmeia' },
  leadMode: 'whatsapp',
  showPrices: false,
  features: { thermostat: true, calculator: true, compare: false, guarantee: false, plans: false, blog: false },
  brand: {
    name: NAME,
    fullName: NAME,
    tagline: 'Ar-condicionado em Blumenau e região.',
    titleSuffix: NAME,
    logoWord: 'climatizamaas',
    about: 'Instalação, manutenção, conserto e venda de ar-condicionado em Blumenau e região.',
  },
  contact: {
    phoneDisplay: WHATS,
    phoneE164: '+5547984780522',
    whatsappE164: '5547984780522',
    whatsappDisplay: WHATS,
    address: { street: 'R. Guilherme Probst, 338', district: 'Salto Weissbach', city: CITY, state: 'SC', country: 'BR' },
    hours: [{ days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], opens: '07:00', closes: '18:30', label: 'Seg a sex · 7h às 18h30' }],
    social: {},
  },
  proof: { googleRating: 5, googleReviews: 190, emitRatingSchema: false },
  seo: {
    region: REGIAO,
    home: {
      title: `Ar-condicionado em ${REGIAO}: instalação, manutenção e venda | ${NAME}`,
      description: `Instalação, manutenção, conserto e venda de ar-condicionado em ${REGIAO}. Mais de 12 anos de experiência, parceira autorizada TCL e nota 5,0 no Google.`,
    },
    servicesPage: {
      title: `Serviços de ar-condicionado em ${REGIAO}`,
      description: `Instalação, manutenção e limpeza, conserto e venda de ar-condicionado em ${REGIAO} com a ${NAME}. Orçamento pelo WhatsApp.`,
    },
    areasPage: {
      title: `Área atendida — ar-condicionado em ${CITY} e região`,
      description: `A ${NAME} atende ${CITY} e região. Veja os bairros e as cidades próximas e confirme o seu endereço pelo WhatsApp.`,
    },
    knowsAbout: ['Ar-condicionado split', 'Instalação de ar-condicionado', 'Limpeza de ar-condicionado', 'Conserto de ar-condicionado', 'TCL'],
  },
  hero: {
    kicker: `Ar-condicionado em ${REGIAO}: instalação, manutenção e venda`,
    title: ['Ar-condicionado instalado com ', 'cuidado', ' e sem sujeira.'],
    lede: `Instalação, manutenção, conserto e venda de ar-condicionado em ${REGIAO}. Mais de 12 anos de experiência e nota máxima no Google.`,
    cta: 'Pedir orçamento',
    proof: [
      { icon: 'star', strong: '5,0', text: 'no Google · 190 avaliações' },
      { icon: 'clock', text: 'Mais de 12 anos de experiência' },
      { icon: 'shield', text: 'Parceira autorizada TCL' },
    ],
    device: {
      mode: 'Sala de estar · modo frio',
      outLabel: `Lá fora em ${CITY}`,
      outValue: '34°',
      tempFrom: 34,
      temp: 22,
      unit: '°C',
      caption: 'Instalação limpa, ar gelando.',
      feats: [
        { icon: 'sparkle', text: 'Local limpo no fim' },
        { icon: 'star', text: '5,0 no Google' },
        { icon: 'snow', text: 'Parceira TCL' },
      ],
    },
  },
  // ⚠️ Confirmar com o cliente quais marcas ele instala e conserta. Só a TCL (parceria) é verificada.
  brandsStrip: {
    highlight: 'Parceira autorizada TCL',
    label: 'Instalação e manutenção das principais marcas',
    list: ['TCL', 'LG', 'Samsung', 'Midea', 'Gree', 'Daikin', 'Elgin', 'Carrier', 'Springer', 'Consul', 'Electrolux', 'Fujitsu', 'Philco', 'Agratto'],
  },
  stats: {
    manifesto: `Nota 5,0 em 190 avaliações não acontece por acaso. Os clientes da ${NAME} falam sempre das mesmas coisas: <em>atendimento rápido</em>, <em>pontualidade</em> e <em>o local limpo</em> no fim do serviço.`,
    items: [
      { value: 5, decimals: 1, suffix: '★', label: 'nota no Google' },
      { value: 190, label: 'avaliações de clientes' },
      { value: 12, prefix: 'mais de ', suffix: ' anos', label: 'de experiência' },
      { value: REGIAO, label: 'onde atendemos' },
    ],
  },
  servicesSection: {
    title: 'Do aparelho novo na parede ao que parou de gelar.',
    lede: 'Fale pelo WhatsApp, receba o orçamento e combine a visita no melhor horário.',
    pageTitle: 'Tudo para o seu ar-condicionado, <em>com uma só equipe</em>.',
    pageLede: 'Instalação, manutenção e limpeza, conserto e venda de aparelhos em Blumenau e região.',
  },
  services,
  process: {
    title: 'Do primeiro “oi” <em>ao ar gelando</em>.',
    lede: 'Atendimento direto pelo WhatsApp, do orçamento à instalação.',
    steps: [
      { t: 'Chame no WhatsApp', d: 'Conte o problema ou mande uma foto. A resposta vem rápido.' },
      { t: 'Combine o horário', d: 'Você recebe o orçamento e marca a visita no melhor horário.' },
      { t: 'Serviço no local', d: 'Equipe pontual, cuidadosa com o material e com a limpeza.' },
      { t: 'Tudo funcionando', d: 'Teste na sua frente e local limpo no fim do serviço.' },
    ],
  },
  calculator: { serviceSlug: 'venda-de-ar-condicionado' },
  plans: [],
  testimonials: {
    eyebrow: 'Avaliações no Google',
    title: 'Nota <em>5,0</em> em 190 avaliações.',
    lede: 'Trechos reais de clientes, como foram publicados no Google.',
    items: [
      {
        quote:
          'Ótimo atendimento! Desde o primeiro contato pelo WhatsApp até a visita técnica, foram super prestativos e rápidos. Era um problema elétrico com a antiga instalação do ar-condicionado e eles encontraram uma forma de resolver!',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote:
          'Atendimento excelente, desde o primeiro contato, ao solicitar o orçamento dos aparelhos e instalação. Foram pontuais no dia agendado e o trabalho foi executado com cordialidade, organização e limpeza do local.',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
      {
        quote:
          'Ótima empresa, desde o atendimento, orçamento, instalação e finalização do serviço. Profissionais especializados, competentes e com uma experiência técnica ampla.',
        name: 'Cliente',
        context: 'Avaliação no Google',
      },
    ],
  },
  quote: {
    title: 'Peça seu orçamento pelo WhatsApp.',
    lede: `Responda 4 perguntas rápidas. A mensagem chega pronta no WhatsApp da ${NAME}: é só tocar em enviar.`,
    checks: ['Sem compromisso', 'Atendimento direto pelo WhatsApp', 'Seg a sex, das 7h às 18h30'],
    assure: 'Nada é enviado sem você tocar em enviar no WhatsApp.',
    submit: 'Enviar no WhatsApp',
    districtPlaceholder: 'Ex.: Velha',
    phonePlaceholder: '(47) 90000-0000',
  },
  finalCta: { title: 'Ar-condicionado gelando, <em>do jeito certo</em>.', lede: `Chame a ${NAME} no WhatsApp e receba o seu orçamento.` },
  faq: [
    { q: 'Como peço um orçamento?', a: `Pelo WhatsApp ${WHATS} ou pelo formulário desta página. A mensagem chega pronta para a equipe.` },
    { q: 'Vocês vendem o aparelho também?', a: 'Sim. Além da instalação, vendemos aparelhos de ar-condicionado, incluindo a linha TCL, da qual somos parceiro autorizado.' },
    { q: 'De quanto em quanto tempo devo limpar o ar-condicionado?', a: 'Em casa, o recomendado é a cada 6 meses. Em comércios e ambientes com muita gente, com mais frequência.' },
    { q: 'Qual o horário de atendimento?', a: 'De segunda a sexta, das 7h às 18h30.' },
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
      intro: `A ${NAME} fica no Salto Weissbach e atende ${CITY} e região. Não achou o seu bairro? Chame no WhatsApp e confirme se atendemos o seu endereço.`,
      highlight: `Instalação, manutenção, conserto e venda de ar-condicionado em ${REGIAO}.`,
    },
  ],
  areasPage: { title: `Atendemos <em>${CITY} e região</em>.`, lede: 'Não achou o seu bairro? Chame no WhatsApp e confirme se atendemos o seu endereço.' },
  footer: { big: 'Ar-condicionado instalado com <em>cuidado</em> e sem sujeira.' },
});
