# Proposal

## Why

Search engines cannot grant rich results (FAQ, Service, Review snippets) for the site because only the business `HomeAndConstructionBusiness`/`WebSite` graph and `BreadcrumbList` are emitted. Service detail pages and the reviews page expose no matching structured data, and the business node understates languages (single "Russian" for a 24-locale site) and lacks a postal address.

## What Changes

- Emit `FAQPage` + `Service` JSON-LD on service detail pages (`/services/$category`), derived from the page's own visible FAQ and service data, via `head()` `scripts` so output is SSR-prerendered.
- Emit an `ItemList` of `Review` JSON-LD (no ratings — none exist; no `AggregateRating`) on `/reviews`, derived from `getReviews()` content.
- Fix `getBusinessStructuredData()`: `availableLanguage` covers all 24 locales, add `PostalAddress` (Antalya, TR), keep absolute-URL logo; no `openingHours` and no `geo` coordinates (neither is verified in content/config).
- Keep `@id`s unique across graph nodes and keep `inLanguage` locale-matched.

## Capabilities

### Modified Capabilities

- `site-seo`: Rich-result structured data for service and review pages, plus corrected business structured data.

## Impact

- `src/lib/seo.ts`, `src/routes/services_.$category.tsx`, `src/routes/reviews.tsx` (or `ReviewGallery.tsx`), `src/config/reviews.ts` (only if a helper is needed).
- No visual changes; head-only JSON-LD additions. No new dependencies.
