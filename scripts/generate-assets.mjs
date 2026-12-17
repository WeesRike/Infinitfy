/**
 * Gera ícones PNG e a imagem Open Graph a partir de HTML, usando o Chromium.
 *   node scripts/generate-assets.mjs
 * Rode de novo sempre que mudar nome, cores ou slogan da marca.
 */
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync } from 'node:fs';

const font = (f) => `data:font/woff2;base64,${readFileSync(`public/fonts/${f}`).toString('base64')}`;
const css = `
@font-face{font-family:B;src:url(${font('bricolage.woff2')});font-weight:200 800}
@font-face{font-family:I;src:url(${font('instrument-sans.woff2')});font-weight:400 700}
*{margin:0;box-sizing:border-box}body{background:#06101b}`;
const mark = (stroke = '#9be7ff', w = 2.6) =>
  `<svg viewBox="0 0 32 32" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"><path d="M5 10.5h14a3.6 3.6 0 1 0-3.6-3.6"/><path d="M5 16h22"/><path d="M5 21.5h10.5a3.6 3.6 0 1 1-3.6 3.6"/></svg>`;

const icon = (size) => `<style>${css} .i{width:${size}px;height:${size}px;display:grid;place-items:center;background:radial-gradient(circle at 70% 20%,#123049,#06101b 70%)} .i svg{width:62%}</style><div class="i">${mark()}</div>`;

const og = `<style>${css}
.o{width:1200px;height:630px;position:relative;overflow:hidden;color:#f2f6f8;font-family:I;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;
background:radial-gradient(70% 90% at 95% 0%,rgba(95,208,245,.35),transparent 60%),radial-gradient(60% 80% at 0% 100%,rgba(255,107,61,.25),transparent 60%),#06101b}
.logo{display:flex;align-items:center;gap:14px;font:650 40px B;letter-spacing:-.05em}.logo svg{width:48px}
h1{font:600 92px/0.95 B;letter-spacing:-.05em;max-width:12ch}
h1 span{background:linear-gradient(100deg,#ff6b3d,#ffb547 30%,#9be7ff 70%);-webkit-background-clip:text;color:transparent}
.row{display:flex;justify-content:space-between;align-items:flex-end;font-size:26px;color:#93a7b8}
.t{font:300 200px/0.8 B;letter-spacing:-.06em;color:#d8f4ff;position:absolute;right:70px;top:150px;text-shadow:0 0 80px rgba(155,231,255,.5)}
.t sup{font-size:48px;color:#9be7ff;font-weight:500}
</style><div class="o"><div class="logo">${mark()} zéfiro</div><div class="t">23<sup>°C</sup></div>
<h1>Deixe o <span>verão</span> do lado de fora.</h1>
<div class="row"><span>Instalação · Manutenção · Higienização · PMOC</span><span>São Paulo</span></div></div>`;

const browser = await chromium.launch();
const page = await browser.newPage();
const shot = async (html, w, h, path) => {
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path, clip: { x: 0, y: 0, width: w, height: h } });
  console.log('✓', path);
};
await shot(og, 1200, 630, 'public/og/default.png');
for (const [s, p] of [[32, 'public/favicon-32.png'], [180, 'public/apple-touch-icon.png'], [192, 'public/icon-192.png'], [512, 'public/icon-512.png']]) {
  await shot(icon(s), s, s, p);
}
await browser.close();
