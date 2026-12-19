# Design

## Context

- TanStack Start prerenders pages (`prerender.enabled: true, crawlLinks: true`); route `head()` `scripts` entries and in-component `<script type="application/ld+json">` both end up in prerendered HTML. Business JSON-LD already ships via root `head()` scripts; `BreadcrumbList` ships in-component via `PageIntro`. For consistency and guaranteed SSR output, page-specific graphs go through route `head()` `scripts`.
- Message content is locale-resolved via `m.*()` / `getLocale()`, so structured-data builders must run per-request (inside `head()`), not at module scope.
- Canonical URLs come from `localizedAbsoluteUrl()`; `@id`s are derived from canonical URLs with `#service` / `#faq` / `#reviews` fragments.

## Decisions

1. **Service pages** (`src/routes/services_.$category.tsx`): `head()` returns `createSeoMetadata(...)` meta/links plus `scripts: [FAQPage, Service]` JSON-LD built by new `getServiceStructuredData(service, locale)` helper in `src/lib/seo.ts`. `FAQPage.mainEntity` mirrors the visible `questions` (Question/acceptedAnswer). `Service` carries `serviceType` (short title), `provider: {"@id": businessId}`, `areaServed: Antalya/TR`, `url: canonical`. Both nodes carry `inLanguage`.
2. **Reviews** (`src/routes/reviews.tsx`): `head()` adds one `ItemList` script of `Review` nodes built by `getReviewsStructuredData(reviews, locale)` in `src/lib/seo.ts`. Each `Review` has `name` (subject), `reviewBody` (text), `image` (absolute URL), `inLanguage`, `itemReviewed: {"@id": businessId}`. No `author` (reviews have no author field), no `reviewRating`/`aggregateRating` (no ratings exist — inventing them would violate the truthful-data requirement).
3. **Business node** (`getBusinessStructuredData`): `availableLanguage` becomes an array of language names covering all 24 locales; add `address: PostalAddress {addressLocality: "Antalya", addressCountry: "TR"}` (localized city/country names stay in `areaServed`, address uses stable codes/names). Logo stays absolute. No `openingHours` (not published anywhere) and no `geo` coordinates (no verified coordinates) — recorded as deliberate omissions.
4. **`@id` uniqueness**: business `#business`, website `#website`, service page `#service`, FAQ `#faq`, reviews list `#reviews`. Review items use fragment `#review-<id>` list positions instead of `@id`s to avoid collisions.

## Open Questions

- None. Opening hours and geo were checked against `src/config` and `messages/*.json`: no verified values exist, so both are omitted per the existing "truthful business structured data" requirement.

## Alternatives considered

- In-component `<script>` tags (like `PageIntro` breadcrumbs): works but splits the page's JSON-LD across head/body; `head()` keeps all page schemas together and is proven prerender-safe via the root business node.
- `AggregateRating` on reviews: rejected — no rating data exists; a fabricated rating would risk a search-console penalty.
