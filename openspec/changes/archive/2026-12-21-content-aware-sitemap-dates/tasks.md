# Tasks

## 1. Implement content-aware sitemap date engine & virtual module

- [x] 1.1 Create `scripts/sitemap-dates.mjs` implementing single-pass `git log` + `git cat-file --batch` key-level diffing for `messages/{locale}.json`, `contact`-block diffing for `src/config/content.ts`, explicit per-route key matchers, and safe `{}` fallback when git history is unavailable.
- [x] 1.2 Add `src/lib/virtual-sitemap-dates.d.ts` and register the SSR-only `virtual:sitemap-dates` Vite plugin in `vite.config.ts` (matching `ogAssetsPlugin()` with client-bundle error guard and per-build caching).
- [x] 1.3 Update `src/lib/sitemap.ts` and `src/lib/seo-structured.ts` to import `sitemapDates` from `"virtual:sitemap-dates"`.

## 2. Remove legacy generator, update scripts, lint rules, and docs

- [x] 2.1 Remove `scripts/generate-sitemap-dates.mjs`, remove `src/lib/sitemap-dates.ts`, and remove `generate:sitemap-dates` and `vpr generate:sitemap-dates &&` from `package.json`.
- [x] 2.2 Update `scripts/submit-indexnow.mjs` to remove `src/lib/sitemap-dates.ts` reads, comparing against live sitemaps when reachable outside `--dry-run` and falling back to the latest built `<lastmod>` while keeping `--dry-run` completely offline.
- [x] 2.3 Update `lint/seo-structured-data.js` and `lint/seo-structured-data.test.ts` so `seo/sitemap-date-sources` validates `scripts/sitemap-dates.mjs`.
- [x] 2.4 Update `README.md` references from `scripts/generate-sitemap-dates.mjs` / `src/lib/sitemap-dates.ts` to `virtual:sitemap-dates`.

## 3. Test and verify

- [x] 3.1 Add `scripts/sitemap-dates.test.ts` covering key-level route isolation, JSON formatting-only no-ops, JSON-LD-only route-file no-ops, `contact`-block tracking, non-git `{}` fallback, route `m.*()` key coverage, and real git history checks (verifying `054a9e4` does not bump `/` to `2026-12-21` and `e54c626` bumps `/about` without touching `/contact`).
- [x] 3.2 Run `vpr build`, measure overhead, inspect built sitemap `<lastmod>` dates and `dateModified` JSON-LD on `/`, and run `vpr submit:indexnow -- --dry-run`.
- [x] 3.3 Run `vp check`, `vp test`, `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, and `openspec validate --specs`.
- [x] 3.4 Sync delta specs and archive `content-aware-sitemap-dates`.
