# Design

## Context

`vite.config.ts` already splits Paraglide translations per locale on the client, yet the client entry chunk (`index-*.js`) still includes route `head()` and `loader()` code across all routes (`services_.$category.tsx`, `service-work-groups.ts`, `service-page-content.ts`, `seo-structured.ts`, and `seo.ts`).

## Goals / Non-Goals

**Goals:**

- Exclude `seo-structured.ts` (JSON-LD builders) and crawler-only `<head>` tag builders (`og:*`, `twitter:*`, `hreflang`, `canonical`, `ogAlternates`) from client JS bundles.
- Keep `service-work-groups.ts` and `service-page-content.ts` out of the client entry chunk and homepage.
- Keep prerendered HTML output byte-identical for crawlers and bots.

**Non-Goals:**

- Changing JSON-LD schemas, meta tags, `hreflang`, or visible page behavior.

## Decisions

- **Lazy route loader + `getServiceSummaries()`:** Add `illustrationSrc` to `ServiceSummary` so `ServiceDirectory` only imports the 5 summary fields, and dynamically `import("@/config/services")` inside `/services/$category`'s `loader`.
- **`import.meta.env.SSR` guards in `head()` and `createSeoMetadata()`:** Vite statically replaces `import.meta.env.SSR` with `false` in the client environment, letting Rolldown dead-code eliminate `seo-structured.ts` and `ogLocaleByLocale`/`localizedAbsoluteUrl` from client chunks while retaining `{title}` and `<meta name="description">` for client SPA navigation.

## Risks / Trade-offs

- [Client `<HeadContent />` vs SSR `<head>`] → React 19 renders `<head>` as a singleton (`inRootOrSingleton === true`) and TanStack Router's `Asset` applies `suppressHydrationWarning: true` on `<meta>`, `<link>`, `<title>`, and `<script>`, while prerendered HTML preserves all crawler tags.
