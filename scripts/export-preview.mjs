/**
 * Exporta o build de um cliente como site estático numa SUBPASTA
 * (ex.: seusite.acoolmeia.com/climatizamaas/).
 *
 *   CLIENT=climatizamaas npm run build
 *   node scripts/export-preview.mjs ../seusite-previas/climatizamaas
 *
 * O que faz:
 *  • copia dist/client e remove o que o cliente não usa (planos, blog, obrigado…);
 *  • põe a pasta em todos os links ("/servicos" → "/climatizamaas/servicos/");
 *    a pasta é o nome da pasta de saída, ou --base /outra/
 *  • remove sitemap/manifest/CSP-meta (a prévia é noindex e servida como estática).
 */
import { cpSync, existsSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { basename, join, relative } from 'node:path';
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

// Pasta pública da prévia: /climatizamaas/ (padrão = nome da pasta de saída)
const baseArg = process.argv.indexOf('--base');
const BASE = (baseArg > 0 ? process.argv[baseArg + 1] : `/${basename(OUT.replace(/\/+$/, ''))}/`).replace(/\/?$/, '/');

// "/servicos" → "/climatizamaas/servicos/"  ·  "/" → "/climatizamaas/"
const withBase = (url) => {
  const m = url.match(/^\/(?!\/)([^?#]*)([?#].*)?$/);
  if (!m || url.startsWith(BASE)) return url;
  let [, path, rest = ''] = m;
  if (path && !/\.[a-z0-9]+$/i.test(path) && !path.endsWith('/')) path += '/';
  return BASE + path + rest;
};

// Links montados por script (ex.: calculadora → orçamento) ganham a pasta no clique.
const shim = `<script>(()=>{const B=${JSON.stringify(BASE)};document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="/"]');if(!a)return;const h=a.getAttribute('href');if(h.startsWith('//')||h.startsWith(B))return;const m=h.match(/^\\/([^?#]*)(.*)$/);let p=m[1];if(p&&!/\\.[a-z0-9]+$/i.test(p)&&!p.endsWith('/'))p+='/';a.setAttribute('href',B+p+m[2])},true)})()</script>`;

// logos de outros clientes ficam de fora
const allHtml = walk(OUT).filter((f) => f.endsWith('.html')).map((f) => readFileSync(f, 'utf8')).join('\n');
if (existsSync(join(OUT, 'logos'))) {
  for (const f of readdirSync(join(OUT, 'logos'))) if (!allHtml.includes(`/logos/${f}`)) rmSync(join(OUT, 'logos', f));
}

let pages = 0;
for (const file of walk(OUT).filter((f) => f.endsWith('.html'))) {
  let h = readFileSync(file, 'utf8');
  h = h.replace(/<meta http-equiv="content-security-policy"[^>]*>/i, '');
  h = h.replace(/<link rel="(manifest|sitemap)"[^>]*>/g, '');
  // links para páginas removidas caem no orçamento
  h = h.replace(/href="\/(planos-de-manutencao|blog|obrigado)[^"]*"/g, 'href="/orcamento"');
  h = h.replace(/(href|src|action)="(\/[^"]*)"/g, (_, a, u) => `${a}="${withBase(u)}"`);
  h = h.replace(/url\(['"]?(\/fonts\/[^'")]+)['"]?\)/g, (_, u) => `url('${withBase(u)}')`);
  h = h.replace('<head>', '<head>' + shim);
  writeFileSync(file, h);
  pages++;
}
// módulos JS que importam outros por caminho absoluto
for (const file of walk(OUT).filter((f) => f.endsWith('.js'))) {
  const h = readFileSync(file, 'utf8');
  if (h.includes('"/_astro/')) writeFileSync(file, h.replaceAll('"/_astro/', `"${BASE}_astro/`));
}
// nenhum link pode apontar para página que não existe
const broken = [];
for (const file of walk(OUT).filter((f) => f.endsWith('.html'))) {
  for (const [, u] of readFileSync(file, 'utf8').matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (u.startsWith('//')) continue;
    if (!u.startsWith(BASE)) { broken.push(`${relative(OUT, file)} → ${u} (fora da pasta)`); continue; }
    const local = join(OUT, u.slice(BASE.length));
    if (!existsSync(local) && !existsSync(join(local, 'index.html'))) broken.push(`${relative(OUT, file)} → ${u}`);
  }
}
console.log(`✓ ${meta.name}: ${pages} páginas em ${OUT} (servidas em ${BASE})`);
if (broken.length) {
  console.error(`✗ ${broken.length} link(s) quebrado(s):\n  ` + [...new Set(broken)].slice(0, 20).join('\n  '));
  process.exitCode = 1;
}
