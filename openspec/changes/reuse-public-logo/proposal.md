# Proposal

## Why

`public/logo.svg` is now declared as the SVG favicon and cached with `public, max-age=31536000, immutable` in `public/_headers`. Keeping a second copy at `src/assets/logo.svg` inlined into `BrandLink` (header and footer) duplicates the SVG file and embeds ~2 KB of SVG paths in every HTML page and the client entry JS chunk.

## What Changes

- Switch `BrandLink` in `src/components/layout/Header.tsx` (shared by `Header` and `Footer`) to `<img src="/logo.svg" width="48" height="36" fetchPriority="low" alt="" />`, preventing React 19 SSR from emitting a competing `<link rel="preload" as="image" href="/logo.svg">` ahead of the hero LCP image.
- Remove the duplicate `src/assets/logo.svg` file and `.brand-mark svg` rule in `src/index.css`.

## Capabilities

### New Capabilities

### Modified Capabilities

## Impact

- `src/components/layout/Header.tsx`, `src/index.css`, `src/assets/logo.svg` (deleted)
