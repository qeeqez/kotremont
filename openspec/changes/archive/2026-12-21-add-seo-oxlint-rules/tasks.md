# Tasks

## 1. Oxlint SEO Rules

- [x] 1.1 Create `lint/seo-structured-data.js` implementing `structured-data`, `indexnow-key`, and `sitemap-date-sources` rules and pure validation helpers.
- [x] 1.2 Export the new rules from the `seo` plugin in `lint/seo-messages.js`, enable them in `vite.config.ts`, and add a `public/*.txt` pre-commit check in `lefthook.yml`.

## 2. Tests & Verification

- [x] 2.1 Add unit tests in `lint/seo-structured-data.test.ts` covering passing and failing cases for all three rules.
- [x] 2.2 Run `vp check`, `vp test`, and archive `add-seo-oxlint-rules`.
