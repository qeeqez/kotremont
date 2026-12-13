# Proposal

## Why

Modern desktop browsers support scalable vector favicons (`<link rel="icon" type="image/svg+xml">`), and `/logo.svg` is already hosted with a 1-year `immutable` cache rule. Declaring `/logo.svg` alongside `/favicon.ico` and `/icon.png` gives crisp tab icons at any display DPI while preserving PNG/ICO fallbacks for crawlers and older platforms (without adding legacy `browserconfig.xml`/`mstile` artifacts).

## What Changes

- Declare `<link rel="icon" type="image/svg+xml" href="/logo.svg">` in `src/routes/__root.tsx` and `scripts/generate-fallback-404.mjs` (regenerating `public/404.html`).

## Capabilities

### New Capabilities

### Modified Capabilities

- `site-seo`: Include `<link rel="icon" type="image/svg+xml" href="/logo.svg">` alongside `/favicon.ico` and `/icon.png`.

## Impact

- `src/routes/__root.tsx`, `scripts/generate-fallback-404.mjs`, `public/404.html`
