# Zéfiro Climatização: site de alta conversão para climatização e ar-condicionado

Este é um site modelo pensado para **vender**. A versão para celular foi desenhada primeiro, as páginas carregam em menos de 1 segundo e já vêm prontas para aparecer no Google. Ele inclui um backend de leads com anti-spam, pontuação de leads e um painel comercial. Os dados de marca e de negócio ficam reunidos num único arquivo de configuração, então dá para clonar o projeto para outro cliente em minutos.

| Lighthouse (celular) | Performance | Acessibilidade | Boas práticas | SEO |
| --- | :-: | :-: | :-: | :-: |
| Home, serviço, orçamento, blog | **100** | **100** | **100** | **100** |

LCP ≈ 0,9–1,0 s · CLS 0 · ~32 KB de HTML comprimido na home · sem nenhum script de terceiros.

---

## O que tem dentro

### Frontend focado em conversão
- **Hero com fluxo de ar generativo**: um canvas leve, de cerca de 2 KB, em que o ar "quente" vira "frio". O painel do hero desce de 34° para 23°.
- **Termostato interativo** que a pessoa arrasta para *sentir* a diferença. Ele é acessível pelo teclado e por leitor de tela, porque usa um `input range` nativo.
- **Calculadora de BTUs** com resultado instantâneo. Ela leva ao formulário já preenchido com o serviço e os BTUs.
- **Formulário de orçamento em 4 passos**: avança sozinho a cada toque, valida cada etapa, aplica máscara de WhatsApp e funciona até **sem JavaScript**.
- **Página de obrigado** com o protocolo e o botão *Continuar no WhatsApp*, que já leva a mensagem com o protocolo. Ela dispara o evento de conversão para Google Ads e GA4.
- **Barra de ação fixa na zona do polegar** (WhatsApp e Orçamento). Ela some quando o formulário aparece na tela.
- Gatilhos de valor: preço-âncora "a partir de", tabela "técnico avulso × nós", garantia por escrito com risco zero, planos com um plano em destaque (*decoy*) e urgência sazonal honesta.
- Detalhes técnicos: tipografia própria auto-hospedada com fallback ajustado (CLS 0), `prefers-reduced-motion` respeitado, menu sem JavaScript (Popover API) e CSP com hashes.

### SEO técnico e local
- Cada página tem title e description próprios, canonical, Open Graph com imagem e `robots` corretos.
- **JSON-LD em grafo único** com `@id` estáveis: `HVACBusiness`, `WebSite`, `WebPage`, `Service` com `Offer`, `FAQPage`, `BreadcrumbList`, `Article` e `OfferCatalog`.
- **Páginas locais por região** (`/atendimento/...`) com conteúdo único: bairros, tempo de chegada e particularidades da região.
- Blog em Markdown com 3 guias que atraem tráfego informacional (BTUs, limpeza e PMOC).
- `sitemap-index.xml`, `robots.txt`, HTML estático pré-renderizado (o Googlebot lê tudo sem executar JavaScript) e URLs limpas com redirecionamento 301 da versão com barra final.

### Backend
```
validação (zod) → honeypot → token HMAC anti-bot → Idempotency-Key → deduplicação por telefone
→ lead scoring (🔥 quente / 🌤️ morno / ❄️ frio + ticket estimado) → SQLite (WAL, migrações) → notificações em paralelo
```
- **Anti-spam sem CAPTCHA**, ou seja, sem atrito para o cliente. O token assinado vem com idade mínima e máxima, e o robô recebe uma resposta falsa de sucesso para não aprender nada.
- **Idempotência**: duplo clique ou rede instável nunca duplicam o lead.
- **Rate limit** por IP com janela deslizante. Erros seguem o padrão **RFC 9457** (`problem+json`).
- **Notificações** por webhook (n8n, Make, Zapier ou CRM, com assinatura HMAC), Telegram e e-mail (Resend). Cada canal é isolado: se um falha, os outros continuam saindo.
- **Painel `/admin`**: um mini-CRM com indicadores (leads em 7 dias, quentes aguardando, pipeline em R$), filtros, mudança de status com trilha de auditoria, botão de WhatsApp pronto e exportação CSV protegida contra injeção de fórmula.
- Logs estruturados em JSON, `/api/health`, cabeçalhos de segurança, compressão Brotli/gzip e cache imutável dos assets.

---

## Rodando

```bash
npm install
npm run dev          # http://localhost:4321
npm test             # 31 testes (cálculo, segurança, pipeline de leads, repositório)
npm run check        # verificação de tipos
npm run build && npm start   # produção (server.mjs)
```

Para ver o painel localmente, rode `ADMIN_USER=admin ADMIN_PASSWORD=uma-senha-forte npm run dev` e abra `/admin`.

## Layout Zéfiro para vários clientes

"Zéfiro" é o nome do **layout**. Cada empresa é um arquivo em `clients/<id>.ts` com todos os dados e textos dela (o formato está em `src/config/types.ts`). O layout não guarda nenhum dado de empresa.

```bash
CLIENT=climatizamaas npm run dev       # ver um cliente
CLIENT=climatizamaas npm run build     # gerar o site dele
```

Novo cliente: copie `clients/climatizamaas.ts`, troque os dados e rode com `CLIENT=<id>`. Chaves que mudam o comportamento:

| Chave | O que faz |
|---|---|
| `preview: { by: 'Acoolmeia' }` | faixa "Prévia criada pela…" no topo e página fora do Google (noindex) |
| `leadMode: 'whatsapp'` | o formulário monta a mensagem e abre o WhatsApp (não precisa de servidor) |
| `leadMode: 'api'` | backend completo de leads, painel `/admin` e notificações |
| `showPrices` | mostra ou esconde preços em serviços e calculadora |
| `features` | liga/desliga termostato, calculadora, comparativo, garantia, planos e blog |
| `theme` | cores da marca (sem isso, vale a paleta Zéfiro) |

### Prévia numa subpasta (ex.: seusite.acoolmeia.com/climatizamaas/)

```bash
CLIENT=climatizamaas SITE_URL=https://seusite.acoolmeia.com/climatizamaas npm run build
npm run export:preview -- ../seusite-previas/climatizamaas
```

O export troca os links por relativos, remove as páginas que o cliente não usa e gera a imagem de compartilhamento (a que aparece no WhatsApp) com o nome do cliente.

> Regras das prévias: só dados do Perfil do Google e do Instagram da empresa; depoimentos são trechos reais do Google; sem preços; cidades vizinhas como "confirme pelo WhatsApp"; marcas só em texto e só com relação real.

### Outros ajustes

1. **`src/content/blog/*.md`**: os artigos do blog (só com `features.blog`).
2. **`node scripts/generate-assets.mjs`**: gera de novo os ícones e a imagem de compartilhamento da marca Zéfiro.

> ⚠️ **Antes de publicar**: troque números, nota do Google e depoimentos por dados **reais**. Prova social inventada é propaganda enganosa (CDC, art. 37) e viola as diretrizes do Google. A política de privacidade é um modelo e deve ser revisada pelo jurídico.

## Deploy

**Node (Hostinger, VPS, Railway, Render, Fly):** rode `npm ci && npm run build`, depois `npm start` com as variáveis do `.env.example`. Atrás de um proxy, use `TRUST_PROXY=true`. Mantenha `DATABASE_PATH` num disco persistente.

**Docker:**
```bash
docker build -t zefiro .
docker run -p 4321:4321 -v zefiro-data:/data --env-file .env zefiro
```

**Serverless (Vercel/Netlify):** o disco desses serviços é efêmero, então o SQLite não persiste. Implemente `LeadRepository` (em `src/server/leads/repository.ts`) sobre Postgres/Supabase e troque o adaptador do Astro. O resto do backend não muda.

## Medição (Google Ads / GA4)

Instale o GTM e os eventos chegam via `dataLayer`: `quote_start`, `quote_step`, `generate_lead`, `conversion_lead` (página de obrigado, um por protocolo) e `cta_click` (qualquer elemento com `data-track`). Lembre-se de atualizar a CSP em `astro.config.mjs` e o aviso de cookies da política de privacidade.

## Estrutura

```
src/
  config/site.ts          ← tudo que muda por cliente
  components/sections/    ← Hero, Termostato, Serviços, Calculadora, Planos, FAQ…
  components/QuoteForm    ← formulário em etapas
  pages/                  ← home, serviços, regiões, blog, orçamento, obrigado, admin, api/*
  server/                 ← env, db, leads (schema/scoring/repo/service), notify, security
  lib/                    ← cálculo de BTU, formatação, JSON-LD
tests/                    ← vitest
server.mjs                ← servidor de produção (segurança, cache, compressão)
```
