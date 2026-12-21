# Proposal

## Why

The current sitemap freshness pipeline (`scripts/generate-sitemap-dates.mjs` generating a committed `src/lib/sitemap-dates.ts`) operates at whole-file granularity. Any JSON-LD/code-only edit to a route file (such as `054a9e4` on `src/routes/index.tsx`) or any change to an unrelated key in `messages/{locale}.json` bumps `<lastmod>` and `dateModified` across unaffected pages and all 24 locales, forcing search engines to distrust freshness signals and requiring noisy regeneration commits.

## What Changes

- **Replace file-granularity generation with a content-aware `virtual:sitemap-dates` Vite plugin** backed by `scripts/sitemap-dates.mjs`.
  - Compute per-`(locale, route)` modification dates from the git history of the specific `messages/{locale}.json` keys rendered as content on each route, ignoring whitespace/formatting changes and unrelated catalog keys.
  - Track only the non-message business contact data block (`contact` in `src/config/content.ts`) for `/`, `/about`, and `/contact`; exclude route JSX, layout/SEO wiring, and JSON-LD builders so code-only edits never bump `<lastmod>` or `dateModified`.
  - Guard `virtual:sitemap-dates` as SSR-only (throwing if imported in the client environment, matching `virtual:og-assets`) and add `src/lib/virtual-sitemap-dates.d.ts`.
  - Fall back safely to `{}` when git history is unavailable (shallow clone or source tarball).
- **Remove generated committed state and pre-build script:**
  - Delete `scripts/generate-sitemap-dates.mjs` and `src/lib/sitemap-dates.ts`.
  - Remove `generate:sitemap-dates` and `vpr generate:sitemap-dates &&` from `package.json`.
  - Update `src/lib/sitemap.ts` and `src/lib/seo-structured.ts` to import `sitemapDates` from `virtual:sitemap-dates`.
- **Update IndexNow change detection:**
  - Update `scripts/submit-indexnow.mjs` to stop reading `src/lib/sitemap-dates.ts`. Default changed mode compares built locale sitemaps against live sitemaps when reachable (excluding `--dry-run`) and falls back to the latest `<lastmod>` in the built sitemaps while keeping `--dry-run` completely offline.
- **Update lint guardrails & docs:**
  - Update `seo/sitemap-date-sources` in `lint/seo-structured-data.js` and `lint/seo-structured-data.test.ts` to validate `scripts/sitemap-dates.mjs`.
  - Update `README.md` references from `scripts/generate-sitemap-dates.mjs` / `src/lib/sitemap-dates.ts` to `virtual:sitemap-dates`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `sitemap`: Change `<lastmod>` semantics from whole-file git dates of route source components and full locale message catalogs to content-aware per-`(locale, route)` dates derived from rendered locale message keys and non-message business contact data (via `virtual:sitemap-dates`), ignoring presentation/SEO/JSON-LD-only edits and unrelated catalog keys.
- `site-seo`: Clarify that IndexNow default changed-URL detection reads built sitemaps (and optionally live sitemaps outside `--dry-run`) without relying on a committed `src/lib/sitemap-dates.ts` file, and that `WebPage` `dateModified` uses the same content-aware git dates.

## Impact

- Affected code: `vite.config.ts`, `package.json`, `scripts/sitemap-dates.mjs` (new), `scripts/sitemap-dates.test.ts` (new), `scripts/generate-sitemap-dates.mjs` (removed), `src/lib/sitemap-dates.ts` (removed), `src/lib/virtual-sitemap-dates.d.ts` (new), `src/lib/sitemap.ts`, `src/lib/seo-structured.ts`, `scripts/submit-indexnow.mjs`, `lint/seo-structured-data.js`, `lint/seo-structured-data.test.ts`, `README.md`.
- Zero new runtime or dev dependencies.
