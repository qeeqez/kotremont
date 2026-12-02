# Design

## Context

TanStack Start already emits `dist/client/sitemap.xml` from prerendered routes at `https://kotremont.com`. The current robots file only allows crawling, and the landing page lacks search and social metadata. Other routes are in-progress placeholders for a later site rework. Existing business contact and service-area details live in `src/config/content.ts`.

## Goals / Non-Goals

**Goals:**

- Connect `robots.txt` to TanStack Start's generated sitemap.
- Render server-side metadata and a canonical URL for the current landing page.
- Provide JSON-LD from verified business information and a static social preview image.

**Non-Goals:**

- Invent a street address, opening hours, customer ratings, or other unavailable business facts.
- Configure external Google Business Profile, Search Console, analytics, or backlinks.

## Decisions

- Use `robots.txt` with `User-agent: *`, `Allow: /`, and the absolute sitemap directive.
- Keep TanStack Start's sitemap generation on the existing prerender and link-crawling setup, without a custom page list or route exclusions.
- Add landing-page metadata for title, description, canonical URL, Open Graph, and Twitter cards. Use an absolute 1200×630 PNG for social previews.
- Add JSON-LD through TanStack Router's `script:ld+json` metadata descriptor. Describe the Antalya service area and existing phone, email, logo, and social profiles, while omitting unknown address and hours.

## Risks / Trade-offs

- [The business has no published street address or hours in the repository] → Omit those optional fields rather than publish guessed data.
- [Social platforms cache preview metadata] → Publish a versioned static image path and verify the rendered absolute image URL.
- [Other routes remain placeholders during the current site rework] → Keep SEO content focused on the landing page; revisit route-specific SEO when the multi-page rework is ready.
