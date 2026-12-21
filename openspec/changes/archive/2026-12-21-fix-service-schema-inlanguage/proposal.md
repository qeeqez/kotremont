# Proposal

## Why

Ahrefs reported `"Structured data has schema.org validation error"`. Inspecting the emitted JSON-LD showed that `Service` nodes on `/services/{slug}` emit `inLanguage`, which is not a valid property on `https://schema.org/Service` (`Service` inherits from `Intangible`, not `CreativeWork`). Both the wrapping `WebPage` node and the companion `FAQPage` node already carry `inLanguage`.

## What Changes

- Remove `inLanguage` from the `Service` JSON-LD node in `src/lib/seo-structured.ts` (preserving `inLanguage` on `WebPage` and `FAQPage`).
- Extend the `seo/structured-data` Oxlint rule in `lint/seo-structured-data.js` to forbid `inLanguage` on any `Service` JSON-LD object, with unit test coverage in `lint/seo-structured-data.test.ts`.
- Update the `site-seo` spec so `Service` no longer lists `inLanguage`.

## Capabilities

### Modified Capabilities

- `site-seo`: Remove invalid `inLanguage` from `Service` JSON-LD (kept on `WebPage` and `FAQPage`).

## Impact

- Affected files: `src/lib/seo-structured.ts`, `lint/seo-structured-data.js`, `lint/seo-structured-data.test.ts`, `openspec/specs/site-seo/spec.md`.
