import { bindClickTracking } from './analytics';

/**
 * Revela elementos .reveal ao entrar na tela. Um único IntersectionObserver
 * para a página toda; desliga cada alvo depois de revelado.
 */
const els = document.querySelectorAll<HTMLElement>('.reveal');
if (els.length && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  els.forEach((el) => io.observe(el));
} else {
  els.forEach((el) => el.classList.add('in'));
}

/* Header muda de estado depois do topo (sombra/fundo) */
const header = document.querySelector<HTMLElement>('[data-header]');
if (header) {
  const sentinel = document.createElement('div');
  sentinel.style.cssText = 'position:absolute;top:0;height:80px;width:1px;pointer-events:none';
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => header.classList.toggle('scrolled', !e!.isIntersecting)).observe(sentinel);
}

bindClickTracking();
