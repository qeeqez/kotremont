## MODIFIED Requirements

### Requirement: Publish sitemap for prerendered routes

The production site SHALL expose a sitemap at `/sitemap.xml` containing indexable public prerendered pages as absolute URLs on the canonical site host. Sitemap `<lastmod>` entries SHALL use real per-route, per-locale git modification dates computed from all content-bearing route components (including `src/config/service-summaries.ts` for `/` and `/services`) and locale message catalogs, and SHALL be omitted if unavailable.

#### Scenario: Production build generates sitemap

- **WHEN** the production site is built with prerendering enabled
- **THEN** the build emits `/sitemap.xml` and child locale sitemaps with `https://kotremont.com` URLs
- **AND** each URL uses the real git modification date of that route's source components (including homepage scenarios, FAQ, popular-tasks sections, and service summaries) or locale message catalog, omitting `<lastmod>` when git history is unavailable

#### Scenario: A crawler finds links to review screenshots

- **WHEN** a production build crawls links to the original review screenshots
- **THEN** the review page appears in the sitemap and the screenshot files remain separate media assets
