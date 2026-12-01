# Proposal

## Why

The site already builds a sitemap, but its robots file does not point crawlers to it and the current landing page lacks useful search and social metadata. Add an SEO foundation for the current landing page while leaving the in-progress site structure ready for its later multi-page rework.

## What Changes

- Keep TanStack Start's default prerender link-crawled sitemap generation and point `robots.txt` to it.
- Add title, description, canonical URL, Open Graph and Twitter metadata to the current landing page.
- Add JSON-LD using only the business details already present in the site.
- Add a branded 1200×630 social preview image.

## Capabilities

### New Capabilities

- `site-seo`: Provide crawler directives, structured business data, and accurate page metadata for search and social sharing.

### Modified Capabilities

- `sitemap`: Generate from routes discovered by TanStack Start's default prerender link crawling.

## Impact

Affected files include `public/robots.txt`, a new social preview asset, shared SEO metadata, and the landing page head definition.
