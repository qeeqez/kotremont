# Proposal

## Why

Open Graph social cards were previously pre-rendered offline on macOS via `scripts/generate-og-images.mjs` (`rsvg-convert`) into 24 static `public/og-image-{locale}.png` files, leaving all 10 routes per locale sharing a single homepage card and requiring `public/` binary PNGs plus an unused legacy `public/og-image-ru.svg` to stay checked into git.

Generating per-page, per-locale `1200×630` PNG cards directly inside a TanStack Start route during build-time prerendering eliminates static `public/` OG binaries, removes the manual `rsvg-convert` script, and gives every route (`/`, `/services`, `/services/$category`, `/about`, `/reviews`, `/contact`) its own accurate localized social card.

## What Changes

- Replace the offline `scripts/generate-og-images.mjs` script and `public/og-image-*.png` / `public/og-image-ru.svg` files with a TanStack Start server route (`src/routes/og/$.ts`) that renders `1200×630` PNG images using `takumi-js` (`@takumi-rs/wasm` inside Cloudflare `workerd` prerendering and `vp dev`).
- Bundle variable `.woff2` fonts via `@fontsource-variable/*` devDependencies + a Vite virtual module (`virtual:og-fonts`, SSR/server-only so zero font bytes ship to the client bundle) covering all 24 locales across Latin, Cyrillic (including `kk`/`ky`/`tg`), Arabic/Persian RTL, Armenian, Georgian, and Simplified Chinese.
- Update `src/lib/seo.ts` so `og:image` and `twitter:image` point at the per-page, per-locale URLs (`/og/index.png`, `/og/services.png`, `/og/services/{slug}.png`, `/og/about.png`, `/og/reviews.png`, `/og/contact.png`, prefixed with `/{locale}` for non-base locales) with matching `og:image:alt` / `twitter:image:alt`, and register all 240 OG paths in `vite.config.ts` prerendering (decoded from base64 in `onSuccess` so TanStack Start writes binary PNGs cleanly).
- Update `public/_headers` (`/og/*` and `/*/og/*` immutable cache headers), `scripts/check-locales.mjs`, `scripts/check-paraglide-coverage.mjs`, `package.json`, `README.md`, and `openspec/specs/site-seo/spec.md`.

## Capabilities

### New Capabilities

### Modified Capabilities

- `site-seo`: Serve distinct build-time prerendered `1200×630` Open Graph PNG images per indexable page and locale under `/og/...` (and `/{locale}/og/...`) instead of shared static `public/og-image-{locale}.png` files.

## Impact

- `package.json` (`takumi-js`, `@fontsource-variable/*` devDependencies; remove `generate:og-images` script)
- `vite.config.ts` (SSR virtual font loader, per-page `/og/*.png` prerender pages with base64-to-PNG `onSuccess`)
- `src/routes/og/$.ts` and `src/lib/og.server.ts` / `src/lib/og/card.tsx` (new server OG handler & card component)
- `src/lib/seo.ts` (per-page social image URL and alt helpers)
- `public/_headers` (replace `/og-image-*` with `/og/*` and `/*/og/*`)
- `public/og-image-*.png`, `public/og-image-ru.svg`, `scripts/generate-og-images.mjs` (deleted)
- `scripts/check-locales.mjs`, `scripts/check-paraglide-coverage.mjs`, `README.md`
