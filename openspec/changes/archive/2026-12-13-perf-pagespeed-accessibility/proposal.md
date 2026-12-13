# Proposal

## Why

Google PageSpeed Insights flagged render-blocking CSS (`110 ms`), oversized image delivery (`62 KiB`), unused JavaScript (`53 KiB`), two long main-thread tasks, inefficient static asset cache lifetimes (`4 KiB`), and missing source maps for the main client JS bundle (`1.09 MB` uncompressed across all 24 locales). An accessibility review also surfaced a desktop header DOM-vs-visual tab order mismatch and minor ARIA label omissions.

## What Changes

- Split client-side Paraglide translations by locale so each page hydrates using only its active locale chunk instead of bundling all 24 languages into `index-*.js`, and decouple root JSON-LD offer catalog metadata from full service-detail work groups.
- Inline the compiled site stylesheet into prerendered HTML `<head>` after build to eliminate the render-blocking stylesheet request while preserving dev HMR.
- Add properly sized responsive image variants (intermediate hero width, service-directory thumbnails, and review-card thumbnails) and inline the brand logo SVG so it no longer triggers a competing `<link rel="preload" as="image">` ahead of the hero LCP image (adding a hero image preload instead).
- Add immutable 1-year `Cache-Control` rules for `/logo.svg` and `/icon.png` in `public/_headers`.
- Emit public client JavaScript source maps (`build.sourcemap: true`) alongside hashed `/assets/*` chunks.
- Align desktop header DOM order (`BrandLink` → navigation → contacts) with its left-to-right visual order, preserve the current language name in the footer language switcher's accessible name, label the about page proof `<aside>`, and strengthen focus-within styling on the language search input.

## Capabilities

### New Capabilities

### Modified Capabilities

- `company-website`: Ensure desktop header DOM/tab order matches visual order, preserve active language in the language switcher accessible name and label the about proof aside, inline critical/site CSS, deliver per-locale client JS, cache immutable icons/logo, and publish client source maps.
- `site-seo`: Extend responsive `srcSet`/`sizes` and thumbnail variants across the hero, service-directory thumbnails, and review-card thumbnails (retaining full-size screenshots in the enlarged review dialog) with hero LCP preload priority.

## Impact

- Build & config: `vite.config.ts`, `src/client.tsx`, `public/_headers`
- Routes & components: `src/routes/__root.tsx`, `src/routes/index.tsx`, `src/routes/about.tsx`, `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`, `src/components/ServiceDirectory.tsx`, `src/components/ReviewGallery.tsx`, `src/index.css`
- Config & SEO helpers: `src/config/services.ts`, `src/config/reviews.ts`, `src/lib/seo-structured.ts`
- Static media: `public/services-media/*`, `public/reviews/*`
