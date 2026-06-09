# Project structure

Reusable Next.js + Refine admin base. Strip the demo, flip a few knobs, ship.

## Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Refine 5** (`@refinedev/core`, `nextjs-router`, `simple-rest`, `kbar`, `devtools`)
- **Tailwind v4** + **shadcn/ui** (new-york) — `src/components/ui`
- next-themes · Zustand · react-hook-form + Zod · axios · dayjs · lucide · sonner
- Leaflet + react-leaflet (map module, default deps)
- Optional (not installed): antd, `@refinedev/antd`, firebase, `@tiptap/*`, dexie, socket.io-client

## Where things live

| Area | Path |
|---|---|
| **Config knobs** | `src/config/app.config.ts` (layout, palette, feature flags), `navigation.ts`, `site.ts` |
| **i18n** | `src/i18n/` — `config.ts`, `get-dictionary.ts`, `dictionary-provider.tsx`, `locales/{vi,en}.json` |
| **Theming** | `src/theme/` — `tokens.css` (THE color file), `palettes.ts`, `theme-provider.tsx` |
| **Layouts** | `src/layouts/` — `app-layout.tsx` (dispatcher), `sidebar-layout/`, `topnav-layout/`, `shared/` |
| **Providers** | `src/providers/` — `refine-provider.tsx`, `auth-provider/`, `data-provider/`, `access-control-provider/` |
| **API layer** | `src/apis/config/` — `axiosInstance.ts`, `method.ts` |
| **Modules** | `src/modules/` — `registry.ts` + `map/camera/websocket/markdown/crypto/firebase/offline-sync/antd` |
| **Hooks** | `src/hooks/` — `use-breakpoint`, `use-resize`, `use-media-query`, `use-mobile`, … |
| **Routes** | `src/app/[lang]/` — `(public)/`, `(auth)/`, `(app)/` (dashboard, settings, examples) |
| **Middleware** | `src/middleware.ts` — locale prefix + `(app)` auth guard |

## The one knob — `src/config/app.config.ts`

```ts
layout: "sidebar" | "topnav"   // switch the whole shell
defaultPalette: "default" | "ocean" | "violet"
features: { map, camera, firebase, websocket, crypto, markdown, offlineSync }  // gate modules + nav
```

## How to change…

- **Layout** → set `appConfig.layout`. Both layouts share `config/navigation.ts`.
- **Theming** → edit `src/theme/tokens.css`. Add a palette = 1 CSS block + 1 entry in `theme/palettes.ts`.
  - `mode` (light/dark) = `.dark` class via next-themes. `palette` = `data-palette` attr (no FOUC; set from cookie in the root layout).
- **Responsive** → 3 layers (auto rem scaling · explicit breakpoints · fluid `clamp()`). Full guide: [`docs/responsive.md`](docs/responsive.md). Density knob = root `font-size` scale in `src/styles/globals.css` (`@layer base`).
- **Add a language** → (1) add the code to `locales` in `i18n/config.ts`; (2) copy `vi.json` → `<code>.json`, translate values, keep keys; (3) register the loader in `get-dictionary.ts`. Missing keys break the build (`IDictionary = typeof vi`).
- **Auth/token** → access token in memory (`lib/auth-token.ts`), refresh in an httpOnly cookie via `app/api/auth/session/route.ts`, `auth=true` cookie for edge guards. The default auth provider is a **mock** — wire your API in `providers/auth-provider/auth-provider.client.ts`.
- **Modules** → enable in `appConfig.features`, install the optional dep (see each `modules/<m>/README.md`), and the `examples/<m>` route + nav item appear.

## Checklist for a new project

1. `config/app.config.ts` → `brandName`, `version`, `layout`, `defaultPalette`.
2. `.env` → `NEXT_PUBLIC_API_URL` (copy `.env.example`).
3. `theme/tokens.css` → brand palette.
4. `i18n/locales/*` → real copy; add/remove locales in `i18n/config.ts`.
5. Enable the modules you need; install their optional deps.
6. Replace the mock auth provider with your backend.
7. Register Refine `resources` in `providers/refine-provider.tsx`.

Search `// CUSTOMIZE:` for the spots meant to be edited per project.

## Commands

```bash
npm run dev          # dev server
npm run build        # production build (strict: lint + types enforced)
npm run check        # lint + typecheck
npm run cypress:run  # e2e (auth/i18n/smoke) — needs the dev server (or npm run e2e)
```
