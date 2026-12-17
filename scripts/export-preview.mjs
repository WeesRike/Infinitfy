/**
 * Exporta o build de um cliente como site estático numa SUBPASTA
 * (ex.: seusite.acoolmeia.com/climatizamaas/).
 *
 *   CLIENT=climatizamaas npm run build
 *   node scripts/export-preview.mjs ../seusite-previas/climatizamaas
 *
 * O que faz:
 *  • copia dist/client e remove o que o cliente não usa (planos, blog, obrigado…);
 *  • troca links absolutos ("/servicos") por relativos, para funcionar em qualquer pasta;
 *  • remove sitemap/manifest/CSP-meta (a prévia é noindex e servida como estática).
 */
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { execFileSync } from 'node:child_process';

const OUT = process.argv[2];
if (!OUT) throw new Error('Uso: node scripts/export-preview.mjs <pasta-de-saída>');
const SRC = 'dist/client';
const meta = JSON.parse(readFileSync(join(SRC, 'build-meta.json'), 'utf8'));

rmSync(OUT, { recursive: true, force: true });
cpSync(SRC, OUT, { recursive: true });
// Imagem de compartilhamento (WhatsApp) e ícones com o nome do cliente
execFileSync(process.execPath, ['scripts/generate-assets.mjs', join(SRC, 'build-meta.json'), OUT], { stdio: 'ignore' });
for (const p of [...meta.remove, 'build-meta.json', 'robots.txt', 'manifest.webmanifest', 'sitemap-index.xml', 'sitemap-0.xml']) {
  rmSync(join(OUT, p), { recursive: true, force: true });
}

const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));

const toRel = (url, root) => {
  const m = url.match(/^\/(?!\/)([^?#]*)([?#].*)?$/);
  if (!m) return url;
  let [, path, rest = ''] = m;
  if (path === '') path = 'index.html';
  else if (!/\.[a-z0-9]+$/i.test(path)) path = path.replace(/\/$/, '') + '/index.html';
  return root + path + rest;
};

// Links gerados por script (calculadora → orçamento) também viram relativos no clique.
const shim = (root) =>
  `<script>(()=>{const R=${JSON.stringify(root)};const rel=u=>{const m=u.match(/^\\/(?!\\/)([^?#]*)([?#].*)?$/);if(!m)return u;let p=m[1],r=m[2]||'';if(!p)p='index.html';else if(!/\\.[a-z0-9]+$/i.test(p))p=p.replace(/\\/$/,'')+'/index.html';return R+p+r};document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="/"]');if(a)a.setAttribute('href',rel(a.getAttribute('href')))},true)})()</script>`;

let pages = 0;
for (const file of walk(OUT).filter((f) => f.endsWith('.html'))) {
  const depth = relative(OUT, dirname(file)).split(sep).filter(Boolean).length;
  const root = depth ? '../'.repeat(depth) : './';
  let h = readFileSync(file, 'utf8');
  h = h.replace(/<meta http-equiv="content-security-policy"[^>]*>/i, '');
  h = h.replace(/<link rel="(manifest|sitemap)"[^>]*>/g, '');
  // links para páginas removidas caem no orçamento
  h = h.replace(/href="\/(planos-de-manutencao|blog)[^"]*"/g, 'href="/orcamento"');
  h = h.replace(/(href|src|action)="(\/[^"]*)"/g, (_, a, u) => `${a}="${toRel(u, root)}"`);
  h = h.replace(/url\(['"]?(\/fonts\/[^'")]+)['"]?\)/g, (_, u) => `url('${toRel(u, root)}')`);
  h = h.replace('<head>', '<head>' + shim(root));
  writeFileSync(file, h);
  pages++;
}
// módulos JS que importam outros por caminho absoluto
for (const file of walk(OUT).filter((f) => f.endsWith('.js'))) {
  const h = readFileSync(file, 'utf8');
  if (h.includes('"/_astro/')) writeFileSync(file, h.replaceAll('"/_astro/', '"./'));
}
// páginas removidas não podem continuar linkadas
const broken = [];
for (const file of walk(OUT).filter((f) => f.endsWith('.html'))) {
  const dir = dirname(file);
  for (const [, u] of readFileSync(file, 'utf8').matchAll(/href="(\.[^"#?]*)/g)) {
    if (!existsSync(join(dir, u))) broken.push(`${relative(OUT, file)} → ${u}`);
  }
}
console.log(`✓ ${meta.name}: ${pages} páginas em ${OUT}`);
if (broken.length) {
  console.error(`✗ ${broken.length} link(s) quebrado(s):\n  ` + [...new Set(broken)].slice(0, 20).join('\n  '));
  process.exitCode = 1;
}
