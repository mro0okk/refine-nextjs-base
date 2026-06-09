# Responsive guide

The base scales in **three layers** (§D). Pick the layer that matches the job.

## Single source of truth

Breakpoints live once, in `src/styles/globals.css` (`@theme`), and are mirrored by the JS
hook so CSS and JS never drift:

| token | px | Tailwind variant | `use-breakpoint` |
|---|---|---|---|
| `--breakpoint-sm` | 640 | `sm:` | `"sm"` |
| `--breakpoint-md` | 768 | `md:` | `"md"` |
| `--breakpoint-lg` | 1024 | `lg:` | `"lg"` |
| `--breakpoint-xl` | 1280 | `xl:` | `"xl"` |
| `--breakpoint-2xl` | 1536 | `2xl:` | `"2xl"` |

---

## Layer 1 — automatic rem scaling (default, zero effort)

`globals.css` rescales the root font-size by breakpoint:

```css
html { font-size: 14px; }                              /* mobile */
@media (min-width: 48rem) { html { font-size: 15px; } } /* md  ≥768 */
@media (min-width: 80rem) { html { font-size: 16px; } } /* xl  ≥1280 */
@media (min-width: 96rem) { html { font-size: 16px; } } /* 2xl ≥1536 */
```

Every Tailwind utility is in `rem`, so text **and** spacing scale together — just write
normal classes:

```tsx
<div className="p-4 gap-2 text-base">  // p-4 = 1rem = 14px on mobile → 16px on desktop
```

> Media-query `rem` is always relative to the browser's initial 16px, so the breakpoints
> stay fixed even as the root font-size changes.

**Tune overall density** → edit the four `font-size` steps above. That's the one knob.

---

## Layer 2 — explicit breakpoints (when layout changes, not just size)

CSS, via Tailwind responsive prefixes:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" />
<aside className="hidden lg:block" />
```

JS, via `use-breakpoint` (same px as the table above):

```tsx
import { useBreakpoint } from "@/hooks/use-breakpoint";

const { breakpoint, width, isAbove, isBelow } = useBreakpoint();
if (isBelow("md")) renderMobileNav();
```

Just need a mobile boolean? Use `useIsMobile()` from `@/hooks/use-mobile` (the same hook the
sidebar/user-menu use to switch to a Sheet/Popover).

Need an element's own size (not the viewport)? `use-resize`:

```tsx
import { useResize } from "@/hooks/use-resize";
const { ref, width, height } = useResize();
return <div ref={ref} />;
```

---

## Layer 3 — fluid `clamp()` (smooth scaling for headings/hero)

Tokens declared in `globals.css` `@theme`:

```css
--text-fluid-lg:  clamp(1.1rem, 1rem + 1vw, 1.5rem);
--text-fluid-xl:  clamp(1.5rem, 1.2rem + 2vw, 2.5rem);
--space-fluid-md: clamp(0.75rem, 0.5rem + 1.5vw, 1.5rem);
```

Usage:

```tsx
<h1 className="text-fluid-xl">Hero</h1>
<section className="p-(--space-fluid-md)">…</section>
```

Add a fluid token = one line in `@theme`. `--text-*` becomes a `text-*` font-size utility
automatically; other tokens are used with arbitrary-property syntax `p-(--token)`.

> ⚠️ Don't mix Layer 1 (stepped) and Layer 3 (fluid) on the **same** element — pick one.

---

## Which layer?

- Page just needs to breathe on big screens → do nothing (Layer 1).
- Columns/visibility change at a breakpoint → `md:` / `lg:` classes, or `use-breakpoint` for logic (Layer 2).
- A headline/hero should scale continuously → `text-fluid-*` / `p-(--space-fluid-md)` (Layer 3).
