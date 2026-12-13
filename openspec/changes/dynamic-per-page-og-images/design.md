# Design

## Context

`kotremont` prerenders all 240 canonical HTML routes inside Cloudflare's `workerd` environment (`@cloudflare/vite-plugin` `prerenderWorker` in `vite.config.ts`) and deploys purely static assets (`cloudflare.config.ts` has no production `entrypoint`). Offline `rsvg-convert` rendering relied on macOS system fonts (`Geeza Pro`, `.SF Georgian`, `Hiragino Sans GB`, `Noto Sans Armenian`) and forced all routes per locale to reuse one static `public/og-image-{locale}.png`.

## Goals / Non-Goals

**Goals:**

- Generate a distinct `1200×630` PNG per indexable route (`/` + 9 interior routes) and per locale (`24` locales = `240` images) during `vp build` / `vpr build` via a TanStack Start server route (`src/routes/og/$.ts`) and work on-demand in `vp dev`.
- Keep client JS bundles free of OG rendering logic and font payloads.
- Render crisp typography across all 6 writing systems (`Latin`, `Cyrillic` including `kk`/`ky`/`tg`, RTL `Arabic`/`Persian`, `Armenian`, `Georgian`, `Simplified Chinese`) cross-platform on macOS and Linux CI without native host binaries (`rsvg-convert`) or system fonts.
- Remove committed `public/og-image-*.png`, `public/og-image-ru.svg`, and `scripts/generate-og-images.mjs`.

**Non-Goals:**

- Serving arbitrary dynamic query-string OG cards at runtime in production (the site remains 100% static CDN assets).

## Decisions

1. **Engine: `takumi-js` (`@takumi-rs/wasm` via `#backend` `"workerd"` condition)**
   - `takumi-js` exposes `ImageResponse` / `render`, natively targets Cloudflare `workerd` through WASM (`@takumi-rs/wasm/auto` `"workerd"` export), accepts variable `.woff2` fonts (`HarfRust`/`Skrifa`), supports `unicodeRange` lazy subset filtering, and supports RTL `direction: "rtl"` + JSX styling.
   - Because Vite imports inside `src/routes/og/$.ts` live behind dynamic `await import(...)` inside `server.handlers.GET`, Rollup/Rolldown only bundles `takumi-js` and fonts into the `prerenderWorker` (discarded before deploy), never into client chunks.

2. **Fonts via `@fontsource-variable/*` + Vite `virtual:og-fonts` (`ssr`-only)**
   - Add devDependencies: `@fontsource-variable/golos-text`, `@fontsource-variable/manrope`, `@fontsource-variable/noto-sans`, `@fontsource-variable/noto-sans-arabic`, `@fontsource-variable/noto-sans-armenian`, `@fontsource-variable/noto-sans-georgian`, `@fontsource-variable/noto-sans-sc`.
   - `workerd` cannot read arbitrary files from `node_modules` via `fs.readFile` at request time, so `vite.config.ts` exposes an `ssr`-scoped virtual module (`virtual:og-fonts`) that reads the required `.woff2` files + `public/logo.svg` at Vite load time, filtering `noto-sans-sc`'s `index.css` slices to those whose `unicode-range` overlaps characters present in `messages/zh.json` (plus common punctuation) and forwarding `[start, end]` `unicodeRange` tuples to Takumi.
   - `noto-sans` (`cyrillic`, `cyrillic-ext`, `latin`, `latin-ext`) backs `golos-text` and `manrope` so Kazakh/Kyrgyz/Tajik extended Cyrillic glyphs render reliably.

3. **Route shape & TanStack Start binary prerender bridge**
   - Route file: `src/routes/og/$.ts` (`createFileRoute("/og/$")`). Existing Paraglide URL rewriting (`src/router.tsx` + `src/server.ts`) strips `/{locale}` on input (`getLocale()` resolves the locale; unknown `_splat` throws `notFound()`).
   - URL mapping helper in `src/lib/seo.ts`: `/` -> `/og/index.png`; `/about` -> `/og/about.png`; `/services` -> `/og/services.png`; `/services/{slug}` -> `/og/services/{slug}.png`, localized with `localizedAbsoluteUrl(...)` (`https://kotremont.com/og/...` for `ru`, `https://kotremont.com/{locale}/og/...` for non-base locales).
   - Because TanStack Start's prerenderer (`@tanstack/start-plugin-core/dist/esm/prerender.js`) reads responses with `res.text()`, `vite.config.ts` passes header `x-og-prerender: base64` for OG prerender pages; `src/routes/og/$.ts` returns base64 PNG text when that header is set (and raw binary `image/png` otherwise, e.g., in `vp dev`), and `onSuccess` decodes base64 and overwrites the output `.png` file atomically.

4. **Cache headers & cleanup**
   - `public/_headers`: replace `/og-image-*` with non-overlapping `/og/*` and `/*/og/*` immutable 1-year `Cache-Control` rules.
   - `scripts/check-locales.mjs`: replace `public/og-image-*.png` file checks with verification that `src/routes/og/$.ts` / `vite.config.ts` cover all configured locales cleanly without leaving stale `public/og-image-*` files.
   - `scripts/check-paraglide-coverage.mjs`: drop `public/og-image-ru.svg` from `allowlistedFiles`.

## Risks / Trade-offs

- [Rendering 240 PNGs in WASM adds build time] -> Cache the initialized `Renderer` and fonts across requests inside the `prerenderWorker` isolate; measure build duration on full `vpr build`.
- [Strict `vp check` ESLint complexity/size rules] -> Split font loading, route metadata mapping, card JSX layout, and HTTP handler into focused small modules under `src/lib/og/`.
- [Multiscript shaping in Takumi WASM (`ar`, `fa`, `ka`, `hy`, `zh`, `kk`/`ky`/`tg`)] -> Test-render representative locales during verification and check PNG dimensions (`1200×630`) + visual rendering (embedding sample PNGs or inspecting with `file`/image viewer).
