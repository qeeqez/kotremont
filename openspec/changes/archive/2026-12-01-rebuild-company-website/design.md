# Design

## Context

The pre-redesign homepage is the reference for the original messenger destinations and the six existing review assets. The owner supplied the authoritative business content and confirmed the qualified warranty wording from the original page and identified unsupported staffing claims.

## Goals / Non-Goals

- Give the site a cohesive editorial construction aesthetic with warm off-white surfaces, dark ink, worksite orange, strong typography, and architectural photography identified as illustrative.
- Make the service inventory easy to scan and share by category.
- Offer direct contact and practical guidance about what to send when requesting an estimate.
- Use the original review screenshots as read-only linked images. Accepting reviews or inquiries on the site would require a separate service.

## Decisions

- Keep TanStack Start and shared server-rendered navigation. Publish `/`, `/services`, `/services/<category>`, `/about`, `/reviews`, and `/contact`. Preserve `/blog` as a compatibility redirect to the home page and omit it from navigation and the sitemap.
- Store the original service lists, contact links, and verified advantages in shared data. Use five statically discoverable category links and a typed category route.
- Reuse the original logo, messenger icons, and review files. Use one local editorial image on the homepage with a visible caption describing it as illustrative.
- Generate page metadata through the existing SEO helper and serve verified business JSON-LD at the shared root. Route links support the existing prerender crawler and sitemap generation. Cloudflare serves extensionless canonical URLs without trailing slashes on interior pages.

## Risks / Trade-offs

Use the original qualified wording «Гарантия на выполненные работы до 24 месяцев» wherever the warranty is mentioned. The supplied source has no portfolio documentation, so the site directs visitors to the owner-provided Instagram account for real project photos and videos.
