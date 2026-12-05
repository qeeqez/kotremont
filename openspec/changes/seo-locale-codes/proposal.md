## Why

Locale codes are scattered across the repo: `project.inlang/settings.json`, 24 message files, `ogLocaleByLocale` (`src/lib/seo.ts`), `inLanguageByLocale` (`src/lib/seo-structured.ts`), `languageEnglishNames` (`src/config/identifiers.ts`), the footer `languageName()` record, 24 `og-image-*.png` files, 24 `sitemap-*.xml.ts` routes, and 50 blog redirect rules. A prior audit found a real inconsistency of this class (`og:locale: no_NO`, which Facebook's closed locale enum does not contain — the only value in either map that no consumer accepts). Manual audits do not scale; the check must run itself.

## What Changes

- `src/lib/seo.ts`: `ogLocaleByLocale.no` changes `no_NO` → `nb_NO` (verified: content is Bokmål, FB lists `nb_NO`/`nn_NO`, never `no_NO`). No other map value changes: every other code is the same language in both maps, and unsupported-but-accurate codes (e.g. Turkmen, Kyrgyz) degrade gracefully.
- `src/lib/seo-structured.ts`: `availableLanguages` is derived from `locales` × `languageEnglishNames` instead of a second hardcoded 24-name list, so adding a locale cannot leave contact-point languages behind.
- New `scripts/check-locales.mjs` (`bun run check:locales`, wired into lefthook `pre-push`): asserts key-set equality of all nine locale surfaces above, `language_TERRITORY` shape for og values, per-locale `language_name_*` keys, matching `renderLocaleSitemap()` args (base locale may use the `baseLocale` constant), and full _redirects locale coverage.

## Capabilities

### Added Capabilities

- `site-seo`: locale-code consistency is machine-checked on every push; Norwegian share metadata uses the Facebook-supported `nb_NO` locale.

## Out of Scope

- `inLanguage` region subtags (`ar-AR`, `tk-TR`, `no-NO`): structurally valid BCP 47, left untouched pending translator review.
- Unsupported-but-accurate `og:locale` codes (Turkmen, Kyrgyz): left as-is, ignored gracefully by consumers.
- Archiving (verify only, per task instructions).
