# CLAUDE.md

Guidance for Claude/agents working in this repo.

## What this is

A **reusable Next.js 15 + Refine 5 admin base template**. The intent: copy the repo, flip
a few knobs in `src/config/`, strip the demo, and start a new admin app on a clean shell.
It is a base, not a product — modules are stubs, the auth provider is a mock.

## Commands

```bash
npm run dev          # dev server (refine dev)
npm run build        # production build (strict)
npm run check        # lint + typecheck (run before committing)
npm run typecheck    # tsc --noEmit
npm run lint         # next lint
npm run cypress:run  # e2e specs (needs a running server) — or `npm run e2e`
```

## Architecture (where to look)

- **`src/config/`** — the knobs. `app.config.ts` (layout variant, palette, feature flags,
  brand, version), `navigation.ts` (one menu for both layouts), `site.ts`.
- **`src/theme/`** — theming source of truth. `tokens.css` holds **all** color tokens +
  the real dark values + palettes; `palettes.ts` is the switcher registry.
- **`src/i18n/`** — custom typed dictionaries (NOT i18next): `IDictionary = typeof vi`,
  zero-runtime, tree-shakeable. `config.ts` lists locales; loaders in `get-dictionary.ts`.
- **`src/layouts/`** — `app-layout.tsx` dispatches on `appConfig.layout` to `sidebar-layout`
  or `topnav-layout`; `shared/` holds the user-menu + switchers used by both.
- **`src/modules/`** — optional demo modules gated by `appConfig.features`; `registry.ts`
  lazy-loads them. Heavy deps are optional peers loaded behind dynamic import.
- **`src/providers/`** — Refine wiring (`refine-provider.tsx`), auth (client mock + server
  check), data (simple-rest), access-control (stub).

## Conventions

- **shadcn/ui (new-york) is the default UI**; Ant Design is an optional adapter (`docs/antd.md`).
- **Theming via tokens** — never hardcode colors; use the CSS tokens in `theme/tokens.css`.
  `mode` = `.dark` (next-themes); `palette` = `data-palette` attribute (independent axis).
- **Responsive via rem** — root font-size scale in `globals.css`; write normal Tailwind classes.
- **i18n** — custom typed dicts; a missing key in any locale **breaks the build** (by design).
- **Optional deps** — antd, firebase, `@tiptap/*`, dexie, socket.io-client are optional peers;
  module code must not statically import them (use the README's wiring or `optionalImport`).
- Search `// CUSTOMIZE:` for per-project edit points.

## "Change X → edit Y"

| Want | Edit |
|---|---|
| Switch layout | `config/app.config.ts` → `layout` |
| Brand / version | `config/app.config.ts` |
| Colors / dark / palette | `theme/tokens.css` (+ `theme/palettes.ts` for a new palette) |
| Menu items | `config/navigation.ts` |
| Density / responsive | `styles/globals.css` (`@layer base` font-size scale) |
| Add a language | `i18n/config.ts` + `i18n/locales/*` + `i18n/get-dictionary.ts` |
| Real auth | `providers/auth-provider/auth-provider.client.ts` (replace mock) |
| Refine resources | `providers/refine-provider.tsx` |
| Enable a module | `config/app.config.ts` → `features.*` (+ install its optional dep) |

## Notes

- `next.config.mjs` enforces lint + type errors at build time (strict). Don't re-add
  `ignoreDuringBuilds` / `ignoreBuildErrors`.
- The default auth provider is a **mock** (any email + password logs in) so the demo flow
  works — replace it before shipping.

## Git

End commit messages with the co-author trailer:
`Co-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>`
