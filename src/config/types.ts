/**
 * Contrato de dados do layout Zéfiro.
 *
 * Cada cliente é um arquivo em `clients/<id>.ts` que exporta `defineClient({...})`.
 * O layout lê só daqui: trocar de cliente = trocar de arquivo (CLIENT=<id> no build).
 *
 * Regra de ouro: tudo que é afirmação sobre a empresa (números, garantias,
 * prazos, preços, credenciais, depoimentos) mora no arquivo do cliente, nunca
 * no layout. Os textos padrão do layout são neutros e valem para qualquer empresa.
 */

export type IconName =
  | 'install' | 'wrench' | 'sparkle' | 'bolt' | 'clipboard' | 'building' | 'shield' | 'clock' | 'star'
  | 'sun' | 'users' | 'tv' | 'ruler' | 'pin' | 'doc' | 'leaf' | 'wind' | 'check' | 'phone' | 'snow'
  | 'fridge' | 'wash' | 'store' | 'cart';

export interface Hours {
  days: ('Mo' | 'Tu' | 'We' | 'Th' | 'Fr' | 'Sa' | 'Su')[];
  opens: string;
  closes: string;
  label: string;
}

export interface Service {
  slug: string;
  /** Nome curto (menu, formulário, cartões) */
  name: string;
  /** Uma frase sobre o serviço */
  short: string;
  /** Palavra-chave principal para SEO (title/H1) */
  keyword: string;
  metaDescription: string;
  icon: IconName;
  /** Frase de abertura da página do serviço */
  promise?: string;
  /** Preço "a partir de" em reais (só aparece com showPrices). null = sob consulta. */
  priceFrom?: number | null;
  priceUnit?: string;
  duration?: string;
  /** Lista do que o serviço envolve. Sem ela, a seção não aparece. */
  includes?: string[];
  includesTitle?: string;
  forWho?: string;
  /** Sintomas que indicam a necessidade do serviço */
  signs?: string[];
  faq?: { q: string; a: string }[];
  /** Mostra a seção comparativa na página deste serviço */
  compare?: boolean;
}

export interface Area {
  slug: string;
  name: string;
  /** Preposição: "em Blumenau", "na Zona Sul", "no ABC" */
  prep: 'em' | 'na' | 'no';
  city: string;
  /** Tempo de chegada, se a empresa informou */
  eta?: string;
  neighborhoods: string[];
  neighborhoodsLabel?: string;
  /** Cidades vizinhas mostradas como "confirme pelo WhatsApp" */
  nearby?: string[];
  nearbyLabel?: string;
  intro: string;
  highlight: string;
}

export interface Plan {
  id: string;
  name: string;
  pitch: string;
  priceMonthly: number | null;
  billed: string;
  features: string[];
  cta: string;
  highlight: boolean;
  badge?: string;
}

export interface Stat {
  /** Número (anima contando) ou texto fixo ("Blumenau", "TCL") */
  value: number | string;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface Review {
  quote: string;
  name: string;
  context: string;
}

export interface Faq { q: string; a: string }

/** Pequenos textos com HTML permitido (<em> vira o destaque em itálico do layout). */
type Html = string;

export interface ClientConfig {
  id: string;
  brand: {
    name: string;
    fullName: string;
    legalName?: string;
    cnpj?: string;
    tagline: string;
    titleSuffix: string;
    foundingYear?: number;
    /** Palavra do logo (minúsculas ficam elegantes no layout) */
    logoWord: string;
    /** Logo do cliente em imagem (arquivo em public/), clara para fundo escuro. Sem ele, usa a marca genérica com logoWord. */
    logoImage?: { src: string; width: number; height: number };
    /** Frase que descreve a empresa no rodapé e no schema */
    about: string;
  };
  contact: {
    phoneDisplay: string;
    phoneE164: string;
    whatsappE164: string;
    whatsappDisplay: string;
    email?: string;
    /** Sem street/district: empresa que atende a domicílio, sem endereço físico */
    address: { street?: string; district?: string; city: string; state: string; postalCode?: string; country: string };
    geo?: { lat: number; lng: number };
    hours: Hours[];
    emergencyLabel?: string;
    social: { instagram?: string; google?: string };
  };
  proof: {
    googleRating?: number;
    googleReviews?: number;
    warrantyMonths?: number;
    responseHours?: number;
    /** Só ligue com nota vinda de fonte verificável. */
    emitRatingSchema: boolean;
  };
  /**
   * Prévia de venda: mostra a faixa "Prévia criada por…", tira do Google (noindex)
   * e impede que o site seja confundido com o oficial.
   */
  preview?: { by: string };
  /** api = backend de leads (servidor Node); whatsapp = formulário monta a mensagem e abre o WhatsApp */
  leadMode: 'api' | 'whatsapp';
  /** Mostra preços "a partir de" (serviços, calculadora, planos) */
  showPrices: boolean;
  features: {
    thermostat: boolean;
    calculator: boolean;
    compare: boolean;
    guarantee: boolean;
    plans: boolean;
    blog: boolean;
  };
  /** Cores da marca. Sem isso, vale a paleta Zéfiro (azul-gelo e laranja). */
  theme?: { accent?: string; accent2?: string; accentInk?: string; heat?: string; ink?: string };
  seo: {
    /** Região para títulos: "São Paulo", "Blumenau" */
    region: string;
    home: { title: string; description: string };
    servicesPage: { title: string; description: string };
    areasPage: { title: string; description: string };
    knowsAbout: string[];
    priceRange?: string;
    paymentAccepted?: string;
  };
  hero: {
    kicker: string;
    /** [antes, palavra que "esfria", depois] */
    title: [string, string, string];
    lede: string;
    cta: string;
    proof: { icon: 'star' | IconName; text: string; strong?: string }[];
    device: {
      mode: string;
      outLabel: string;
      outValue: string;
      tempFrom: number;
      temp: number;
      unit: string;
      caption: string;
      feats: { icon: IconName; text: string }[];
    };
  };
  /**
   * Faixa de marcas. `highlight` é o selo de parceria (ex.: "Parceira autorizada TCL").
   * A lista só pode ter marcas com que a empresa realmente trabalha.
   */
  brandsStrip?: { label: string; list: string[]; highlight?: string };
  stats: { manifesto: Html; items: Stat[] };
  servicesSection: { title: string; lede: string; pageTitle: Html; pageLede: string };
  services: Service[];
  process: { title: Html; lede: string; steps: { t: string; d: string }[] };
  compare?: { eyebrow: string; title: Html; lede: string; us: string; them: string; rows: [string, string, string][] };
  guarantee?: { eyebrow: string; title: Html; seal: string; sealNumber: string; sealUnit: string; items: { icon: IconName; t: string; d: string }[] };
  calculator?: { serviceSlug: string; projectSlug?: string };
  plans: Plan[];
  testimonials: { eyebrow: string; title: Html; lede: string; linkLabel?: string; items: Review[] };
  quote: {
    title: string;
    lede: string;
    checks: string[];
    assure: string;
    submit: string;
    districtPlaceholder: string;
    phonePlaceholder: string;
  };
  finalCta: { title: Html; lede?: string };
  faq: Faq[];
  areas: Area[];
  areasPage: { title: Html; lede: string };
  footer: { big: Html };
}

export const defineClient = (c: ClientConfig) => c;
