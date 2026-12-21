# Proposal

## Why

The Ahrefs AI report fixes (`2026-12-21-fix-ahrefs-ai-report-seo`) established structured-data, freshness, and IndexNow invariants that are currently enforced only by convention. Adding Oxlint rules directly inside the existing `seo` JS plugin (`lint/seo-messages.js`) catches regressions automatically during `vp check` and `lefthook` pre-commit hooks.

## What Changes

- Add `seo/structured-data` rule in `lint/seo-structured-data.js` (re-exported via `lint/seo-messages.js`):
  - Ensures the `#business` entity in `src/lib/seo-structured.ts` declares `@type: ["HomeAndConstructionBusiness", "Organization"]`, canonical trailing-slash `url` (`` `${siteUrl}/` ``), and `contactPoint.areaServed`.
  - Ensures `createWebPageNode` in `src/lib/seo-structured.ts` emits both `dateModified` and `publisher`.
  - Ensures `src/routes/index.tsx` calls `getHomePageStructuredData()`.
  - Disallows fabricated `"Article"`, `"BlogPosting"`, or `"NewsArticle"` `@type` declarations on non-blog files under `src/`.
- Add `seo/indexnow-key` rule validating that `public/` contains exactly one 32-char lowercase hex IndexNow key file whose trimmed content matches its filename.
- Add `seo/sitemap-date-sources` rule validating that every path listed in `routeSourceFiles` inside `scripts/generate-sitemap-dates.mjs` exists on disk.
- Enable the new rules as `"error"` in `vite.config.ts` and trigger `vp lint src/lib/seo.ts` for staged `public/*.txt` files in `lefthook.yml`.
- Add unit tests in `lint/seo-structured-data.test.ts`.

## Capabilities

Tooling maintenance only (`skip_specs: true`). No product behavior changes.

## Impact

- Affected files: `lint/seo-structured-data.js`, `lint/seo-structured-data.test.ts`, `lint/seo-messages.js`, `vite.config.ts`, `lefthook.yml`.
