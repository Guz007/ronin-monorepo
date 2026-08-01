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

Planned apps (roadmap order):

1. `apps/web` — landing page + lead capture (this repo, now)
2. `apps/nutrition` — precision-nutrition calculator (lead magnet / digital product seed)
3. `apps/logbook` — combat-athlete training-log PWA (Ronin Quant SaaS seed)

## Commands

```bash
npm install          # install all workspaces (run at repo root)
npm run dev          # start @ronin/web dev server
npm run build        # production build of @ronin/web → apps/web/dist
npm run lint         # lint @ronin/web
npx turbo build      # build all workspaces via Turborepo cache
```

Deploy: `apps/web/dist` is a plain static site — Vercel, Cloudflare Pages,
Netlify, or GitHub Pages all work. Free tiers are sufficient.

## Standards

- TypeScript everywhere; strict mode stays on.
- Brand tokens live in `packages/core/src/tokens.ts` — the canonical
  reference. `apps/web/tailwind.config.js` mirrors them; update both.
- Copy voice: no hype, no invented numbers, evidence before opinion.
- Every app ships on free-tier infrastructure until revenue says otherwise.
- Commits: conventional style (`feat:`, `fix:`, `chore:`), imperative mood.
