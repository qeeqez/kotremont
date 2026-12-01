## ADDED Requirements

### Requirement: Publish a sitemap index with per-locale sitemaps

The production site SHALL expose `/sitemap.xml` as a sitemap index listing one child sitemap per locale (e.g. `/sitemap-ru.xml`), each containing that locale's indexable prerendered pages as absolute URLs with hreflang alternates.

#### Scenario: Production build generates the index

- **WHEN** the production site is built
- **THEN** `/sitemap.xml` is a `<sitemapindex>` referencing each `/sitemap-{locale}.xml` on `https://kotremont.com`.

#### Scenario: Crawler reads a locale sitemap

- **WHEN** a crawler requests `/sitemap-ru.xml`
- **THEN** it receives a `<urlset>` with the locale's public pages (`/`, `/about`, `/services`, `/services/{slug}`, `/reviews`, `/contact`), each with `<xhtml:link rel="alternate">` entries for every locale and `x-default`, and no redirect/asset/404 entries.
