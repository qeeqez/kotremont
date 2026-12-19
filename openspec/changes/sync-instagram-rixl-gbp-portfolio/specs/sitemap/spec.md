# Spec Delta

## ADDED Requirements

### Requirement: Include published projects and video entries in localized sitemaps

Once `/projects` and `/projects/{slug}` pages are published, each locale sitemap SHALL include them with real git `<lastmod>` dates and `hreflang` alternates, and video project URLs SHALL emit `<video:video>` metadata referencing public poster and stream URLs.

#### Scenario: Production build generates sitemaps with published video projects

- **WHEN** at least one published video project exists and the site is built
- **THEN** each `/sitemap-{locale}.xml` includes `/projects` and `/projects/{slug}` with `hreflang` alternates, `x-default`, and real git `<lastmod>`
- **AND** each video project `<url>` includes a `<video:video>` element with `<video:thumbnail_loc>`, `<video:title>`, `<video:description>`, and `<video:content_loc>` or `<video:player_loc>`
