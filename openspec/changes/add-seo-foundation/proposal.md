# Proposal

## Why

The site already builds a sitemap, but its robots file does not point crawlers to it, all routes inherit generic metadata, and the placeholder blog is exposed as indexable content. Add a coherent SEO foundation with crawl directives, accurate page metadata, structured business data, and a usable social preview.

## What Changes

- Keep TanStack Start sitemap generation, point `robots.txt` to it, and exclude the unfinished blog route.
- Add route-specific titles, descriptions, canonical URLs, Open Graph and Twitter metadata.
- Add JSON-LD using only the business details already present in the site.
- Replace the placeholder services and contact pages with useful content from the existing site data.
- Add a branded 1200×630 social preview image.

## Capabilities

### New Capabilities

- `site-seo`: Provide crawler directives, structured business data, and accurate page metadata for search and social sharing.

### Modified Capabilities

- `sitemap`: Include only indexable public routes and preserve canonical absolute URLs.

## Impact

Affected files include `public/robots.txt`, a new social preview asset, `vite.config.ts` output, shared SEO metadata, route head definitions, and the services/contact page content.
