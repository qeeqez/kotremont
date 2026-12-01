# sitemap Specification

## Purpose

The site publishes a machine-readable sitemap so search engines can discover its publicly available, prerendered routes using canonical absolute URLs.

## Requirements

### Requirement: Publish sitemap for prerendered routes

The production site SHALL expose a sitemap at `/sitemap.xml` containing public prerendered routes discovered by TanStack Start link crawling as absolute URLs on the canonical site host.

#### Scenario: Production build generates sitemap

- **WHEN** the production site is built with prerendering enabled
- **THEN** the build emits `/sitemap.xml` containing discovered prerendered routes with `https://kotremont.com` URLs
