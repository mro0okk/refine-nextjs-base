# BASE TEMPLATE SPEC — Next.js 14 + Refine Admin Base

> **Mục đích file này:** Đây là bản đặc tả (design spec) để Claude/agent gen code biến repo này thành một **base/template tái sử dụng**. Bóc phần nghiệp vụ, giữ hạ tầng, chuẩn hóa cấu trúc — để mỗi job mới chỉ cần copy cả repo (kèm `CLAUDE.md`) là có khung sạch.
>
> **Cách dùng:** Đưa cả repo + file này cho Claude. Yêu cầu thực hiện theo các Phase ở cuối (§ "Thứ tự thực hiện"). Chỉ gen code khung; **không** cần `npm install` deps optional. Mỗi module là stub đủ chạy demo, không phải production.
>
> **Stack hiện tại:** Next.js 14.2 (App Router), React 18.3, Refine 4.57 (`@refinedev/core`, `nextjs-router`, `simple-rest`, `react-hook-form`), Tailwind v4 (`@tailwindcss/postcss`, CSS vars ở `src/styles/globals.css`), shadcn new-york (~44 component ở `src/components/ui`), Zustand 5, TanStack Query 5 + Table 8, RHF 7 + Zod 3, axios, dayjs, lodash, js-cookie, jwt-decode, leaflet + react-leaflet, lucide, sonner, next-themes, react-dropzone, embla, swiper, input-otp. Alias `@/*` → `src/*`.

---

## Quyết định thiết kế (đã chốt)

1. **Giữ Next.js 14 App Router** (không chuyển Vite) — tận dụng SSR/SEO + i18n theo URL + middleware sẵn có.
2. **Xóa sạch code domain, giữ hạ tầng** — base sạch.
3. **Ant Design + Refine = module tùy chọn + hướng dẫn** (shadcn là mặc định; antd KHÔNG vào deps mặc định).
4. **Markdown editor = TipTap.**

**Nguyên tắc xuyên suốt:**
- Phát triển *từ* cấu trúc hiện có, không đập đi xây lại.
- Install mặc định phải **gọn**: deps nặng/tùy chọn (antd, firebase, `@tiptap/*`, dexie, socket client) **không** vào `dependencies` mặc định — đứng sau bước "bật module" có hướng dẫn.
- **Single source of truth**: 1 file color-token, 1 thang breakpoint/scale, 1 file `config/app.config.ts` cho layout + feature flags.
- **Vietnamese-first**: base locales `vi` (mặc định) + `en`; bỏ `fr`.
- Rải chú thích `// CUSTOMIZE:` ở những chỗ cần sửa cho mỗi project mới (note nhẹ, không phình code).

---

## Hiện trạng cần sửa (đã xác minh trong code)

| Vùng | Vấn đề | File |
|---|---|---|
| Theming | `:root` và `.dark` **trùng giá trị** → dark mode vô tác dụng; gradient/hex hardcode rải rác; trùng khai báo `--text-xl` | `src/styles/globals.css` (dòng 80-150, 186-239, 70-74) |
| Responsive | Chỉ co font-size dưới 767px, chưa có thang theo breakpoint | `src/styles/globals.css` (dòng 160-164) |
| Auth | Token lưu **cả** localStorage (`accessToken/refreshToken/role`) **và** cookie (`auth/user`); redirect lệch: `login`→`/admin`, `check`→`/customer`, server→`/auth/login`, route thật là `/login` | `src/providers/auth-provider/*.ts`, `src/apis/config/axiosInstance.ts` |
| i18n | `x-language` hardcode `"vi"`; chỉ có `en/fr` (thiếu `vi`); dict + locale config nằm rải | `src/apis/config/axiosInstance.ts:41`, `src/app/[lang]/dictionaries/*`, `src/lib/constants.ts` |
| Build | `next.config.js` đang `ignoreDuringBuilds` + `ignoreBuildErrors` (che lỗi) | `next.config.js:18-19` |
| Layout | Nhiều layout gắn domain; chưa có layout admin tổng quát | `src/app/[lang]/(private)/**` |

---

## Cấu trúc thư mục đích (`src/`)

```
src/
├── app/[lang]/
│   ├── layout.tsx                    # GIỮ: chuỗi provider gốc (sửa import + script chống FOUC palette)
│   ├── (auth)/                       # ĐỔI TÊN từ (auth-user): login/register/forgot-password
│   ├── (public)/                     # de-brand; giữ redirect authed -> /dashboard
│   └── (app)/                        # ĐỔI TÊN từ (private): vùng admin đã đăng nhập
│       ├── layout.tsx                # <Authenticated> + <AppLayout/> (xem §B)
│       ├── dashboard/page.tsx        # trang mẫu
│       ├── examples/{map,camera,websocket,markdown,offline-sync}/page.tsx
│       └── settings/                 # 2-cột generic (de-brand từ setting/ cũ)
├── config/                           # MỚI — một chỗ chỉnh hành vi
│   ├── app.config.ts                 # layout variant, feature flags, version, brand, defaultPalette
│   ├── navigation.ts                 # menu items dùng chung cho cả 2 layout
│   └── site.ts                       # title, description, defaultLocale
├── i18n/                             # MỚI — gom i18n (xem §F)
│   ├── config.ts                     # locales, defaultLocale, type Locale
│   ├── get-dictionary.ts             # loader server-only (từ app/[lang]/dictionaries.ts)
│   ├── dictionary-provider.tsx       # từ components/dictionaries-provider.tsx
│   └── locales/{vi.json, en.json}    # vi = master; en chuyển từ dictionaries/en.json
├── layouts/                          # MỚI — 2 layout admin (xem §B)
│   ├── app-layout.tsx                # đọc app.config.layout, chọn variant
│   ├── sidebar-layout/{index,app-sidebar,app-header}.tsx     # Layout 1
│   ├── topnav-layout/{index,top-nav}.tsx                     # Layout 2
│   └── shared/{user-menu,language-switcher,theme-toggle,palette-switcher,version-info}.tsx
├── theme/                            # MỚI — nguồn chân lý theming (xem §C)
│   ├── tokens.css                    # tất cả palette + dark THẬT (FILE chính)
│   ├── palettes.ts                   # registry palette cho switcher
│   └── theme-provider.tsx            # từ components/theme-providers.tsx (mở rộng)
├── modules/                          # MỚI — module demo/tùy chọn (xem §G)
│   ├── registry.ts                   # registry lazy-load + cờ enabled
│   └── {map,camera,firebase,websocket,crypto,markdown,offline-sync}/
├── providers/                        # GIỮ, gọn lại
│   ├── refine-provider.tsx           # CHUYỂN từ components/refine-provider.tsx
│   ├── auth-provider/{*.client.ts,*.server.ts}              # rework §E
│   ├── data-provider/index.ts        # reset về simple-rest mặc định
│   └── access-control-provider/index.ts                     # GIỮ stub
├── apis/config/{axiosInstance,index,method}.ts              # GIỮ; sửa x-language + token §E
├── components/
│   ├── ui/                           # GIỮ TOÀN BỘ ~44 shadcn primitives
│   └── {tailwind-indicator,safe-image,button-logout,icons}.tsx   # chỉ giữ phần generic
├── hooks/                            # GIỮ generic; THÊM use-breakpoint.ts, use-resize.ts (§D,§H)
├── lib/{utils,constants,fonts}.ts    # bỏ domain; tách utils.ts khỏi import dictionary
├── services/{auth.service,upload.service,user.service}.ts   # rút gọn về generic
├── stores/{index,use-ui.store}.ts    # bỏ useCustomer.store.ts
├── types/                            # bỏ domain; giữ index/auth/dictionary/upload
├── styles/globals.css                # import theme/tokens.css; thang responsive (§D)
├── env.js                            # GIỮ (thêm biến optional cho firebase/socket)
└── middleware.ts                     # GIỮ; trỏ locale về @/i18n/config (§E,§F)
```

Alias `@/*` → `src/*` đã phủ mọi thư mục mới — **không cần sửa `tsconfig.json`**.

---

## §A. Strip domain

Xóa file nghiệp vụ + route domain, **grep từng symbol trước khi xóa** để bắt import treo:
- **components**: toàn bộ `Kyc*`, `Proof*`, `*Document*`, `LegalLayout`, `LegalRepresentative*`, `PersonalDetails`, `OtherInformation`, `OTPVerification`, `VerifyIdentity`, `FilterButtons`, `LayoutWrapper`, `common-topbar`, `search-input`, `ProjectItem`; toàn bộ `components/NonAuth/*`; `components/dashboard-sidebar.tsx` (tổng quát hóa thành `layouts/sidebar-layout/app-sidebar.tsx`).
- **routes**: `app/[lang]/(private)/customer/**`, `legal/**`, `(public)/(home)/components/**`, `dashboard/**` cũ.
- **providers**: `data-provider/{project,region,verify-user}.provider.ts` → reset `data-provider/index.ts` về `dataProviderSimpleRest(NEXT_PUBLIC_API_URL)`; xóa `resources` domain (`projects`/`regions`) trong `refine-provider.tsx`.
- **services**: `legal.service.ts`, `map.service.ts` (chuyển vào `modules/map`); giữ `user.service.ts` slim (`getMe`).
- **stores/types**: `useCustomer.store.ts`; `types/{customer,region,verify-account,leaflet}.type(s).ts`.

**Điểm coupling phải gỡ (đã xác minh):**
- `lib/utils.ts` import `en/fr.json` → tách ra, util không phụ thuộc dictionary.
- `auth-provider.client.ts:12` import `ApiError` từ `(auth-user)/register/page` → chuyển `ApiError` vào `types/`.
- `components/Maps/*` → chuyển sang `modules/map/`.

---

## §B. Hệ thống 2 Layout

**Cờ chuyển — `config/app.config.ts`** (núm duy nhất mỗi project lật):
```ts
export const appConfig = {
  brandName: "Admin Base",
  version: "0.1.0",
  layout: "sidebar" as "sidebar" | "topnav",   // <-- núm chuyển layout
  defaultPalette: "default",
  features: { map:false, camera:false, firebase:false, websocket:false,
              crypto:false, markdown:false, offlineSync:false },
}
```

- **Dispatcher** `layouts/app-layout.tsx`: đọc `appConfig.layout` → render `<SidebarLayout>` hoặc `<TopNavLayout>`, truyền `nav` từ `config/navigation.ts` + `children`. `app/[lang]/(app)/layout.tsx` bọc trong `<Authenticated key="app" redirectOnFail="/login">` (dùng lại pattern `(private)/layout.tsx` cũ).
- **Layout 1 (sider trái + header)**: tái dùng `components/ui/sidebar.tsx` *nguyên trạng* — đã có `collapsible="icon"`, lưu trạng thái cookie `sidebar_state`, mobile Sheet, phím tắt `b`. `app-sidebar.tsx` tổng quát hóa từ `dashboard-sidebar.tsx` cũ, lấy item từ `config/navigation.ts`, active theo `usePathname`. `app-header.tsx` = `SidebarTrigger` trái, spacer, `<UserMenu/>` ngoài cùng phải.
- **Layout 2 (sider gộp vào header)**: không sider. `top-nav.tsx` = brand trái, nav ngang (cùng `config/navigation.ts`) giữa, `<UserMenu/>` ngoài cùng phải (cùng component, cùng vị trí Layout 1). Mobile gộp nav vào `ui/sheet.tsx`. Cả 2 layout dùng chung mảng `nav` → đổi variant không phải sửa menu.

**Bảng hover avatar — `layouts/shared/user-menu.tsx`**: tổng quát hóa từ component `SettingUser` trong `(private)/header.tsx` cũ (đã wiring `Popover` + `useGetIdentity` + `useLogout` + `Select` ngôn ngữ). Bỏ phần KYC/customer-route, giữ khung. Dùng `HoverCard` (`ui/hover-card.tsx`) mở khi hover desktop, `Popover`/`Sheet` mobile (gate `use-mobile`). Bảng chứa các slot nhỏ trong `layouts/shared/`:
1. `language-switcher.tsx` — `Select` theo locales từ `i18n/config`; gọi `onChangeLanguage` của `useDictionary()`.
2. `version-info.tsx` — đọc `appConfig.version`.
3. `theme-toggle.tsx` — ngày/đêm qua `next-themes` `useTheme()`.
4. `palette-switcher.tsx` — đổi bảng màu toàn UI (§C).
5. Link Settings + Logout (dùng lại `components/button-logout.tsx`).

---

## §C. Theming + Color tokens

Hai trục độc lập:
- **mode** = class `.dark`, do `next-themes` quản.
- **palette** = thuộc tính `data-palette="..."` trên `<html>`.

**`src/theme/tokens.css` là FILE chính** (chỗ dễ tìm nhất). Tổ hợp 2 trục chọn block token:
```css
@theme inline { /* chuyển block map --color-* từ globals.css:18-78 sang đây */ }

:root, [data-palette="default"]                 { /* light tokens */ }
[data-palette="default"].dark                   { /* dark tokens THẬT (đậm hơn) */ }
[data-palette="ocean"]  { … }   [data-palette="ocean"].dark  { … }
[data-palette="violet"] { … }   [data-palette="violet"].dark { … }
```
Mỗi palette định nghĩa **đủ bộ token** component đang dùng (`--background --foreground --primary --secondary --muted --accent --destructive --border --input --ring --sidebar-* --chart-* --tertiary`); biến thể `.dark` cấp giá trị tối thật → sửa bug dark mode. Xóa class gradient/hex hardcode (`customer-header-bg`, `user-header-bg`, `feedback-item-bg`...) — phần lớn thuộc UI domain đã strip.

- **Registry** `theme/palettes.ts`: `[{ id:"default", label, swatch }, …] as const` + `type PaletteId`. Thêm palette = 1 block CSS trong `tokens.css` + 1 entry ở đây.
- **Switcher đọc/ghi** (`palette-switcher.tsx`): ghi `document.documentElement.setAttribute("data-palette", id)` + lưu `localStorage("palette")` và cookie `palette`. Đọc lúc load bằng **inline script chống FOUC** trong `<head>` của `app/[lang]/layout.tsx` (đặt `data-palette` từ cookie trước hydrate — cùng kỹ thuật next-themes cho `.dark`).
- **next-themes**: giữ `attribute="class"` + `enableSystem`, chỉ quản light/dark. Palette là attribute độc lập → không xung đột. `globals.css` thêm `@import "../theme/tokens.css";` ngay sau `@import "tailwindcss"`.

---

## §D. Hệ thống Responsive scaling

**Cách tiếp cận: thang `font-size` gốc theo breakpoint + spacing theo rem.** Vì mọi utility Tailwind (`p-4`, `gap-2`, `text-sm`) tính bằng `rem`, đổi `font-size` của `html` sẽ **rescale text + spacing đồng bộ**, không sửa từng component — đúng yêu cầu "text/khoảng cách giãn nở theo breakpoint", tôn trọng mốc "xxl thì 1rem = 16px".

Thay rule hiện tại (`@media (max-width:767px){html{font-size:.875rem}}`) bằng thang đầy đủ trong `@layer base`:
```css
html { font-size: 14px; }                                  /* base / mobile (1em ≈ 14/16 rem) */
@media (min-width: 768px)  { html { font-size: 15px; } }   /* md */
@media (min-width: 1280px) { html { font-size: 16px; } }   /* xl */
@media (min-width: 1536px) { html { font-size: 16px; } }   /* xxl: mốc 1rem = 16px */
```
Hệ quả: `p-4` (1rem) = 14px ở mobile → 16px ở xxl; padding/margin/gap/text giãn đồng loạt. Dev vẫn viết class Tailwind bình thường. Chỉnh density toàn app → sửa đúng 1 chỗ.

- **Biến thể fluid bằng `clamp()`** cho heading/hero, expose vài token `@theme`:
  ```css
  @theme {
    --text-fluid-lg:  clamp(1.1rem, 1rem + 1vw, 1.5rem);
    --space-fluid-md: clamp(0.75rem, 0.5rem + 1.5vw, 1.5rem);
  }
  ```
  Dùng: `className="text-fluid-lg p-(--space-fluid-md)"`. **Không trộn** stepped + fluid trên cùng element.
- **Breakpoint tokens** khai báo 1 nguồn trong `@theme` (`--breakpoint-sm:40rem … --breakpoint-2xl:96rem`) để CSS và JS hook khớp.
- Sửa lỗi trùng `--text-xl` (globals.css:70-74).

---

## §E. Auth / JWT + Route

**Lưu token đề xuất (mặc định ship):** bỏ token khỏi localStorage.
- **access token** giữ trong **memory** (biến module, dựng lại từ refresh khi reload).
- **refresh token** trong cookie **httpOnly, secure, sameSite=lax** do route handler `app/api/auth/session/route.ts` set.
- giữ cookie cờ `auth=true` (không httpOnly) để `middleware.ts` và `auth-provider.server.ts` guard ở edge.
- Dữ liệu hiển thị (tên/avatar) lấy từ `getIdentity()` (đã dùng `useGetIdentity`) hoặc cookie `user` không nhạy cảm — **không** để JWT thô trong storage JS đọc được.
- **Nâng cấp (ghi docs):** same-origin proxy (`app/api/proxy/...` hoặc rewrites) để cả access token cũng không chạm JS.

**Guard public vs private:**
- `middleware.ts`: giữ enforce locale; thêm guard thô — vào nhóm `(app)` mà thiếu cookie `auth` → redirect `/<lang>/login`.
- `(app)/layout.tsx`: giữ `<Authenticated key="app" redirectOnFail="/login">` cho client guard; dùng `authProviderServer.check()` cho SSR redirect (**sửa** `redirectTo` `/auth/login` → `/login`).
- `(public)/layout.tsx`: giữ "authed → redirect", đổi đích `/customer` → `/dashboard`.
- `auth-provider.client.ts`: `check().redirectTo` → `/dashboard`; `login` mặc định `redirectTo` → `/dashboard`; `logout` giữ `/login`; bỏ nhánh role `/admin/login` trong `axiosInstance.handleUnauthorized`.

**Fix `x-language`:** `axiosInstance` là singleton tạo lúc import nên không đọc React state. Ở request interceptor (dòng 41) thay `"vi"` bằng `config.headers["x-language"] = getCurrentLocale()`, trong đó `getCurrentLocale()` đọc cookie `lang` mà `middleware.ts` đã ghi theo URL (client: `js-cookie`; server: `cookies().get("lang")`), fallback `i18n/config.defaultLocale`.

---

## §F. i18n

**Giữ** locale theo URL (`app/[lang]/`) — tốt cho SEO — và **giữ hệ dictionary custom có type** (`IDictionary = typeof <master>`, zero-runtime, tree-shakeable, không gánh i18next); chỉ gom + làm chặt.

**Bố cục file** (chuyển khỏi `app/[lang]`):
- `i18n/config.ts`: `export const locales = ["vi","en"] as const; export const defaultLocale = "vi"; export type Locale = typeof locales[number]`.
- `i18n/locales/{vi.json, en.json}` — `vi.json` là shape master; `en.json` chuyển từ `dictionaries/en.json`. **Bỏ `fr`.**
- `i18n/get-dictionary.ts`: loader `server-only` từ `dictionaries.ts` cũ, mặc định → `vi`.
- `i18n/dictionary-provider.tsx`: từ `components/dictionaries-provider.tsx`; `useDictionary()` vẫn trả `[dict, currentLang, onChangeLanguage]` (giữ API).
- `types/dictionary.type.ts`: trỏ `IDictionary = typeof vi`.

**Quy trình thêm ngôn ngữ** (ghi STRUCTURE.md): (1) thêm code vào `locales` ở `config.ts`; (2) copy `vi.json` → `<code>.json`, dịch value, **giữ nguyên key**; (3) đăng ký loader trong `get-dictionary.ts`; (4) switcher tự đọc options từ `config.ts`. TypeScript ép parity key vì `IDictionary` suy từ JSON master → thiếu key là **gãy build**.

**Cleanup wiring:** thay `localeOptions`/`locales` trong `lib/constants.ts` (đang import enum `UserLanguage` có France) bằng `i18n/config.ts`; sửa import `middleware.ts` `./lib/constants` → `@/i18n/config`; tách `ILocale` (đang `= UserLanguage` trong `types/index.ts`) khỏi enum auth.

---

## §G. Hệ thống Modules demo

**Bố cục + đăng ký:** mỗi module self-contained `modules/<name>/{index.ts, <Demo>.tsx, README.md}`. `modules/registry.ts`:
```ts
export const moduleRegistry = {
  map:         { enabled: appConfig.features.map,        load: () => import("./map") },
  camera:      { enabled: appConfig.features.camera,     load: () => import("./camera") },
  firebase:    { enabled: appConfig.features.firebase,   load: () => import("./firebase") },
  websocket:   { enabled: appConfig.features.websocket,  load: () => import("./websocket") },
  crypto:      { enabled: appConfig.features.crypto,     load: () => import("./crypto") },
  markdown:    { enabled: appConfig.features.markdown,   load: () => import("./markdown") },
  offlineSync: { enabled: appConfig.features.offlineSync,load: () => import("./offline-sync") },
}
```
**Chống phình bundle:** trang demo `app/[lang]/(app)/examples/<m>/page.tsx` dùng `next/dynamic` `ssr:false` cho module chỉ chạy browser (camera/crypto/leaflet/indexeddb). Deps nặng **dynamic `import()` bên trong module**, không top-level ở code dùng chung → module tắt không vào bundle mặc định. `appConfig.features.*` gate cả route lẫn nav.

**Đặc tả stub mỗi module:**
- **map** — chuyển `components/Maps/*` vào đây (leaflet đã cài). `MapDemo` = 1 `MapContainer` + 1 marker tâm Hà Nội `[21.0285,105.8542]`, `ssr:false`. leaflet/react-leaflet ở deps mặc định.
- **camera** — `getUserMedia({video:true})` vào `<video>`, nút chụp vẽ ra `<canvas>` → preview data-URL, start/stop + xử lý lỗi permission. Không deps.
- **firebase** — `firebase/init.ts` đọc env optional `NEXT_PUBLIC_FIREBASE_*` (thêm `env.js`); `FirebaseDemo` 1 ví dụ (Firestore read hoặc anon Auth) + báo "chưa cấu hình" nếu thiếu. `firebase` = **optional dep**.
- **websocket** — `lib/socket-client.ts`: wrapper mỏng (connect/subscribe/send/close + auto-reconnect) trên `WebSocket` native (0 deps); `WebSocketDemo` nối echo server, log gửi/nhận. README ghi cách đổi sang `socket.io-client` (optional).
- **crypto** — `CryptoDemo` 2 tab: (a) `crypto.subtle` digest + AES-GCM round-trip; (b) nối ví extension qua `window.ethereum?.request({method:"eth_requestAccounts"})` hiển thị address, có state "no wallet". Không deps.
- **markdown** — **TipTap**: `MarkdownEditor` dùng `@tiptap/react` + `@tiptap/starter-kit` (**optional deps**), toolbar tối thiểu (bold/italic/heading/list/link) + preview HTML; gợi ý cài khi thiếu dep.
- **offline-sync (IndexedDB + sync BE)** — đề xuất **Dexie** (optional dep). Pattern **outbox** local-first: (1) UI ghi ngay vào bảng Dexie `status:"pending"` + `uuid` client + `updatedAt`; (2) bảng outbox lưu mutation; (3) worker flush outbox khi `online`/interval/manual, apply response, đánh `synced`, giải xung đột last-write-wins theo `updatedAt` (chừa hook merge thông minh hơn); (4) pull `?updatedSince=` rồi upsert. `OfflineSyncDemo` = list notes nhỏ: thêm offline → reconnect → sync. Cấp hook khung `useOfflineQuery`/`useSync`.

**Ant Design (option 2):** ship dưới dạng `modules/antd/` + `docs/antd.md` — adapter có hướng dẫn wiring `@refinedev/antd` `notificationProvider` + `<ConfigProvider>` vào `refine-provider.tsx`, kèm guide bật/tắt. **Không** vào deps mặc định.

---

## §H. Hooks + Utils

- **Giữ** hooks generic: `use-click-outside`, `use-debounce`, `use-event-listener`, `use-media-query`, `use-mobile`, `use-mounted`, `use-scroll-detection`, `use-update-effect`, `use-lang-error`.
- **Thêm** `hooks/use-breakpoint.ts` (subscribe `matchMedia` theo `--breakpoint-*`, trả `{breakpoint, isAbove, isBelow}`, build trên `use-media-query`) và `hooks/use-resize.ts` (debounced `ResizeObserver`/resize → `{width,height}`, dùng lại `use-debounce` + `use-event-listener`).
- **Utils** giữ `cn`, `formatCreatedAt`, `formatPhone`, `normalizeUrl`, `formatCurrency` (Intl.NumberFormat) trong `lib/utils.ts` — chỉ tách import dictionary ra.

---

## §I. Tooling + Docs

- **Cypress** (devDependency): `cypress/e2e/{auth,i18n,smoke}.cy.ts`, `cypress/{fixtures,support/{e2e.ts,commands.ts}}`, `cypress.config.ts` (`baseUrl: http://localhost:3000`). Scripts: `cypress:open`, `cypress:run`, `e2e` (qua `start-server-and-test`). Stub: redirect locale-prefix, login guard happy-path, dashboard smoke.
- **STRUCTURE.md** (root): tổng quan stack; bản đồ thư mục "cái gì ở đâu"; núm config (`app.config.ts`); cách đổi layout; theming (sửa `theme/tokens.css`, thêm palette); thang responsive; quy trình thêm ngôn ngữ; mô hình auth/token; modules (flag + install optional + nav); **checklist mỗi project mới** (brand, API URL, palette, locales, modules). Quy ước comment `// CUSTOMIZE:`.
- **CLAUDE.md** (root): mô tả = base admin Next.js 14 + Refine tái sử dụng; lệnh (`dev/build/check/lint/typecheck`, cypress); tóm tắt kiến trúc trỏ `config/`, `theme/`, `i18n/`, `layouts/`, `modules/`; quy ước (shadcn new-york mặc định, antd optional, dict custom có type không phải i18next, theming theo token, responsive theo rem); bản đồ "đổi gì ở đâu"; nhắc `next.config.js` đang ignore lỗi build (phải bật lại); rule co-author trailer.
- **Giữ deps nặng ngoài install mặc định:** đánh dấu antd, `@refinedev/antd`, firebase, `@tiptap/*`, dexie, socket.io-client là `peerDependencies` + `peerDependenciesMeta.<dep>.optional=true`, kèm dòng `npm i` chính xác trong mỗi `modules/<m>/README.md` + STRUCTURE.md. Code module dùng dynamic `import()` + UI "chưa cài" để không gãy typecheck/build mặc định.

---

## Thứ tự thực hiện (Phasing)

- **Phase 0 — An toàn:** tạo branch từ `main`. Ghi nhớ `next.config.js` đang ignore lỗi build → tắt ở Phase 6.
- **Phase 1 — Strip domain** (§A): xóa component/route/service/provider/type domain; reset data-provider + resources; grep symbol trước khi xóa.
- **Phase 2 — Reorg hạ tầng** (§E,§F): chuyển i18n→`i18n/`, theme provider→`theme/`, refine provider→`providers/`; tạo `config/`; cập nhật import + nguồn locale `middleware.ts`; thêm `vi.json`, trỏ `IDictionary`, bỏ `fr`; fix `x-language` + nguồn token `axiosInstance`; rework redirect/storage auth (tier mặc định).
- **Phase 3 — Layouts** (§B): dựng `layouts/` (dispatcher, sidebar-layout dùng lại `ui/sidebar.tsx`, topnav-layout, shared user-menu/switchers); wiring `(app)/layout.tsx`; thêm trang mẫu `dashboard` + `examples`.
- **Phase 4 — Theming + Responsive + Hooks** (§C,§D,§H): `theme/tokens.css` (dark thật + palette), `palettes.ts`, switcher + script chống FOUC; thay media query font-size bằng thang + token fluid; thêm `use-breakpoint`/`use-resize`.
- **Phase 5 — Modules** (§G): scaffold `modules/` + `registry.ts`, chuyển Maps vào, stub 7 demo với dynamic import + feature flag + docs optional-dep; module antd + docs.
- **Phase 6 — Tooling + Docs** (§I): Cypress skeleton, STRUCTURE.md, CLAUDE.md, cập nhật `.env.example` (firebase/socket optional); rải `// CUSTOMIZE:`; **bật lại strict build** (`next.config.js`) rồi chạy `npm run check`.

---

## Rủi ro & đánh đổi

- **Token httpOnly vs API khác origin:** nếu BE khác origin và không có proxy same-origin thì access token không giấu hoàn toàn khỏi JS → ship "access token in-memory + refresh httpOnly", ghi đường nâng cấp proxy.
- **Responsive stepped vs fluid:** stepped (root font-size) đúng yêu cầu, đơn giản nhất; `clamp()` chỉ cho text hiển thị; không trộn trên cùng element. Đổi font-size gốc dịch chuyển *mọi* spacing → kiểm vài trang rồi tinh chỉnh thang.
- **Dict custom vs i18next:** custom nhẹ + SEO tốt nhưng thiếu plural/interpolation sẵn → ghi chỗ chèn `Intl.*`.
- **Strip domain:** dễ để lại import treo (đã liệt kê coupling ở §A) → grep từng symbol.
- **`ssr:false` bắt buộc** cho leaflet/camera/crypto/indexeddb; trang demo không import dep nặng top-level (kẻo hỏng mục tiêu install gọn).

---

## Verification (kiểm thử đầu-cuối)

1. `npm install` (mặc định, không deps optional) → `npm run check` (lint + typecheck) **pass**; build không lỗi sau khi bật lại strict ở `next.config.js`.
2. `npm run dev`:
   - `/` → redirect `/vi`; đổi URL `/en/...` → header API gửi `x-language: en` (kiểm Network).
   - Chưa login vào `/vi/dashboard` → redirect `/vi/login` (middleware + `<Authenticated>`).
   - Login → vào `/vi/dashboard`; bảng avatar hover hiện: đổi ngôn ngữ, version, toggle ngày/đêm (đổi màu thật), đổi palette (toàn UI đổi tông), giữ sau reload (cookie/localStorage, không FOUC).
   - Lật `appConfig.layout` `sidebar` ↔ `topnav` → UI đổi layout, menu giữ nguyên; sider Layout 1 thu/phóng + nhớ trạng thái.
   - Thu nhỏ cửa sổ qua các breakpoint → text + padding/margin giãn theo thang font-size.
3. Bật từng module trong `appConfig.features` + cài optional dep theo README → trang `examples/<m>` chạy demo (map hiện marker, camera mở webcam, websocket echo, markdown TipTap gõ được, offline-sync thêm note offline rồi sync). Tắt flag → route/nav ẩn, bundle không kéo dep.
4. `npm run cypress:run` → 3 spec (auth/i18n/smoke) **pass**.
5. Mở `CLAUDE.md` + `STRUCTURE.md` → checklist "project mới" khớp cấu trúc thực tế.
