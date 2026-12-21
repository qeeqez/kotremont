# sitemap Specification

## Purpose

The site publishes a machine-readable sitemap so search engines can discover its publicly available, prerendered routes using canonical absolute URLs.

## Requirements

### Requirement: Publish sitemap for prerendered routes

The production site SHALL expose a sitemap at `/sitemap.xml` containing indexable public prerendered pages as absolute URLs on the canonical site host. Sitemap `<lastmod>` entries SHALL use real per-route, per-locale git modification dates computed from all content-bearing route components (including `src/config/service-summaries.ts` for `/` and `/services`) and locale message catalogs, and SHALL be omitted if unavailable.

#### Scenario: Production build generates sitemap

- **WHEN** the production site is built with prerendering enabled
- **THEN** the build emits `/sitemap.xml` and child locale sitemaps with `https://kotremont.com` URLs
- **AND** each URL uses the real git modification date of that route's source components (including homepage scenarios, FAQ, popular-tasks sections, and service summaries) or locale message catalog, omitting `<lastmod>` when git history is unavailable

#### Scenario: A crawler finds links to review screenshots

- **WHEN** a production build crawls links to the original review screenshots
- **THEN** the review page appears in the sitemap and the screenshot files remain separate media assets

### Requirement: Publish a sitemap index with per-locale sitemaps

The production site SHALL expose `/sitemap.xml` as a sitemap index listing one child sitemap per locale (e.g. `/sitemap-ru.xml`), each containing that locale's indexable prerendered pages as absolute URLs with hreflang alternates.

#### Scenario: Production build generates the index

- **WHEN** the production site is built
- **THEN** `/sitemap.xml` is a `<sitemapindex>` referencing each `/sitemap-{locale}.xml` on `https://kotremont.com`.

#### Scenario: Crawler reads a locale sitemap

- **WHEN** a crawler requests `/sitemap-ru.xml`
- **THEN** it receives a `<urlset>` with the locale's public pages (`/`, `/about`, `/services`, `/services/{slug}`, `/reviews`, `/contact`), each with `<xhtml:link rel="alternate">` entries for every locale and `x-default`, and no redirect/asset/404 entries.
