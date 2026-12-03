## 1. Metadata and structured data (`src/lib/seo.ts`)

- [x] 1.1 Add `twitter:image:alt` mirroring `og:image:alt`; verify all 24 `og-image-*.png` are 1200x630 with `file`.
- [x] 1.2 Add `/icon.png` (measured 512x512) as raster fallback in business JSON-LD `logo`.

## 2. Responsive content images

- [x] 2.1 Extend `ContentImage` with `webpSrcSet` and always emit a WebP `<source>`; keep `alt`, `width`/`height`, `srcSet`/`sizes` passthrough.
- [x] 2.2 Generate measured 480x360 `-small` webp+avif variants for the 16 work-group images that lack them; verify dimensions with `file`.
- [x] 2.3 Wire real `srcSet`/`sizes` through `ServiceIllustration` (page illustration 1080w/360w, groups 960w/480w); declare hero `loading="eager"` with existing `fetchPriority="high"`.

## 3. Crawlable language fallback (`Footer.tsx`)

- [x] 3.1 Add `<noscript>` hreflang link list for all locales; keep dialog UX; hide JS-only button under `<noscript>`.

## 4. Static 404 fallback

- [x] 4.1 Document in `scripts/generate-fallback-404.mjs` why the edge fallback stays Russian-only (`noindex`, served pre-worker); add client-side locale prefix enhancement driven by `project.inlang/settings.json`; regenerate `public/404.html`.

## 5. Verification

- [x] 5.1 Run `openspec change validate seo-polish`, build, and inspect rendered HTML for twitter tags, both picture sources, noscript links, and 404 content.
- [x] 5.2 Archive the change so `site-seo` reflects the implemented behavior.
