# Klaq, site (klaq.app)

## Verificar

- `npm run typecheck` e `npm run build`
- `npm run dev` abre em http://localhost:3000
- Push na `main` publica em produção

## Design vem junto

As decisões ficam no KlaqApp/klaq-design, em `~/dev/klaq-design/DESIGN.md`. Página nova, seção nova,
redesenho ou animação: siga a skill `dsm-ui` do app, em
`~/dev/temperatura_maxima/.claude/skills/dsm-ui/SKILL.md`.
Mostre opções e espere a escolha antes de implementar.

## Armadilhas

- A home (`src/components/home/`) tem documento e CSS próprios; as páginas de suporte e legais usam o
  design system de `src/dsm/`. Mudança numa não chega à outra.
- `src/dsm/tokens.css` é gerado de `tokens.json`. Os valores vêm do app e têm que bater com ele.
- Texto sempre em português e inglês (`src/i18n/dictionaries/`).

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
