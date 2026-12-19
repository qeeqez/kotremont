# Proposal: seo-i18n-canonical

## Why

Two latent i18n-routing defects can put non-canonical content in front of crawlers:

1. The Paraglide compiler strategy is `["url", "cookie", "preferredLanguage", "baseLocale"]`.
   Cookie and `Accept-Language` (`preferredLanguage`) detection sit ahead of the
   `baseLocale` fallback and participate in middleware redirect/`Vary` decisions, so the
   canonical unprefixed URL `/` is one strategy-reorder or header variation away from
   resolving — or redirecting — to non-`ru` content while its canonical, hreflang, and
   `og:url` tags all claim `https://kotremont.com/`. That is a canonical mismatch
   (cloaking-shaped) for crawlers.
2. `PageIntro` builds its `BreadcrumbList` `item` URLs from `useLocation()`'s pathname,
   which is already localized (e.g. `/tr/services`), and passes it straight into
   `localizedAbsoluteUrl()`, which localizes again — producing URLs such as
   `/tr/tr/services` that diverge from the page canonicals emitted by `createSeoMetadata`.
   The breadcrumb JSON-LD is also rendered as a body `<script>` instead of in `head()`,
   and its `JSON.stringify` output is not escaped against `</script>` breakouts.

## What Changes

- Set the Paraglide strategy to `["url", "baseLocale"]` (the documented "URL as source
  of truth" pattern) in `vite.config.ts`, so the URL path alone determines the locale:
  `/` always serves base-locale `ru`, `/{locale}/...` serves that locale, and neither
  cookies nor `Accept-Language` can change content or trigger redirects. `src/server.ts`
  keeps the standard TanStack `paraglideMiddleware` integration unchanged.
- Fix `PageIntro` breadcrumb URLs: de-localize the router pathname with
  `deLocalizeHref()` before calling `localizedAbsoluteUrl()`, so breadcrumb `item`
  URLs exactly equal the canonicals from `createSeoMetadata`. Share one
  `getBreadcrumbItems()` helper in `src/lib/seo.ts` between the component and route heads.
- Move `BreadcrumbList` JSON-LD from the body `<script>` into each inner route's
  `head()` `scripts` (about, services, service detail, reviews, contact), serialized
  with `<` escaped as `\u003c` so a `</script>` sequence can never break out.

## Capabilities

### Modified Capabilities

- `site-seo`: locale-aware canonical/hreflang guarantees (URL-only locale resolution)
  and breadcrumb structured-data accuracy/placement.

## Impact

- `vite.config.ts`, `src/lib/seo.ts`, `src/components/PageIntro.tsx`, five route files
  (`about`, `services`, `services_.$category`, `reviews`, `contact`).
- No visual changes; head-only JSON-LD moves plus a compile-time strategy change.
  Language switching stays URL-based (footer links already use `localizeHref`), so no
  cookie-based switcher breaks. No new dependencies.
