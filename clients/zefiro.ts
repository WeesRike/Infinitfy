/**
 * Cliente: Zéfiro Climatização (marca fictícia de demonstração do layout).
 * ⚠️  Itens [SUBSTITUIR] são exemplos: troque por dados reais antes de publicar.
 */
import { defineClient, type Service, type Area, type Hours } from '../src/config/types';

const brand = {
  name: 'Zéfiro',
  legalName: 'Zéfiro Climatização Ltda.', // [SUBSTITUIR]
  fullName: 'Zéfiro Climatização',
  tagline: 'Clima sob medida.',
  // Usado em <title> como sufixo
  titleSuffix: 'Zéfiro Climatização',
  cnpj: '00.000.000/0001-00', // [SUBSTITUIR]
  foundingYear: 2014, // [SUBSTITUIR]
};

const contact = {
  phoneDisplay: '(11) 4000-0000', // [SUBSTITUIR]
  phoneE164: '+551140000000', // [SUBSTITUIR]
  whatsappE164: '5511900000000', // [SUBSTITUIR] só dígitos, com DDI
  whatsappDisplay: '(11) 90000-0000', // [SUBSTITUIR]
  email: 'contato@zefiroclima.com.br', // [SUBSTITUIR]
  address: {
    street: 'Av. Exemplo, 1000 — Sala 12', // [SUBSTITUIR]
    district: 'Pinheiros',
    city: 'São Paulo',
    state: 'SP',
    postalCode: '05422-000',
    country: 'BR',
  },
  geo: { lat: -23.5613, lng: -46.6903 }, // [SUBSTITUIR]
  hours: <Hours[]>[
    { days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], opens: '07:30', closes: '19:00', label: 'Seg a Sex · 7h30–19h' },
    { days: ['Sa'], opens: '08:00', closes: '14:00', label: 'Sáb · 8h–14h' },
  ],
  emergencyLabel: 'Plantão 24h para contratos empresariais',
  social: {
    instagram: 'https://www.instagram.com/', // [SUBSTITUIR]
    google: 'https://www.google.com/maps', // [SUBSTITUIR] link do Perfil da Empresa
  },
};

/** Prova social e autoridade. [SUBSTITUIR] por números reais e auditáveis. */
const proof = {
  installs: 8400,
  yearsActive: new Date().getFullYear() - brand.foundingYear,
  googleRating: 4.9,
  googleReviews: 612,
  responseHours: 4,
  warrantyMonths: 12,
  /**
   * Só ligue isso quando a nota vier de um widget/feed verificável.
   * O Google ignora (e pode penalizar) AggregateRating autodeclarado em LocalBusiness.
   */
  emitRatingSchema: false,
};

const services: Service[] = [
  {
    slug: 'instalacao-de-ar-condicionado',
    name: 'Instalação',
    short: 'Instalação de split, inverter, cassete e piso-teto com infraestrutura completa.',
    keyword: 'Instalação de ar-condicionado',
    metaDescription:
      'Instalação de ar-condicionado split e inverter em São Paulo com vácuo na tubulação, teste de estanqueidade e garantia de 12 meses por escrito. Orçamento fechado em minutos.',
    promise: 'Instalado uma vez. Do jeito que o fabricante exige.',
    priceFrom: 590,
    priceUnit: 'por aparelho até 12.000 BTUs',
    duration: '3 a 5 horas',
    includes: [
      'Visita técnica e dimensionamento de BTUs do ambiente',
      'Vácuo com bomba e vacuômetro — nada de “purga” com gás',
      'Teste de estanqueidade com nitrogênio',
      'Tubulação de cobre com isolamento e acabamento',
      'Proteção de móveis e limpeza total ao final',
      'Laudo de instalação para manter a garantia do fabricante',
    ],
    forWho: 'Para quem comprou o aparelho (ou vai comprar) e quer que ele dure 15 anos, não 3.',
    faq: [
      {
        q: 'Vocês instalam aparelho comprado em outra loja?',
        a: 'Sim. Instalamos qualquer marca e ainda conferimos se a capacidade em BTUs está correta para o ambiente antes de furar a parede.',
      },
      {
        q: 'A instalação quebra parede?',
        a: 'Só o furo da tubulação (cerca de 6 cm). Se você preferir embutir, fazemos o rasgo, passamos a infra e entregamos pronta para o acabamento.',
      },
      {
        q: 'Por que o vácuo é tão importante?',
        a: 'Umidade e ar dentro da tubulação viram ácido no compressor. O vácuo correto é o que separa um aparelho que dura 15 anos de um que queima em 3 — e é exigência dos fabricantes para manter a garantia.',
      },
    ],
    icon: 'install',
  },
  {
    slug: 'manutencao-de-ar-condicionado',
    name: 'Manutenção preventiva',
    short: 'Revisão completa que evita quebra, derruba a conta de luz e prolonga a vida do aparelho.',
    keyword: 'Manutenção de ar-condicionado',
    metaDescription:
      'Manutenção preventiva de ar-condicionado em São Paulo: checklist de 27 pontos, medição de pressão e corrente, relatório com fotos. Evite quebras e economize energia.',
    promise: 'O conserto mais barato é o que nunca precisa acontecer.',
    priceFrom: 290,
    priceUnit: 'por aparelho',
    duration: '1 a 2 horas',
    includes: [
      'Checklist técnico de 27 pontos',
      'Medição de pressão de gás e corrente elétrica',
      'Limpeza de filtros, bandeja e dreno',
      'Reaperto de conexões elétricas',
      'Relatório digital com fotos antes/depois',
      'Recomendação honesta: só trocamos o que precisa',
    ],
    forWho: 'Para quem usa o ar todo dia e não quer descobrir o problema numa noite de 33 °C.',
    signs: ['Está gelando menos', 'Conta de luz subiu', 'Barulho diferente', 'Pingando água'],
    faq: [
      {
        q: 'De quanto em quanto tempo devo fazer manutenção?',
        a: 'Em residências, a cada 6 meses. Em comércios e escritórios, a cada 3 meses — e ambientes de uso coletivo precisam de PMOC por lei.',
      },
      {
        q: 'Manutenção diminui mesmo a conta de luz?',
        a: 'Sim. Filtro sujo e gás fora da pressão fazem o compressor trabalhar mais. Um aparelho revisado volta a operar na eficiência de fábrica.',
      },
    ],
    icon: 'wrench',
  },
  {
    slug: 'higienizacao-de-ar-condicionado',
    name: 'Higienização',
    short: 'Limpeza profunda com bactericida que elimina fungos, ácaros e o cheiro de mofo.',
    keyword: 'Limpeza e higienização de ar-condicionado',
    metaDescription:
      'Higienização de ar-condicionado em São Paulo com desmontagem, lavagem da serpentina e bactericida. Elimina fungos, ácaros e mau cheiro. Ideal para quem tem rinite e crianças em casa.',
    promise: 'Ar gelado é fácil. Ar limpo é o que importa.',
    priceFrom: 240,
    priceUnit: 'por aparelho até 12.000 BTUs',
    duration: '1h30 por aparelho',
    includes: [
      'Desmontagem completa da evaporadora',
      'Lavagem da serpentina e turbina com bolsa coletora',
      'Bactericida e fungicida registrados na Anvisa',
      'Limpeza da condensadora (unidade externa)',
      'Desobstrução do dreno',
      'Zero sujeira na sua parede ou no seu piso',
    ],
    forWho: 'Para quem tem rinite, crianças, pets — ou simplesmente sente aquele cheiro de mofo ao ligar.',
    signs: ['Cheiro de mofo ao ligar', 'Espirros e rinite', 'Pontos pretos na saída de ar', 'Água escorrendo'],
    faq: [
      {
        q: 'Qual a diferença entre limpeza e higienização?',
        a: 'Limpeza tira a poeira do filtro. Higienização desmonta o aparelho, lava a serpentina e a turbina e aplica bactericida — é onde os fungos realmente moram.',
      },
      {
        q: 'Faz sujeira?',
        a: 'Não. Usamos bolsa coletora que envolve o aparelho na parede: toda a água suja vai direto para o balde.',
      },
    ],
    icon: 'sparkle',
  },
  {
    slug: 'conserto-de-ar-condicionado',
    name: 'Conserto',
    short: 'Diagnóstico preciso de placa, compressor, vazamento e gás — com orçamento antes de mexer.',
    keyword: 'Conserto de ar-condicionado',
    metaDescription:
      'Conserto de ar-condicionado em São Paulo: diagnóstico de placa, compressor, vazamento e recarga de gás. Atendimento em até 4 horas e orçamento antes de qualquer reparo.',
    promise: 'Diagnóstico de verdade. Não “carga de gás” por reflexo.',
    priceFrom: 180,
    priceUnit: 'visita + diagnóstico (abatido do reparo)',
    duration: 'Atendimento em até 4h úteis',
    includes: [
      'Diagnóstico com manifold, multímetro e detector de vazamento',
      'Orçamento por escrito antes de qualquer reparo',
      'Valor da visita abatido se você aprovar o serviço',
      'Peças originais ou homologadas',
      'Garantia de 90 dias no reparo',
    ],
    forWho: 'Para quando o ar parou, está pingando, fazendo barulho ou piscando a luzinha.',
    signs: ['Não liga', 'Liga mas não gela', 'Luz piscando', 'Gelo na tubulação'],
    faq: [
      {
        q: 'Meu ar está sem gás. É só recarregar?',
        a: 'Ar-condicionado não “gasta” gás. Se está faltando, existe um vazamento — e recarregar sem consertar é jogar dinheiro fora. Localizamos o vazamento primeiro.',
      },
      {
        q: 'Vale a pena consertar ou trocar?',
        a: 'Fazemos a conta com você: idade do aparelho, custo do reparo e economia de um inverter novo. Se não compensar, dizemos.',
      },
    ],
    icon: 'bolt',
  },
  {
    slug: 'pmoc',
    name: 'PMOC',
    short: 'Plano de Manutenção, Operação e Controle exigido pela Lei 13.589/2018, com ART.',
    keyword: 'PMOC para empresas',
    metaDescription:
      'PMOC em São Paulo com engenheiro responsável e ART. Adequação à Lei 13.589/2018 e à Portaria 3.523/MS para empresas, clínicas, escolas e escritórios. Evite multas.',
    promise: 'Sua empresa em dia com a lei — e o ar que seus clientes respiram também.',
    priceFrom: null,
    priceUnit: 'sob consulta conforme carga térmica',
    duration: 'Implantação em até 10 dias úteis',
    includes: [
      'Levantamento de todos os equipamentos',
      'Elaboração do PMOC com engenheiro mecânico',
      'Emissão de ART (Anotação de Responsabilidade Técnica)',
      'Cronograma de manutenção e registros auditáveis',
      'Análise da qualidade do ar (quando exigido)',
      'Painel com histórico para fiscalização',
    ],
    forWho: 'Para todo ambiente de uso coletivo com ar climatizado — escritórios, clínicas, academias, escolas e lojas.',
    faq: [
      {
        q: 'Minha empresa é obrigada a ter PMOC?',
        a: 'A Lei 13.589/2018 exige PMOC em todo edifício de uso público e coletivo com ar climatizado — escritórios, lojas, clínicas, escolas, academias. Acima de 60.000 BTU/h (5 TR), a Portaria 3.523/98 exige ainda um responsável técnico habilitado.',
      },
      {
        q: 'Qual a multa por não ter PMOC?',
        a: 'As penalidades seguem a Lei 6.437/77: vão de advertência e interdição a multas que, nos casos mais graves, chegam a R$ 1,5 milhão.',
      },
    ],
    icon: 'clipboard',
  },
  {
    slug: 'climatizacao-comercial-vrf',
    name: 'Projetos comerciais e VRF',
    short: 'Projeto, instalação e gestão de sistemas VRF, multi-split e dutos para empresas.',
    keyword: 'Climatização comercial e VRF',
    metaDescription:
      'Projetos de climatização comercial em São Paulo: VRF, multi-split, dutos e renovação de ar. Cálculo de carga térmica, instalação e contrato de manutenção com SLA.',
    promise: 'Conforto térmico é produtividade. Projetamos para os dois.',
    priceFrom: null,
    priceUnit: 'projeto sob medida',
    duration: 'Cronograma definido em projeto',
    includes: [
      'Cálculo de carga térmica (NBR 16401)',
      'Projeto executivo e compatibilização',
      'Instalação de VRF, multi-split, cassete e dutos',
      'Renovação de ar e qualidade do ar interno',
      'Contrato de manutenção com SLA e plantão 24h',
    ],
    forWho: 'Para escritórios, lojas, clínicas e restaurantes que não podem parar.',
    faq: [
      {
        q: 'Vocês atendem obras em andamento?',
        a: 'Sim. Entramos na fase de projeto, compatibilizamos com elétrica e arquitetura e executamos dentro do cronograma da obra.',
      },
    ],
    icon: 'building',
  },
];

/** Planos de manutenção recorrente — receita previsível para a empresa. */
const plans = [
  {
    id: 'essencial',
    name: 'Essencial',
    pitch: 'Para 1 aparelho em casa.',
    priceMonthly: 39,
    billed: 'cobrado anualmente · R$ 468',
    features: ['2 manutenções preventivas/ano', '1 higienização completa/ano', 'Relatório digital com fotos', '10% off em reparos'],
    cta: 'Assinar Essencial',
    highlight: false,
  },
  {
    id: 'conforto',
    name: 'Conforto',
    pitch: 'Para a casa inteira, até 4 aparelhos.',
    priceMonthly: 89,
    billed: 'cobrado anualmente · R$ 1.068',
    features: [
      '2 manutenções preventivas/ano por aparelho',
      '2 higienizações completas/ano por aparelho',
      'Atendimento prioritário em até 4h',
      'Visita de diagnóstico grátis',
      '20% off em reparos e peças',
    ],
    cta: 'Assinar Conforto',
    highlight: true,
    badge: 'Mais escolhido',
  },
  {
    id: 'empresa',
    name: 'Empresa',
    pitch: 'Para escritórios, clínicas e lojas.',
    priceMonthly: null,
    billed: 'sob medida para o seu parque de máquinas',
    features: ['PMOC com ART incluso', 'Manutenção mensal ou trimestral', 'SLA contratual e plantão 24h', 'Painel de histórico para auditoria', 'Técnico dedicado'],
    cta: 'Falar com especialista',
    highlight: false,
  },
];

/** Depoimentos. [SUBSTITUIR] por avaliações reais (com autorização do cliente). */
const testimonials = [
  {
    quote:
      'Outras duas empresas queriam “só colocar gás”. A Zéfiro achou o vazamento em 20 minutos e me mostrou no manômetro. Honestidade rara.',
    name: 'Mariana T.',
    context: 'Conserto · Vila Madalena',
  },
  {
    quote:
      'Instalaram 3 splits num sábado, forraram tudo, e eu não achei um grão de pó depois. Parecia que ninguém tinha passado por aqui.',
    name: 'Rafael C.',
    context: 'Instalação · Moema',
  },
  {
    quote:
      'Minha filha tinha crise de rinite toda noite. Depois da higienização, simplesmente parou. Agora é contrato fixo.',
    name: 'Juliana P.',
    context: 'Plano Conforto · Perdizes',
  },
  {
    quote:
      'Assumiram o PMOC das nossas 4 clínicas com ART e relatórios impecáveis. Passamos na vigilância sanitária sem uma ressalva.',
    name: 'Dr. André L.',
    context: 'PMOC · Rede de clínicas',
  },
];

/** Objeções respondidas — vira FAQPage no JSON-LD. */
const faq = [
  {
    q: 'Quanto custa instalar um ar-condicionado em São Paulo?',
    a: 'A instalação de um split até 12.000 BTUs com infraestrutura padrão começa em R$ 590. O valor final depende da distância entre as unidades, do acesso e da necessidade de suporte ou embutimento — e você recebe o preço fechado antes de começarmos.',
  },
  {
    q: 'Em quanto tempo vocês atendem?',
    a: 'Para consertos, chegamos em até 4 horas úteis na maior parte da capital. Instalações e higienizações costumam ser agendadas em 24 a 48 horas — no pico do verão, a agenda enche rápido.',
  },
  {
    q: 'O orçamento é gratuito?',
    a: 'Sim, para instalação, higienização, manutenção e projetos. Para conserto cobramos a visita de diagnóstico, que é abatida integralmente se você aprovar o reparo.',
  },
  {
    q: 'Vocês dão garantia?',
    a: 'Por escrito: 12 meses na instalação e 90 dias em reparos e manutenções. Se o problema voltar dentro da garantia, voltamos sem custo.',
  },
  {
    q: 'Os técnicos são registrados e treinados?',
    a: 'Todos são CLT, com NR-10 e NR-35, certificados pelos principais fabricantes e uniformizados. Você recebe nome e foto do técnico antes da visita.',
  },
  {
    q: 'Quais formas de pagamento vocês aceitam?',
    a: 'Pix, cartão de débito e crédito em até 10x sem juros, e boleto faturado para empresas.',
  },
];

const areas: Area[] = [
  {
    slug: 'zona-oeste-sao-paulo',
    name: 'Zona Oeste',
    prep: 'na',
    city: 'São Paulo',
    eta: 'até 2h',
    neighborhoods: ['Pinheiros', 'Vila Madalena', 'Perdizes', 'Lapa', 'Butantã', 'Alto de Pinheiros', 'Vila Leopoldina'],
    intro:
      'Nossa base fica em Pinheiros, então a Zona Oeste é onde chegamos mais rápido. Prédios antigos de Perdizes e Higienópolis costumam exigir furação em fachada protegida e aprovação de condomínio — cuidamos do laudo e da documentação para você.',
    highlight: 'Base própria em Pinheiros: técnico na sua porta em até 2 horas.',
  },
  {
    slug: 'zona-sul-sao-paulo',
    name: 'Zona Sul',
    prep: 'na',
    city: 'São Paulo',
    eta: 'até 3h',
    neighborhoods: ['Moema', 'Vila Mariana', 'Itaim Bibi', 'Brooklin', 'Campo Belo', 'Saúde', 'Vila Olímpia'],
    intro:
      'Na Zona Sul atendemos muitos escritórios corporativos do Itaim, Vila Olímpia e Brooklin, onde instalação fora do horário comercial e PMOC são a regra. Para residências em Moema e Vila Mariana, temos equipes dedicadas aos sábados.',
    highlight: 'Instalação em escritórios fora do expediente, sem parar sua operação.',
  },
  {
    slug: 'abc-paulista',
    name: 'ABC Paulista',
    prep: 'no',
    city: 'Santo André, São Bernardo e São Caetano',
    eta: 'até 4h',
    neighborhoods: ['Santo André', 'São Bernardo do Campo', 'São Caetano do Sul', 'Diadema'],
    intro:
      'No ABC, a demanda é forte em galpões, comércio e casas térreas com laje exposta ao sol — ambientes em que o dimensionamento de BTUs precisa considerar a carga térmica real do telhado. Fazemos essa conta na visita, sem custo.',
    highlight: 'Dimensionamento que considera telhado e insolação — comum em casas térreas.',
  },
];

export default defineClient({
  id: 'zefiro',
  brand: {
    ...brand,
    logoWord: 'zéfiro',
    about: 'Instalação, manutenção, higienização e projetos de climatização em São Paulo e ABC.',
  },
  contact,
  proof,
  leadMode: 'api',
  showPrices: true,
  features: { thermostat: true, calculator: true, compare: true, guarantee: true, plans: true, blog: true },
  seo: {
    region: 'São Paulo',
    home: {
      title: 'Ar-condicionado em São Paulo: instalação, manutenção e higienização | Zéfiro',
      description:
        'Instalação, manutenção, higienização e conserto de ar-condicionado em São Paulo com técnicos próprios, preço fechado e garantia de 12 meses por escrito. Orçamento grátis em 60 segundos.',
    },
    servicesPage: {
      title: 'Serviços de ar-condicionado e climatização em São Paulo',
      description:
        'Instalação, manutenção preventiva, higienização, conserto, PMOC e projetos VRF. Preço de partida publicado, escopo por escrito e garantia em todos os serviços.',
    },
    areasPage: {
      title: 'Áreas atendidas — ar-condicionado em São Paulo e ABC',
      description:
        'Atendemos Zona Oeste, Zona Sul e ABC Paulista com técnicos próprios. Veja bairros, tempo de chegada e serviços disponíveis na sua região.',
    },
    knowsAbout: ['Ar-condicionado split', 'Inverter', 'VRF', 'PMOC', 'Higienização de ar-condicionado', 'Carga térmica'],
    priceRange: 'R$ 180 – R$ 5.000',
    paymentAccepted: 'Pix, Cartão de crédito, Cartão de débito, Boleto',
  },
  hero: {
    kicker: 'Ar-condicionado em São Paulo: instalação, manutenção e higienização',
    title: ['Deixe o ', 'verão', ' do lado de fora.'],
    lede: `Técnicos próprios, preço fechado antes de começar e garantia de ${proof.warrantyMonths} meses por escrito. Você liga o ar — e esquece que ele existe.`,
    cta: 'Orçamento grátis em 60s',
    proof: [
      { icon: 'star', strong: proof.googleRating.toLocaleString('pt-BR'), text: `no Google · ${proof.googleReviews} avaliações` },
      { icon: 'clock', text: `Técnico em até ${proof.responseHours}h úteis` },
      { icon: 'shield', text: `${proof.warrantyMonths} meses de garantia` },
    ],
    device: {
      mode: 'Modo conforto',
      outLabel: 'Lá fora',
      outValue: '34°',
      tempFrom: 34,
      temp: 23,
      unit: '°C',
      caption: 'Sua casa, depois da Zéfiro.',
      feats: [
        { icon: 'wind', text: 'Silencioso' },
        { icon: 'sparkle', text: 'Ar higienizado' },
        { icon: 'leaf', text: 'Inverter' },
      ],
    },
  },
  brandsStrip: {
    label: 'Instalamos e consertamos todas as marcas',
    list: ['Daikin', 'LG', 'Samsung', 'Midea', 'Gree', 'Fujitsu', 'Elgin', 'Carrier', 'Springer', 'Consul', 'Electrolux', 'Hitachi', 'Philco', 'TCL'],
  },
  stats: {
    manifesto:
      'A gente não vende ar-condicionado. A gente vende <em>o silêncio</em> de um aparelho bem instalado, <em>o sono</em> de uma noite a 23° e <em>a tranquilidade</em> de saber que tem garantia por escrito.',
    items: [
      { value: proof.installs, suffix: '+', label: 'aparelhos instalados e mantidos' },
      { value: proof.yearsActive, suffix: ' anos', label: 'climatizando São Paulo' },
      { value: proof.googleRating, suffix: '★', label: `nota média em ${proof.googleReviews} avaliações no Google`, decimals: 1 },
      { value: proof.responseHours, suffix: 'h', label: 'tempo máximo de chegada para conserto', prefix: 'até ' },
    ],
  },
  servicesSection: {
    title: 'Tudo o que seu ar-condicionado precisa. Com uma única empresa responsável.',
    lede: 'Preço de partida publicado, escopo por escrito e garantia em todos os serviços. Sem “depende”, sem surpresa no final.',
    pageTitle: 'Um único responsável pelo <em>seu conforto térmico</em>.',
    pageLede: 'Do split do quarto ao VRF do escritório: mesma equipe, mesmo padrão, mesma garantia por escrito.',
  },
  services: services.map((s) => ({
    ...s,
    includesTitle: 'Escopo por escrito. <em>Nada fica no “depois a gente vê”.</em>',
    compare: s.slug === 'instalacao-de-ar-condicionado' || s.slug === 'conserto-de-ar-condicionado',
  })),
  process: {
    title: 'Quatro passos. <em>Zero dor de cabeça.</em>',
    lede: 'Do primeiro “oi” ao ar gelando, você sabe exatamente o que vai acontecer, quem vai aparecer e quanto vai custar.',
    steps: [
      { t: 'Você conta o que precisa', d: 'Em 60 segundos pelo site ou no WhatsApp. Sem cadastro, sem ligação de vendedor insistente.' },
      { t: 'Recebe o preço fechado', d: 'Orçamento por escrito em até 2 horas úteis. O valor que você aprova é o valor que você paga.' },
      { t: 'Técnico identificado na porta', d: 'Nome, foto e horário confirmados antes. Uniforme, proteção para móveis e piso, limpeza ao sair.' },
      { t: 'Garantia no seu bolso', d: 'Relatório com fotos e certificado de garantia digital. E a gente lembra você da próxima manutenção.' },
    ],
  },
  compare: {
    eyebrow: 'Por que não o mais barato',
    title: 'O barato que sai caro tem endereço: <em>o compressor</em>.',
    lede: 'Trocar um compressor pode custar quase o preço de um aparelho novo. A diferença entre o técnico qualquer e o técnico certo aparece seis meses depois — na sua conta.',
    them: 'Técnico avulso',
    us: 'Zéfiro',
    rows: [
      ['Preço', 'Combinado de boca — e muda no final', 'Fechado por escrito antes de começar'],
      ['Instalação', '“Purga” com gás, que anula a garantia do fabricante', 'Vácuo com bomba e vacuômetro, como o fabricante exige'],
      ['Equipe', 'Quem estiver disponível no dia', 'Técnicos próprios, CLT, com NR-10 e NR-35'],
      ['Diagnóstico', 'Coloca gás e torce para resolver', 'Acha o vazamento antes de qualquer recarga'],
      ['Sua casa', 'Pó de furadeira no sofá', 'Móveis protegidos e limpeza ao final'],
      ['Garantia', 'Se você conseguir achar o número dele', '12 meses, por escrito, no seu WhatsApp'],
      ['Depois', 'Silêncio', 'Relatório com fotos e lembrete da próxima manutenção'],
    ],
  },
  guarantee: {
    eyebrow: 'Risco zero',
    title: 'Se não ficar perfeito, <em>a conta é nossa</em>.',
    seal: 'GARANTIA POR ESCRITO · GARANTIA POR ESCRITO · ',
    sealNumber: String(proof.warrantyMonths),
    sealUnit: 'meses',
    items: [
      { icon: 'shield', t: `${proof.warrantyMonths} meses de garantia`, d: 'Na instalação, por escrito. 90 dias em reparos e manutenções.' },
      { icon: 'doc', t: 'Preço fechado', d: 'O valor aprovado é o valor final. Imprevisto é problema nosso.' },
      { icon: 'check', t: 'Voltou? Voltamos.', d: 'Se o mesmo defeito reaparecer na garantia, retornamos sem custo em até 24h.' },
      { icon: 'clock', t: 'Pontualidade', d: 'Atrasou mais de 30 minutos sem avisar? A visita é por nossa conta.' },
    ],
  },
  calculator: { serviceSlug: 'instalacao-de-ar-condicionado', projectSlug: 'climatizacao-comercial-vrf' },
  plans,
  testimonials: {
    eyebrow: 'Quem já sentiu a diferença',
    title: `${proof.googleRating.toLocaleString('pt-BR')} estrelas não se compram. <em>Se conquistam.</em>`,
    lede: `${proof.googleReviews} avaliações reais no Google.`,
    linkLabel: 'Leia todas',
    items: testimonials,
  },
  quote: {
    title: 'Seu orçamento em 60 segundos.',
    lede: 'Responda 4 perguntas rápidas. Um especialista (não um robô) responde no seu WhatsApp em até 2 horas úteis com o preço fechado.',
    checks: [
      'Sem compromisso e sem visita de vendedor',
      'Preço fechado por escrito',
      `Técnico em até ${proof.responseHours}h úteis para consertos`,
      'Pix ou até 10x sem juros no cartão',
    ],
    assure: 'Sem spam. Seus dados ficam só com a gente (LGPD). Resposta em até 2h úteis.',
    submit: 'Receber meu orçamento',
    districtPlaceholder: 'Ex.: Pinheiros',
    phonePlaceholder: '(11) 90000-0000',
  },
  finalCta: { title: 'Seu próximo verão pode ser <em>23°</em>.' },
  faq,
  areas,
  areasPage: { title: 'Perto de você. <em>De verdade.</em>', lede: 'Equipes divididas por região para chegar rápido — sem cobrar deslocamento abusivo.' },
  footer: { big: 'Ar limpo, gelando e <em>silencioso</em>. É só isso que a gente faz — e faz muito bem.' },
});
