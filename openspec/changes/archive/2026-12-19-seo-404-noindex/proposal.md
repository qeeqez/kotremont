## Why

Unknown addresses served by the static edge fallback (`public/404.html`) already carry `noindex` and a title. The SPA-rendered 404 does not: client-side navigation to an unknown path (or a bad `/services/:slug`) renders `NotFound` with only the root head, which defines no title, description, or robots directive. The result is an empty `<title>` and an indexable-looking error view.

## What Changes

- Add a `getNotFoundSeo()` helper returning a localized title, description, and `noindex,nofollow` robots directive, reusing the existing `fallback404_title` / `fallback404_text` catalog keys (present in all 24 locales, so no catalog churn and the paraglide coverage check stays green).
- Add a `/$` splat route that renders `NotFound` with that head, so unknown addresses get 404 metadata in SPA navigation.
- Return the same 404 head from `services_.$category` when its loader data is missing (bad slug throws `notFound()`).
- Add default title/description/`robots: index,follow` fallbacks to the root head so routes without their own head (e.g. the `/blog` redirect) never emit an empty `<title>`. Verified in `@tanstack/router-core` (`buildTagsFromMatches`/`projectLane`/`_getAssetMatches`) that deeper-route meta dedupes by `name`/`property` with the deepest title winning, so 404 `noindex,nofollow` heads override the root fallback and indexable pages keep a single title.

## Capabilities

### Added Capabilities

- `site-seo`: SPA-rendered not-found views carry `noindex,nofollow` with a localized title and description; the root head guarantees a non-empty default title/description.

## Out of Scope

- New message catalog keys (reuse existing `fallback404_*` keys).
- Changes to `public/404.html` or its generator (already correct; used as reference).
- Archiving (verify only, per task instructions).
