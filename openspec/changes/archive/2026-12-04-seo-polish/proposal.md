## Why

A review pass found small SEO gaps: the social card metadata omits `twitter:image:alt`, the business JSON-LD logo points only at an SVG (Google's logo guidance prefers a raster format), service images ship an AVIF `<source>` but no WebP `<source>` and no responsive `srcSet`/`sizes`, the hero never declares `loading="eager"`, the footer's language links only exist inside a JS `<dialog>`, and the static `404.html` edge fallback is Russian-only with hardcoded paths.

## What Changes

- Add `twitter:image:alt` (mirroring `og:image:alt`) and a measured PNG fallback (`/icon.png`, verified 512x512) alongside the SVG business logo.
- Extend `ContentImage` with a WebP `<source>` (new `webpSrcSet` prop) and wire responsive `srcSet`/`sizes` through service illustrations; declare hero image `loading="eager"`.
- Add a static `<noscript>` hreflang link list next to the footer language dialog.
- Document in the 404 generator why the edge fallback stays Russian-only (served as-is before the worker, `noindex`) and add a client-side locale prefix enhancement for its nav links.

## Capabilities

### Modified Capabilities

- `site-seo`: Complete social image metadata, raster logo fallback, responsive content-image markup, crawlable language links, documented 404 fallback behavior.
