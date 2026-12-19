## Why

Search Console flags the `/reviews` ItemList-of-Reviews JSON-LD with critical issue "Missing field author". Per Google's current [review snippet requirements](https://developers.google.com/search/docs/appearance/structured-data/review-snippet), a `Review` needs `author`, `itemReviewed` (+name) AND `reviewRating` + `ratingValue` — we have neither author nor any rating data, so fixing `author` alone would only surface `reviewRating` next.

More decisively, Google's [self-serving reviews rule](https://developers.google.com/search/docs/appearance/structured-data/review-snippet#guidelines) makes reviews of entity A published on entity A's own site (structured data or embedded widget) **ineligible for the star review feature, full stop**. Our reviews are customer reviews of KotRemont on kotremont.com — textbook self-serving. Additionally, ratings "must be sourced directly from users" and must not be editor-curated; we have no user rating flow, so any `ratingValue` we wrote would risk a manual action.

## What Changes

- Remove the `ItemList` of `Review` JSON-LD block from `src/routes/reviews.tsx` head (visible gallery content, images, and distinct alts unchanged).
- Delete now-dead `getReviewsStructuredData()` + `ReviewStructuredDataInput` from `src/lib/seo-structured.ts`.
- Untouched: Business, WebSite, BreadcrumbList, Service, FAQPage markup (not review snippets, unaffected by this rule).
- Fix the `generate-llms.mjs` default output dir (`dist/client` → `.cloudflare/output/v1/workers/default/assets`): since the Cloudflare Vite plugin v2 migration the build no longer emits `dist/`, so the post-build hook failed on clean checkouts and the llms/markdown files silently stopped deploying. Unblocks the build and restores the feature.

## Capabilities

### Removed Capabilities

- `site-seo`: `Review` ItemList structured data on `/reviews` (was ineligible for rich results and generated critical Search Console errors).

## Out of Scope

- A genuine user-rating collection flow (names + ratings + dates, visibly displayed) — the only path to eligible review snippets; a product decision, not taken here.
- Archiving (verify only, per task instructions).
