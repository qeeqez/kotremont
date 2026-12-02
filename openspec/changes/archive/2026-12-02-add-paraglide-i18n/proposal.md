## Why

The site is Russian-only with hardcoded copy. Adding languages later requires typed messages, locale-aware URLs, and a multilingual sitemap. Paraglide provides compiler-based, type-safe messages that fit TanStack Start SSR/SSG without a runtime dictionary.

## What Changes

- Set up Paraglide with Russian (`ru`) as base/default locale and no additional locales yet.
- Keep canonical Russian URLs unprefixed (`/services/...`); future locales use a prefix (`/{locale}/...`) via Paraglide URL localization and router rewrite.
- Move all user-facing Russian copy (routes, components, config, SEO) into `messages/ru.json` without changing wording.
- Replace TanStack single-file sitemap with a sitemap index (`/sitemap.xml`) plus per-locale sitemaps, including hreflang alternates.
- Emit canonical + hreflang (`x-default`) links on every indexable page and set `<html lang>` from the resolved locale.
- Add a footer language switcher (real links, shows current locale, ready for future locales).

## Capabilities

### New Capabilities

- `multilingual-foundation`: Paraglide messages, locale URL strategy, locale-aware SEO head, sitemap index, and language switcher.

### Modified Capabilities

- `company-website`: All visible copy comes from Paraglide messages; footer gains a language switcher.
- `site-seo`: Canonical/hreflang/`og:locale`/`<html lang>` become locale-aware.
- `sitemap`: Single sitemap becomes an index plus per-locale sitemaps.

## Out of Scope

- Actual translations or additional locales (only `ru` messages now).
- Translated pathnames (slugs stay as-is across locales for now).
- Blog content or CMS integration.
