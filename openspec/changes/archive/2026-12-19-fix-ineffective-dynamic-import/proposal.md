# Proposal

## Why

`src/routes/services_.$category.tsx` lazy-loads `@/config/services` to keep the full service-page catalog out of unrelated chunks, but `src/lib/sitemap.ts` and `src/lib/og/pages.ts` statically import the same module. Rolldown therefore reports `[INEFFECTIVE_DYNAMIC_IMPORT]` because the dynamic import cannot split the full catalog into its own chunk.

## What Changes

- Use `serviceSlugs` from `@/config/identifiers` in `src/lib/sitemap.ts` instead of loading the full service catalog.
- Use `getServiceSummaries()` in `src/lib/og/pages.ts` and include the localized service page title in the lightweight service summary.
- Keep the service detail route lazy-loading `@/config/services`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a refactor to restore effective chunk splitting without changing rendered output.

## Impact

`src/config/service-summaries.ts`, `src/lib/sitemap.ts`, and `src/lib/og/pages.ts`.
