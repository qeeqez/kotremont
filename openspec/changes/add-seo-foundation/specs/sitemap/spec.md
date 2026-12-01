# Spec Delta

## MODIFIED Requirements

### Requirement: Publish sitemap for prerendered routes

The production site SHALL expose a sitemap at `/sitemap.xml` containing discovered indexable public prerendered routes as absolute URLs on the canonical site host.

#### Scenario: Production build generates sitemap

- **WHEN** the production site is built with prerendering enabled
- **THEN** the build emits `/sitemap.xml` containing indexable prerendered routes with `https://kotremont.com` URLs

#### Scenario: Non-indexable routes are omitted

- **WHEN** a prerendered route is marked as excluded from indexing
- **THEN** the route does not appear in `/sitemap.xml`
