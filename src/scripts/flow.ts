/**
 * "Fluxo de ar" generativo do hero: partículas seguem um campo de vetores
 * suave da esquerda (quente) para a direita (frio). ~2 KB, sem bibliotecas.
 * Pausa fora da tela e com a aba oculta; com reduced-motion vira um quadro estático.
 */
type P = { x: number; y: number; px: number; py: number; life: number; age: number; s: number };

const HOT = [255, 120, 70];
const COLD = [155, 231, 255];

export function startFlow(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  let w = 0, h = 0, raf = 0, running = false, t = 0;
  let ps: P[] = [];

  const spawn = (p?: P, anywhere = false): P => {
    const n = p ?? ({} as P);
    n.x = anywhere ? Math.random() * w : -10 - Math.random() * 60;
    n.y = Math.random() * h;
    n.px = n.x; n.py = n.y;
    n.age = 0;
    n.life = 280 + Math.random() * 420;
    n.s = 0.55 + Math.random() * 1.1;
    return n;
  };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(240, Math.max(70, (w * h) / 5200)));
    ps = Array.from({ length: count }, () => spawn(undefined, true));
  };

  const field = (x: number, y: number) => {
    const a = Math.sin(x * 0.0042 + t * 0.0009) + Math.cos(y * 0.006 - t * 0.0007 + x * 0.0013);
    return a * 0.55;
  };

  const step = () => {
    t++;
    // apaga suavemente o quadro anterior → rastro
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0,0,0,0.07)';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineWidth = 1.1;
    for (const p of ps) {
      p.px = p.x; p.py = p.y;
      const ang = field(p.x, p.y);
      p.x += Math.cos(ang) * p.s * 1.6 + 0.35;
      p.y += Math.sin(ang) * p.s * 1.1;
      p.age++;
      const k = Math.min(1, Math.max(0, p.x / w));
      const fade = Math.sin(Math.PI * Math.min(1, p.age / p.life));
      const r = HOT[0]! + (COLD[0]! - HOT[0]!) * k;
      const g = HOT[1]! + (COLD[1]! - HOT[1]!) * k;
      const b = HOT[2]! + (COLD[2]! - HOT[2]!) * k;
      ctx.strokeStyle = `rgba(${r | 0},${g | 0},${b | 0},${(0.1 + 0.32 * k) * fade})`;
      ctx.beginPath();
      ctx.moveTo(p.px, p.py);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
      if (p.x > w + 10 || p.y < -20 || p.y > h + 20 || p.age > p.life) spawn(p);
    }
  };

  const loop = () => {
    step();
    raf = requestAnimationFrame(loop);
  };
  const play = () => { if (!running && !reduce) { running = true; raf = requestAnimationFrame(loop); } };
  const pause = () => { running = false; cancelAnimationFrame(raf); };

  resize();
  if (reduce) {
    for (let i = 0; i < 160; i++) step();
    return;
  }

  let visible = true;
  new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; visible && !document.hidden ? play() : pause(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden || !visible ? pause() : play()));
  let rt = 0;
  addEventListener(
    'resize',
    () => {
      clearTimeout(rt);
      rt = window.setTimeout(() => {
        // no celular a barra de endereço muda a altura o tempo todo: ignora variações pequenas
        const r = canvas.getBoundingClientRect();
        if (Math.abs(r.width - w) > 1 || Math.abs(r.height - h) > 140) resize();
      }, 200);
    },
    { passive: true },
  );
  // começa depois do primeiro paint para não competir com o LCP
  if ('requestIdleCallback' in window) requestIdleCallback(play, { timeout: 800 });
  else setTimeout(play, 300);
}
