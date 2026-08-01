# Ronin Monorepo

Single source of truth for Ronin Concepts LLC software, built under the
**Ronin Quant** banner. Discipline, evidence-based systems, elite performance.

## Structure

```
apps/
  web/            @ronin/web    — Ronin Concepts landing page (Vite + React + Tailwind)
  supply-draft/                 — parked e-commerce template draft (future Ronin Supply reference)
packages/
  core/           @ronin/core   — canonical brand tokens, shared types, shared logic
  ui/             @ronin/ui     — shared components (populated when a second app lands)
```

Apps (roadmap order):

1. `apps/web` — landing page + lead capture ✅ shipped
2. `apps/nutrition` — precision-nutrition calculator ✅ shipped
3. `apps/logbook` — combat-athlete training-log PWA (next; Ronin Quant SaaS seed)

## Commands

```bash
npm install          # install all workspaces (run at repo root)
npm run dev          # start @ronin/web dev server
npm run build        # production build of @ronin/web → apps/web/dist
npm run lint         # lint @ronin/web
npx turbo build      # build all workspaces via Turborepo cache
```

Deploy: GitHub Pages from the `gh-pages` branch.

- Live site: https://guz007.github.io/ronin-monorepo/ (landing at `/`,
  calculator at `/nutrition/`)
- The branch is an assembled static bundle: `apps/web/dist` at the root,
  `apps/nutrition/dist` under `nutrition/`, plus an empty `.nojekyll`.
- Re-deploy after changes: rebuild both workspaces, reassemble the bundle,
  force-push `gh-pages`.

## Standards

- TypeScript everywhere; strict mode stays on.
- Brand tokens live in `packages/core/src/tokens.ts` — the canonical
  reference. `apps/web/tailwind.config.js` mirrors them; update both.
- Copy voice: no hype, no invented numbers, evidence before opinion.
- Every app ships on free-tier infrastructure until revenue says otherwise.
- Commits: conventional style (`feat:`, `fix:`, `chore:`), imperative mood.
