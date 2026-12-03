## MODIFIED Requirements

### Requirement: Publish sitemap for prerendered routes

The production site SHALL expose a sitemap at `/sitemap.xml` containing indexable public prerendered pages discovered by TanStack Start link crawling as absolute URLs on the canonical site host. Each sitemap entry SHALL include a `<lastmod>` modification timestamp reflecting the build date (UTC, `YYYY-MM-DD`) at prerender time, which is the deterministic freshness source for this fully static site.

#### Scenario: Production build generates sitemap

- **WHEN** the production site is built with prerendering enabled
- **THEN** the build emits `/sitemap.xml` containing discovered prerendered routes with `https://kotremont.com` URLs
- **AND** each entry carries a `<lastmod>` with the build date and no query parameters or fragments in `<loc>`

#### Scenario: A crawler finds links to review screenshots

- **WHEN** a production build crawls links to the original review screenshots
- **THEN** the review page appears in the sitemap and the screenshot files remain separate media assets

### Requirement: Publish a sitemap index with per-locale sitemaps

The production site SHALL expose `/sitemap.xml` as a sitemap index listing one child sitemap per locale (e.g. `/sitemap-ru.xml`), each containing that locale's indexable prerendered pages as absolute URLs with hreflang alternates. Each child reference in the index and each URL entry in the locale sitemaps SHALL carry a `<lastmod>` with the build date (UTC, `YYYY-MM-DD`).

#### Scenario: Production build generates the index

- **WHEN** the production site is built
- **THEN** `/sitemap.xml` is a `<sitemapindex>` referencing each `/sitemap-{locale}.xml` on `https://kotremont.com`, each reference carrying a `<lastmod>`.

#### Scenario: Crawler reads a locale sitemap

- **WHEN** a crawler requests `/sitemap-ru.xml`
- **THEN** it receives a `<urlset>` with the locale's public pages (`/`, `/about`, `/services`, `/services/{slug}`, `/reviews`, `/contact`), each with a `<lastmod>`, `<xhtml:link rel="alternate">` entries for every locale and `x-default`, and no redirect/asset/404 entries.
