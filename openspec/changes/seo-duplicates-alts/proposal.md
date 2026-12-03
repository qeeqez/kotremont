## Why

Every prerendered page has a generated markdown twin (`/<page>.md`, `/<locale>/<page>.md`, `/<locale>/services/<slug>.md` — 240 files in `dist/client`), linked from each page via `<link rel="alternate" type="text/markdown">`, plus per-locale `llms.txt`/`llms-full.txt` indexes. None of these duplicates carries a `noindex` signal, so crawlers can index the markdown twins as duplicate content alongside the canonical HTML pages. Separately, all 6 review screenshots in `src/config/reviews.ts` share one identical `alt` (`m.review_image_alt()`), which gives assistive tech and image search six indistinguishable images.

## What Changes

- Add `X-Robots-Tag: noindex` rules to `public/_headers` for the markdown twins at all three depths (`/*.md`, `/*/*.md`, `/*/*/*.md`) and for `/llms-full.txt` + `/*/llms-full.txt`; add the same header to the existing `/llms.txt` + `/*/llms.txt` rules. `noindex` blocks indexing, not fetching, so `llms.txt` stays fetchable for LLM consumers. New rules carry no `Cache-Control`, so the existing exactly-one-`Cache-Control`-rule invariant is untouched. Only full-segment splats/exact paths are used — no partial-segment placeholders (the `/sitemap-:locale` form that broke a deploy before); `/sitemap-*` is left as-is.
- Derive each review image `alt` from its already-localized `subject` (falling back to `m.review_image_alt()` only when no subject exists), keeping width/height and everything else unchanged. No new message catalog keys.

## Capabilities

### Added Capabilities

- `site-seo`: crawler-facing markdown duplicates (`*.md` twins, `llms.txt`, `llms-full.txt`) are served with `X-Robots-Tag: noindex` while remaining fetchable.
- `company-website`: each review screenshot carries a distinct localized `alt` derived from its review subject.

## Out of Scope

- New message catalog keys (reuse existing `review_*_subject` keys and the `review_image_alt` fallback).
- Changes to the markdown generation itself (`scripts/generate-llms.mjs`) or the `<link rel="alternate" type="text/markdown">` references.
- `Cache-Control`/`Content-Type` changes in `public/_headers`.
- Archiving (verify only, per task instructions).
