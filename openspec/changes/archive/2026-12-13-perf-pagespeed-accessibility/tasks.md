# Tasks

## 1. Images & Cache Headers

- [x] 1.1 Generate `renovation-hero-medium.{avif,webp}` (`720x540`), `*-thumb.{avif,webp}` (`180x135`) for the 5 service directory thumbnails, and `public/reviews/01..06-thumb.{avif,webp}` (`160x213`), verifying pixel dimensions with `sips`.
- [x] 1.2 Wire responsive `srcSet`/`sizes` for the hero (`640w, 720w, 1080w`), `ServiceDirectory` thumbnails (`180w, 360w`), and `ReviewGallery` card thumbnails (keeping full-size images in the enlarged `<dialog>`), and add a hero LCP preload without a competing logo preload.
- [x] 1.3 Inline the brand logo SVG in `Header.tsx` (reused in `Footer.tsx`) and add `/logo.svg` and `/icon.png` to the immutable 1-year `Cache-Control` rules in `public/_headers`.

## 2. Client JS Bundle, Source Maps & CSS Inlining

- [x] 2.1 Extract lightweight `getServiceSummaries()` in `src/config/services.ts` for `src/lib/seo-structured.ts` so `__root.tsx` does not pull `service-work-groups.ts` into the entry chunk.
- [x] 2.2 Configure `paraglideVitePlugin` with `outputStructure: "locale-modules"`, add the client-only locale-splitting Vite plugin + `src/client.tsx` loader, and verify `vp build` splits all 24 locales into separate chunks and reduces `index-*.js` size dramatically.
- [x] 2.3 Inline the compiled stylesheet (`assets/index-*.css`) into `<head>` of prerendered HTML files (and inject active-locale `<link rel="modulepreload">` if helpful) during build post-processing, eliminating render-blocking `<link rel="stylesheet">` tags.
- [x] 2.4 Enable `build: { sourcemap: true, target: "es2022" }` in `vite.config.ts` and verify `.js.map` files are emitted alongside client JS chunks in `.cloudflare/output/v1/workers/default/assets/assets/`.

## 3. Accessibility Fixes

- [x] 3.1 Reorder `.primary-nav` before `.header-contact` in `src/components/layout/Header.tsx` so desktop DOM/tab order matches left-to-right visual order.
- [x] 3.2 Update the footer language switcher button in `src/components/layout/Footer.tsx` so its accessible name includes both the dialog label and active language, strengthen `.language-search:focus-within` in `src/index.css`, and add `aria-labelledby="about-proof-title"` on the `<aside>` in `src/routes/about.tsx`.

## 4. Verification

- [x] 4.1 Run `vp check`, `bun run check:locales`, `bun run check:i18n`, `bun run check:i18n:coverage`, and `bun run build`, inspecting the built HTML, CSS, JS chunks, and source maps.

## Workflow follow-up

- Verify implementation against OpenSpec artifacts (`openspec-verify-change`) and archive the change (`openspec-archive-change`).
- Commit, push branch, and open/link PR.
