# klaq-pages

Landing page, support/FAQ, privacy policy, terms and account deletion page for [Klaq](https://klaq.app) — Next.js static export served by GitHub Pages.

```sh
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

- **Links** (App Store, Google Play, beta sign-up, donation, social, contact): `src/config/site.ts`. An empty store URL shows the badge as "Coming soon"; an empty beta or donation URL makes the button open an email; an empty social URL hides the icon.
- **Copy**: `src/i18n/dictionaries/{en,pt-br}.ts`. `pt-br` is typed against `en`, so a missing key fails the build.
- **Legal & support texts**: `src/content/legal/{en,pt-br}/*.md` (support, privacy, terms, delete-account), rendered at build time. The effective date lives only in `legal.effective` in the dictionaries.
- **URLs**: English is unprefixed (`/support/`, `/privacy/`, `/terms-and-conditions/`, `/delete-account/` — registered on the stores), Portuguese lives under `/pt-br/`. `/support/` serves as the App Store Support URL, and `/delete-account/` is a real page (Google Play requires it to explain what is deleted and kept), with the button to the request form.
- **Deploy**: `.github/workflows/deploy.yml` builds and publishes on every push to `main` (Pages source must be set to *GitHub Actions*).

## Home

A home (`/` e `/pt-br/`) é **A pilha**: fitas, livros e cartuchos em 3D que caem com física e se
arrumam conforme a página rola, até a cena do celular.

- **Código:** `src/components/home/`. `HomePage.tsx` tem o texto e os botões (funcionam sem o 3D),
  `HomeClient.tsx` cuida do menu e do painel do beta e carrega `pile/` (three.js + Rapier) depois.
- **Estilo:** `home.css`. A home tem documento próprio (`HomeDocument.tsx`), separado do CSS das
  páginas legais.
- **Lojas:** no iPhone aparece o botão da App Store; no Android, o do beta; no computador, os dois.
  O outro link fica menor, embaixo. `/#beta` abre o painel direto. Ao preencher `playStoreUrl` em
  `src/config/site.ts`, o botão do Android passa a abrir o Google Play.
- **Movimento:** no celular, a gravidade da pilha segue o acelerômetro (`pile/motion.js`). No Android
  começa sozinho; no iPhone, o Safari pede permissão no toque em "Sacudir a pilha".
- **Arte:** tudo é desenhado em código. O único print é a retrospectiva, em `public/home/ano-*.webp`.

## Design system

As páginas de suporte e legais usam o mesmo design system do app: **Klaq (Luna v2)**, publicado como o artefato
"Klaq" (Design System). Dois arquivos vêm de lá sem edição:

- `src/dsm/tokens.json` — cores (temas escuro, claro, livros e jogos), tipo, espaço, raio,
  sombra, movimento e efeitos. Os mesmos valores do app (`lib/core/theme/app_theme.dart`,
  `lib/core/dsm/luna_metrics.dart`, `luna_typography.dart`).
- `src/dsm/bundle.css` — os componentes web (`.k-btn`, `.k-card`, `.k-list`, `.k-glass`,
  `.k-notice`, `.k-progress`, `.k-swatch`, ...), com as medidas dos widgets do app.

`src/dsm/tokens.css` é gerado por `npm run dsm:tokens` (roda sozinho antes de `dev` e
`build`) e **não se edita à mão**. `src/app/globals.css` só compõe as páginas.

O destaque padrão é o **ciano** (`highlight-cyan`), como no app (`HighlightStyle.cyan` em
`lib/core/config/feature_flags.dart`). O antigo "mint" saiu do app; o `tokens.json` daqui já foi
alinhado aos valores do Dart (`app_theme.dart`), então o artefato do design system precisa receber a
mesma mudança na próxima atualização.

Regras: conteúdo opaco (`--elev`), vidro só no header e no que flutua sobre imagem, dourado só
na nota, tipografia pela escala (`font: var(--t-<estilo>)`), cor/raio/espaço/duração só por
token. Para mudar um valor, altere o token no design system (e no Dart), copie o
`tokens.json` para cá e regenere.
