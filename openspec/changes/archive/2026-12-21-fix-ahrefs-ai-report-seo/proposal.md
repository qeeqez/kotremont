# Proposal

## Why

An Ahrefs AI report on `kotremont.com` flagged five issues across 13 crawled pages:

- **Organization schema missing or incomplete (13)** — `src/lib/seo-structured.ts` emits only `"@type": "HomeAndConstructionBusiness"` (a Schema.org subtype of `LocalBusiness` → `Organization`), which automated auditors that look literally for `"Organization"` fail to recognize. Inner-page `WebPage` nodes also omit `publisher` links back to the business entity, and the business node's `url` omits the trailing slash used by `WebSite.url` and the canonical homepage.
- **Date modified missing or not updated after content change (1)** — none of the rendered HTML pages emit `dateModified` in JSON-LD even though the build already computes real per-route, per-locale git modification dates in `src/lib/sitemap-dates.ts` for `/sitemap-{locale}.xml`.
- **Article page missing Article schema (1)** and **Article page missing machine-readable dates (1)** — the site has no blog or article pages (`/blog` and `/{locale}/blog` permanently 308-redirect to `/` / `/{locale}`). Ahrefs' heuristic likely misclassified a single commercial page (such as `/`, `/reviews`, or a `/services/*` page using semantic HTML `<article>` cards). Fabricating `Article`/`BlogPosting` schema or `datePublished` on commercial pages would misrepresent the content and is explicitly out of scope; emitting truthful `WebPage.dateModified` addresses machine-readable freshness without faking article markup.
- **Changed pages not submitted to IndexNow** — IndexNow is not yet configured (previously tracked as pending task `2.2` in `add-third-party-presence-and-trust-content`).

## What Changes

- **Structured data (`site-seo`)**:
  - Emit `"@type": ["HomeAndConstructionBusiness", "Organization"]` on the single canonical `#business` node in `src/lib/seo-structured.ts` with `url: "https://kotremont.com/"` and `contactPoint.areaServed` referencing `Antalya Province` (no fabricated `email`, `foundingDate`, `legalName`, `openingHours`, or ratings).
  - Emit a `WebPage` JSON-LD node on `/` and `/services/{slug}` alongside the existing `AboutPage`, `ContactPage`, and `CollectionPage` nodes on `/about`, `/contact`, `/reviews`, and `/services`.
  - Include `publisher: {"@id": "https://kotremont.com/#business"}` and truthful `dateModified` (read from `src/lib/sitemap-dates.ts` for the active locale and canonical route, omitted when unavailable) on every page-level `WebPage` subtype node.
- **Sitemap date tracking (`sitemap`)**:
  - Track `src/config/service-summaries.ts` for `/` and `/services` in `scripts/generate-sitemap-dates.mjs` so `<lastmod>` and `dateModified` update when service summary copy changes.
  - Refresh the committed `src/lib/sitemap-dates.ts` via `vpr generate:sitemap-dates` / `vpr build`.
- **IndexNow support (`site-seo`)**:
  - Publish a public IndexNow verification key file at `public/5553a7a24ee320a89b4a9c64a9de4eb4.txt` (containing only the key string) and discover it directly in `scripts/submit-indexnow.mjs`.
  - Add `scripts/submit-indexnow.mjs` and the `submit:indexnow` package script supporting `--all`, `--since <YYYY-MM-DD>`, `--urls <csv>`, `--dry-run`, and default changed-URL detection from the built sitemap XML (never running network POSTs automatically during `vp build`).
  - Mark backlog task `2.2` complete in `openspec/changes/add-third-party-presence-and-trust-content/tasks.md`.

## Out of Scope

- Adding fake `Article` / `BlogPosting` schema, `datePublished`, `article:published_time`, or `author` to non-article commercial pages.
- Fabricating `email`, `foundingDate`, `legalName`, `openingHours`, `priceRange`, or `AggregateRating` on the business entity.
- Changing Ahrefs project crawl settings directly (the owner must paste the published IndexNow key into Ahrefs Project Settings → Site Audit → Crawl settings → IndexNow, and check the single URL flagged as an "article" in Ahrefs).
- Deploying to production or submitting URLs to IndexNow before the key file is live on `https://kotremont.com`.

## Capabilities

### Modified Capabilities

- `site-seo`: Declare both `HomeAndConstructionBusiness` and `Organization` on the canonical business entity, emit `WebPage` (and subtype) nodes with `publisher` and real git `dateModified` on indexable pages, and publish a static IndexNow verification key with a manual/post-deploy submission script.
- `sitemap`: Include `src/config/service-summaries.ts` when computing per-route `<lastmod>` dates for `/` and `/services`.

## Impact

- Affected files: `src/lib/seo-structured.ts`, `src/routes/index.tsx`, `src/lib/sitemap-dates.ts`, `scripts/generate-sitemap-dates.mjs`, `scripts/submit-indexnow.mjs`, `public/5553a7a24ee320a89b4a9c64a9de4eb4.txt`, `package.json`, and `openspec/changes/add-third-party-presence-and-trust-content/tasks.md`.
- Note on lint limits: keep `src/lib/seo-structured.ts` under the 250 non-blank/non-comment line limit.
