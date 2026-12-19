# Proposal

## Why

`createSeoMetadata()` in `src/lib/seo.ts` emits alternate-link descriptors with the camelCase key `hrefLang`, and TanStack Start serializes head link props verbatim — so all 240 locale pages render `<link rel="alternate" hrefLang="ru" ...>` in prerendered HTML. The footer `<noscript>` fallback and language-dialog anchors (`src/components/layout/Footer.tsx`) render `hrefLang` camelCase too (this React build serializes the prop verbatim). HTML parsing is case-insensitive so Google likely copes, and sitemap hreflang is already correct lowercase — but validators flag the camelCase attributes and strict parsers may miss them.

## What Changes

- In `src/lib/seo.ts`, change the alternate-link descriptors to emit the lowercase key `hreflang` (per-locale alternates + `x-default`), and add `og:image:type` = `image/png` to the meta list (the social image is a PNG).
- In `src/components/layout/Footer.tsx`, render lowercase `hreflang` on the `LanguageNoscriptFallback` and `LanguageList` anchors while keeping `href`/`lang`/dialog behavior unchanged. Resolve any TS (`hrefLang` vs `hreflang` in `AnchorHTMLAttributes`) or lint (`react/no-unknown-property` or oxlint equivalent) complaints with the cleanest path that still renders lowercase in HTML; an eslint-disable with justification is acceptable only if no cleaner path exists.
- No visual changes; head/body attribute-casing fix only. No new dependencies.

## Capabilities

### Modified Capabilities

- `site-seo`: hreflang alternates (head + footer fallback) must use lowercase `hreflang`; `og:image:type` must be present.

## Impact

- `src/lib/seo.ts`, `src/components/layout/Footer.tsx`.
- Prerendered HTML on all locale pages: `<link rel="alternate" hreflang="..." ...>`, footer anchors `hreflang="..."`, canonical untouched, `og:image:type` present.
