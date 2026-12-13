# Tasks

## 1. Dependencies & Vite Virtual Font Asset Loader

- [x] 1.1 Install `takumi-js` and `@fontsource-variable/*` packages (`golos-text`, `manrope`, `noto-sans`, `noto-sans-arabic`, `noto-sans-armenian`, `noto-sans-georgian`, `noto-sans-sc`) in `devDependencies`.
- [x] 1.2 Add `ogAssetsPlugin` (`virtual:og-assets`, `ssr`-only) in `vite.config.ts` to expose `public/logo.svg` data URI and required `.woff2` font buffers (filtering `noto-sans-sc` subsets by `messages/zh.json` `unicode-range`s).

## 2. Per-Page OG Image Route & Card Renderer

- [x] 2.1 Implement per-page OG metadata resolution (`src/lib/og/pages.ts`), shared card layout (`src/lib/og/card.tsx`), and Takumi WASM PNG renderer (`src/lib/og/render.server.ts`) supporting homepage, `/services`, `/services/$category`, `/about`, `/reviews`, and `/contact` in LTR and RTL (`ar`, `fa`).
- [x] 2.2 Create `src/routes/og/$.ts` (`createFileRoute("/og/$")`) returning `1200×630` PNGs (or base64 when `x-og-prerender: base64` is present) and `notFound()` for unknown slugs.
- [x] 2.3 Update `src/lib/seo.ts` (`getSocialImageUrl(path)`, `createSeoMetadata`) and route `head()` callers so `og:image`, `twitter:image`, `og:image:alt`, and `twitter:image:alt` reflect each specific page and locale.
- [x] 2.4 Register all 240 per-page OG URLs in `vite.config.ts` `tanstackStart({ pages })` with `x-og-prerender: base64` + `onSuccess` binary PNG decode.

## 3. Remove Public OG Images & Update Tooling/Docs

- [x] 3.1 Delete `public/og-image-*.png`, `public/og-image-ru.svg`, and `scripts/generate-og-images.mjs`, and remove `"generate:og-images"` from `package.json`.
- [x] 3.2 Update `public/_headers` (`/og/*` and `/*/og/*`), `scripts/check-locales.mjs`, `scripts/check-paraglide-coverage.mjs`, and `README.md`.

## 4. Verification

- [x] 4.1 Run `vp check`, `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, `openspec validate dynamic-per-page-og-images`, `openspec validate --specs`, and `vpr build`.
- [x] 4.2 Verify all 240 generated PNGs (`1200×630` PNG headers) exist in `.cloudflare/output/v1/workers/default/assets` across `/og/*.png` and `/{locale}/og/*.png`, inspect generated HTML `<meta property="og:image">` tags and sample rendered PNGs across scripts (`ru`, `en`, `ar`, `fa`, `ka`, `hy`, `zh`, `kk`), and confirm zero OG/font leaks into client JS chunks.
