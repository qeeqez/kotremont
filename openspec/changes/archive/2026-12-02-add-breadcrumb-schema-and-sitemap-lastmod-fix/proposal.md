# Proposal

## Why

The generated sitemap currently assigns build-time metadata as if every route had just changed, which can mislead crawlers about page freshness. Inner pages already show a breadcrumb trail to visitors, but do not expose the same hierarchy as structured data.

## What Changes

- Remove generated `lastmod` values when they do not reflect actual page modification dates.
- Add BreadcrumbList JSON-LD that matches the visible breadcrumb hierarchy on inner pages.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `sitemap`: Sitemap entries omit unreliable modification timestamps.
- `site-seo`: Inner pages expose structured breadcrumb data matching visible navigation.

## Impact

Affects TanStack Start sitemap configuration and the shared page intro breadcrumb component. No dependencies or public routes change.
