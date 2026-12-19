## 1. Business structured data fixes

- [x] 1.1 Expand `contactPoint.availableLanguage` in `src/lib/seo.ts` to all 24 locales and add `PostalAddress` (Antalya/TR); keep absolute logo URL, no `openingHours`/`geo`/ratings. Verify with `node -e JSON.parse` on the emitted JSON and confirm `inLanguage` matches locale.
- [x] 1.2 Add `getServiceStructuredData()` and `getReviewsStructuredData()` helpers to `src/lib/seo.ts` (FAQPage + Service; ItemList of Reviews without ratings). Verify each output parses as JSON and `@id`s are unique.

## 2. Route wiring

- [x] 2.1 Wire service `head()` scripts in `src/routes/services_.$category.tsx` so FAQ/Service JSON-LD is SSR-prerendered per locale. Verify prerendered HTML for `/services/interior` contains both schemas matching visible content.
- [x] 2.2 Wire reviews `head()` scripts in `src/routes/reviews.tsx` so the ItemList of Reviews is SSR-prerendered. Verify prerendered HTML for `/reviews` contains the ItemList with no rating properties.

## 3. Verification

- [x] 3.1 Run `vp build` (or `bun run build`) and inspect prerendered HTML for `/services/interior` and `/reviews`: JSON-LD present, valid, locale-matched, no duplicate `@id`s. Verify with `node -e JSON.parse` on extracted blocks.
