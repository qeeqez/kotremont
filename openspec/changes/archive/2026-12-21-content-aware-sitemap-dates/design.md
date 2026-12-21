# Design

## Context

Previously, `vpr generate:sitemap-dates` ran `scripts/generate-sitemap-dates.mjs` before `vp build`, calling `git log -1 --format=%cs -- <file>` for every route component file plus the entire `messages/{locale}.json` blob and writing a committed `src/lib/sitemap-dates.ts`. That approach has two flaws:

1. Code/JSON-LD-only edits to route JSX files (like `054a9e4` on `src/routes/index.tsx` or `b008275` on `src/config/service-summaries.ts`) bump `<lastmod>` and `dateModified` on all 24 locales even though zero visible copy changed.
2. Editing a key belonging to one route (like `about_warranty_*` in `e54c626`) bumps `<lastmod>` on every route in that locale because the entire `messages/{locale}.json` file is tracked as one unit.

This repo already uses SSR-only virtual modules in `vite.config.ts` (`virtual:og-assets` with client-environment error guard and `src/lib/og/virtual-assets.d.ts`).

## Goals / Non-Goals

**Goals:**

- Compute accurate per-`(locale, route)` last-modified dates from git history of actual rendered content (key-level JSON value changes in `messages/{locale}.json` + the `contact` data block in `src/config/content.ts`).
- Keep build-time overhead under ~1 second using a single `git log` pass + a single `git cat-file --batch` pass across all 24 locales.
- Expose `virtual:sitemap-dates` as an SSR-only Vite virtual module and eliminate the committed `src/lib/sitemap-dates.ts` file and pre-build script.
- Keep shallow-clone/no-git builds working cleanly by falling back to `{}`.
- Keep `scripts/submit-indexnow.mjs --dry-run` completely offline.

**Non-Goals:**

- Changing sitemap XML structure, URL paths, or JSON-LD schema shape.
- Tracking global UI chrome strings (`nav_*`, `header_*`, `footer_*`, `language_name_*`, `language_dialog_*`, `notfound_*`, `fallback404_*`, `manifest_*`) as page content freshness triggers.
- Tracking layout/presentation/SEO wiring files (`src/routes/*.tsx`, `src/components/*.tsx`, `src/lib/seo-structured.ts`, `src/config/services.ts`, `src/config/service-summaries.ts`, `src/config/service-page-content.ts`, `src/config/service-work-groups.ts`, `src/config/reviews.ts`).

## Decisions

### 1. Single-pass `git log` + `git cat-file --batch` key diffing

- Run `git log --format=__C__%H%x00%cs --name-only -- messages/` once to collect `(hash, date, file)` entries newest-first for all 24 locales (currently 179 file-commits total).
- Read all unique `${hash}:${file}` blobs in a single `git cat-file --batch` call and parse each as JSON.
- For each locale, walk commits newest-to-oldest comparing `curr[k]` vs `prev[k]` (with `prev = {}` for the oldest commit). Record the first commit date where `curr[k] !== prev[k]` in `keyDates` (skipping `$schema`).
- Because comparison uses parsed JSON values, formatting/whitespace/key-order-only commits produce zero date bumps.
- Note on deleted keys: if a key existed in `prev` and was removed in `curr`, its value changed (`curr[k] !== prev[k]`), so any route matcher matching that deleted key picks up the commit date.
- Alternative considered: `git log -p -U0` hunk parsing. Rejected because hunk parsing is brittle against JSON key reordering, multi-line escapes, and trailing commas, whereas `git cat-file --batch` + `JSON.parse` is simpler, exact, and ~150 ms.

### 2. Explicit route-to-message-key mapping (`scripts/sitemap-dates.mjs`)

Each route matches the exact `messages/{locale}.json` keys rendered as content on that page (verified by test against `messages/ru.json`):

- `/`: `home_*`, `popular_task*`, `seo_home_*`, `seo_og_image_alt`, `close_dialog`, `service_detail_works`, `service_whatsapp_template`, `brand_city`, `brand_country`, `company_term_{materials,visit,warranty}_title`, `contact_banner_*`, `contact_whatsapp_cta`, `contact_call_label`, `contact_messenger_description`, `contact_quote_{message,title,hint}`, featured review keys (`review_{id}_subject`/`text` from `featuredReviewIds`), and `service_{prefix}_{title,short,description}` for all 5 service slugs.
- `/about`: `about_*`, `property_*`, `company_term_*`, `service_area_exclusivity_*`, `seo_about_*`.
- `/services`: `services_*`, `popular_task*`, `seo_services_*`, and `service_{prefix}_{title,short,description}` for all 5 service slugs.
- `/services/{slug}`: `service_{prefix}_*` (using `odor` for `odor-removal`), `service_detail_*`, `service_whatsapp_template`.
- `/reviews`: `reviews_intro_*`, `review_*`, `seo_reviews_*`, `contact_banner_*`, `contact_whatsapp_cta`, `contact_call_label`, `contact_messenger_description`, `contact_quote_message`.
- `/contact`: `contact_intro_*`, `contact_channels_title`, `contact_note`, `contact_quote_*`, `contact_call_label`, `contact_messenger_description`, `contact_whatsapp_cta`, `service_area_exclusivity_*`, `seo_contact_*`.

### 3. Non-message content tracking (`src/config/content.ts` `contact` block only)

- Every visible localized string lives in `messages/{locale}.json`. The only non-message content that can change independently of message catalogs is the `contact` object literal in `src/config/content.ts` (phone, WhatsApp, Telegram, Instagram, Google Maps URL, street address, postalAddress).
- `scripts/sitemap-dates.mjs` extracts `export const contact = { ... };` from each commit blob of `src/config/content.ts` (via `git log` + `git cat-file --batch`) and records the latest commit date where that block changed, applying it to `/`, `/about`, and `/contact` via `routeContentFiles`.
- Edits to `getHomeFaqItems()`, `getCompanyTerms()`, comments, or imports inside `src/config/content.ts` do NOT bump any route date.
- Presentation/SEO/JSON-LD files (`src/routes/*.tsx`, `src/components/*.tsx`, `src/lib/seo-structured.ts`, `src/config/service-summaries.ts`, etc.) are intentionally excluded.

### 4. SSR-only `virtual:sitemap-dates` Vite plugin

- Add `sitemapDatesPlugin()` to `vite.config.ts` following `ogAssetsPlugin()`:
  - `enforce: "pre"`, resolves `virtual:sitemap-dates` to `\0virtual:sitemap-dates`.
  - Throws in `load()` if `this.environment?.name === "client"`.
  - Computes `buildSitemapDates()` once per build (resetting cache in `buildStart()`).
- Add `src/lib/virtual-sitemap-dates.d.ts` declaring `export const sitemapDates: Record<string, string>;`.
- Update `src/lib/sitemap.ts` and `src/lib/seo-structured.ts` to import `{sitemapDates}` from `"virtual:sitemap-dates"`.

### 5. IndexNow change detection without committed `src/lib/sitemap-dates.ts`

- `scripts/submit-indexnow.mjs` drops `readPreviousSitemapDates()` and file reads on `src/lib/sitemap-dates.ts`.
- In `--dry-run` mode: completely offline; selects all built sitemap URLs whose `<lastmod>` equals the latest built `<lastmod>`.
- In live mode (no `--all`/`--since`/`--urls`/`--dry-run`): fetches live `https://kotremont.com/sitemap-{locale}.xml` (with short timeout) and selects URLs that are new or have a newer `<lastmod>` in the built sitemap; if live sitemaps are unreachable, falls back to the latest built `<lastmod>` date.

### 6. Lint rule update

- Update `validateSitemapDateSources()` and `sitemapDateSources` in `lint/seo-structured-data.js` to validate `scripts/sitemap-dates.mjs` instead of `scripts/generate-sitemap-dates.mjs`.

## Risks / Trade-offs

- **Route component adds a new `m.*()` key not covered by `routeKeyMatchers`:** Mitigated by a test in `scripts/sitemap-dates.test.ts` verifying that all content `m.*()` calls in route/component files are matched by that route's matcher.
- **Client environment accidentally resolving `virtual:sitemap-dates`:** `seo-structured.ts` is already gated by `import.meta.env.SSR` and tree-shaken in production builds; the plugin explicitly throws on client imports so regressions fail loudly at build time.
- **Shallow clones in CI:** `isGitAvailable()` returns `false` (or commit list is empty) and `buildSitemapDates()` safely returns `{}`, omitting `<lastmod>` and `dateModified` rather than failing the build.
