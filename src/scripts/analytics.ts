/**
 * Camada fina de eventos: empurra para o dataLayer (GTM / GA4 / Google Ads)
 * se ele existir. Sem dataLayer, não faz nada — o site não depende de terceiros.
 */
declare global {
  interface Window { dataLayer?: Record<string, unknown>[] }
}

export function track(event: string, params: Record<string, unknown> = {}) {
  window.dataLayer?.push({ event, ...params });
}

/** Cliques em qualquer elemento com data-track viram evento. */
export function bindClickTracking() {
  document.addEventListener('click', (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-track]');
    if (el) track('cta_click', { cta: el.dataset.track, href: (el as HTMLAnchorElement).href });
  });
}
