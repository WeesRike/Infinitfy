/**
 * Construtores de dados estruturados (schema.org / JSON-LD).
 * Um único grafo por página, com @id estáveis — o Google liga as entidades
 * entre si (empresa ↔ site ↔ serviço ↔ página) e entende o negócio local.
 */
import { brand, contact, proof, areas, client, showPrices, type Service } from '@/config/site';

type Thing = Record<string, unknown>;

export const ids = (site: URL) => ({
  business: new URL('/#empresa', site).href,
  website: new URL('/#site', site).href,
  logo: new URL('/#logo', site).href,
});

export function businessNode(site: URL): Thing {
  const id = ids(site);
  const node: Thing = {
    '@type': ['HVACBusiness', 'LocalBusiness'],
    '@id': id.business,
    name: brand.fullName,
    legalName: brand.legalName,
    slogan: brand.tagline,
    description: brand.about,
    url: site.href,
    telephone: contact.phoneE164,
    email: contact.email,
    image: new URL('/og/default.png', site).href,
    logo: { '@type': 'ImageObject', '@id': id.logo, url: new URL('/icon-512.png', site).href, width: 512, height: 512 },
    priceRange: client.seo.priceRange,
    currenciesAccepted: 'BRL',
    paymentAccepted: client.seo.paymentAccepted,
    foundingDate: brand.foundingYear ? String(brand.foundingYear) : undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      addressRegion: contact.address.state,
      postalCode: contact.address.postalCode,
      addressCountry: contact.address.country,
    },
    geo: contact.geo ? { '@type': 'GeoCoordinates', latitude: contact.geo.lat, longitude: contact.geo.lng } : undefined,
    openingHoursSpecification: contact.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days.map((d) => `https://schema.org/${dayMap[d]}`),
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: [
      ...[...new Set(areas.map((a) => a.city))].map((c) => ({ '@type': 'City', name: c })),
      ...areas.flatMap((a) => a.neighborhoods.map((n) => ({ '@type': 'Place', name: `${n}, ${a.city}` }))),
    ],
    sameAs: Object.values(contact.social).filter(Boolean),
    knowsAbout: client.seo.knowsAbout,
  };
  if (proof.emitRatingSchema && proof.googleRating && proof.googleReviews) {
    node.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: proof.googleRating,
      reviewCount: proof.googleReviews,
      bestRating: 5,
    };
  }
  return node;
}

const dayMap: Record<string, string> = {
  Mo: 'Monday', Tu: 'Tuesday', We: 'Wednesday', Th: 'Thursday', Fr: 'Friday', Sa: 'Saturday', Su: 'Sunday',
};

export function websiteNode(site: URL): Thing {
  const id = ids(site);
  return {
    '@type': 'WebSite',
    '@id': id.website,
    url: site.href,
    name: brand.fullName,
    inLanguage: 'pt-BR',
    publisher: { '@id': id.business },
  };
}

export function webPageNode(url: URL, site: URL, title: string, description: string, type = 'WebPage'): Thing {
  return {
    '@type': type,
    '@id': `${url.href}#pagina`,
    url: url.href,
    name: title,
    description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': ids(site).website },
    about: { '@id': ids(site).business },
  };
}

export function serviceNode(service: Service, url: URL, site: URL): Thing {
  const node: Thing = {
    '@type': 'Service',
    '@id': `${url.href}#servico`,
    name: service.keyword,
    serviceType: service.name,
    description: service.metaDescription,
    provider: { '@id': ids(site).business },
    areaServed: areas.map((a) => ({ '@type': 'City', name: a.city })),
    url: url.href,
  };
  if (showPrices && service.priceFrom) {
    node.offers = {
      '@type': 'Offer',
      priceCurrency: 'BRL',
      price: service.priceFrom,
      priceSpecification: {
        '@type': 'PriceSpecification',
        priceCurrency: 'BRL',
        minPrice: service.priceFrom,
      },
      availability: 'https://schema.org/InStock',
    };
  }
  return node;
}

export function faqNode(items: readonly { q: string; a: string }[], url: URL): Thing {
  return {
    '@type': 'FAQPage',
    '@id': `${url.href}#faq`,
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

export function breadcrumbNode(trail: { name: string; href: string }[], site: URL, url: URL): Thing {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url.href}#trilha`,
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: new URL(t.href, site).href,
    })),
  };
}

export function articleNode(
  a: { title: string; description: string; published: Date; updated?: Date; author: string },
  url: URL,
  site: URL,
): Thing {
  return {
    '@type': 'Article',
    '@id': `${url.href}#artigo`,
    headline: a.title,
    description: a.description,
    datePublished: a.published.toISOString(),
    dateModified: (a.updated ?? a.published).toISOString(),
    author: { '@type': 'Person', name: a.author },
    publisher: { '@id': ids(site).business },
    mainEntityOfPage: { '@id': `${url.href}#pagina` },
    image: new URL('/og/default.png', site).href,
    inLanguage: 'pt-BR',
  };
}

export const graph = (...nodes: Thing[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
