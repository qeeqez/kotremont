# Tasks

## 1. Decouple Service Catalog from Entry Bundle

- [x] 1.1 Add `illustrationSrc` to `ServiceSummary` in `src/config/services.ts` and switch `src/components/ServiceDirectory.tsx` to `getServiceSummaries()`.
- [x] 1.2 Lazy-import `getServiceBySlug` inside `/services/$category` route `loader` in `src/routes/services_.$category.tsx` and verify `service-work-groups.ts` and `service-page-content.ts` no longer appear in `index-*.js.map`.

## 2. Exclude SSR-Only SEO & JSON-LD from Client Bundles

- [ ] 2.1 Guard `createSeoMetadata` crawler tags (`og:*`, `twitter:*`, `canonical`, `hreflang`) behind `import.meta.env.SSR` in `src/lib/seo.ts`, keeping `{title}` and `description` on the client.
- [ ] 2.2 Guard JSON-LD `scripts` and `ogAlternates` behind `import.meta.env.SSR` across `__root.tsx`, `index.tsx`, `about.tsx`, `services.tsx`, `reviews.tsx`, `contact.tsx`, and `services_.$category.tsx`, verifying `seo-structured.ts` is eliminated from client JS bundles and prerendered HTML retains all JSON-LD and OG/hreflang tags.

## 3. Verification

- [ ] 3.1 Run `vp lint`, `check:locales`, `check:i18n`, `check:i18n:coverage`, and `bun run build`, verifying entry chunk reduction and HTML parity.
