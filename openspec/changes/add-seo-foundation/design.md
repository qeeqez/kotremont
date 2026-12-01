# Design

## Context

TanStack Start already emits `dist/client/sitemap.xml` from prerendered routes at `https://kotremont.com`. The current robots file only allows crawling, the root route supplies generic metadata to every route, and the blog/services/contact pages are placeholders. Existing business contact and service-area details live in `src/config/content.ts`.

## Goals / Non-Goals

**Goals:**

- Connect `robots.txt` to the generated sitemap and index only useful public pages.
- Render unique server-side metadata and canonical URLs for the home, services, and contact pages.
- Provide JSON-LD from verified business information and a static social preview image.
- Keep the unfinished blog out of search results until it has articles.

**Non-Goals:**

- Invent a street address, opening hours, customer ratings, or other unavailable business facts.
- Configure external Google Business Profile, Search Console, analytics, or backlinks.

## Decisions

- Use `robots.txt` with `User-agent: *`, `Allow: /`, and the absolute sitemap directive.
- Mark `/blog` `noindex` and use TanStack Start's route-level `sitemap.exclude` option; retain it as a crawlable user-facing route.
- Add a shared metadata helper for canonical URLs, unique descriptions, Open Graph, and Twitter card tags. Use the same absolute 1200×630 PNG for social previews.
- Add JSON-LD through TanStack Router's `script:ld+json` metadata descriptor. Describe the Antalya service area and existing phone, email, logo, and social profiles, while omitting unknown address and hours.
- Replace services and contact placeholder copy with factual details already present in the site's content configuration.

## Risks / Trade-offs

- [The business has no published street address or hours in the repository] → Omit those optional fields rather than publish guessed data.
- [Social platforms cache preview metadata] → Publish a versioned static image path and verify the rendered absolute image URL.
- [The blog may become indexable without review] → Remove its `noindex` and sitemap exclusion only when it has publishable content.
