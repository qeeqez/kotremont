## 1. Head alternate links + og:image:type

- [x] 1.1 Change alternate-link descriptors in `createSeoMetadata()` (`src/lib/seo.ts`) from `hrefLang` to lowercase `hreflang` (per-locale + `x-default`) and add `{property: "og:image:type", content: "image/png"}` to meta. Verify `bunx tsc --noEmit` and `bunx vp lint` are clean.

## 2. Footer anchors

- [x] 2.1 Render lowercase `hreflang` on `LanguageNoscriptFallback` and `LanguageList` anchors in `src/components/layout/Footer.tsx` without breaking TS/lint; keep `href`, `lang`, and dialog behavior unchanged. Verify `bunx tsc --noEmit` and `bunx vp lint` are clean.

## 3. Verification

- [x] 3.1 Run `bun run build` and inspect `dist/client/index.html` + `dist/client/tr/services/index.html`: all alternate links show lowercase `hreflang="..."` (zero `hrefLang`), canonical intact, `og:image:type` present, footer `<noscript>` anchors lowercase. Leave changes uncommitted.
