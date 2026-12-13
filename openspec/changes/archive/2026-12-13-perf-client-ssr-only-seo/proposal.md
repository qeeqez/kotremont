# Proposal

## Why

Inspecting the built client entry chunk (`index-*.js`, `301,877` bytes) via its source map shows that it still bundles SSR/crawler-only JSON-LD builders (`seo-structured.ts`), Open Graph/hreflang generators (`seo.ts`), and full service detail content (`service-work-groups.ts`, `service-page-content.ts`, `services.ts`) due to eager route `loader`/`head` imports. Moving those off the client entry path removes unused JavaScript without altering any server-rendered HTML or user-facing behavior.

## What Changes

- Extend `getServiceSummaries()` in `src/config/services.ts` with `illustrationSrc`, switch `ServiceDirectory` to `getServiceSummaries()`, and lazy-import `getServiceBySlug` inside the `/services/$category` route loader so `service-work-groups.ts` and `service-page-content.ts` are excluded from the entry bundle.
- Guard JSON-LD `scripts`, `ogAlternates`, and crawler-only OG/Twitter/canonical/`hreflang` metadata behind `import.meta.env.SSR` so `seo-structured.ts` and crawler metadata logic are tree-shaken from client JavaScript bundles while SSR/prerendered HTML remains identical.

## Capabilities

### New Capabilities

### Modified Capabilities

## Impact

- `src/config/services.ts`, `src/components/ServiceDirectory.tsx`, `src/routes/services_.$category.tsx`
- `src/lib/seo.ts`, `src/routes/__root.tsx`, `src/routes/index.tsx`, `src/routes/about.tsx`, `src/routes/services.tsx`, `src/routes/reviews.tsx`, `src/routes/contact.tsx`
