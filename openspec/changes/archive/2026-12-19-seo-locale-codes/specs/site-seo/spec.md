## ADDED Requirements

### Requirement: Locale codes stay consistent across all surfaces

The 24-locale set defined in `project.inlang/settings.json` SHALL be the single source of truth. Message files, `ogLocaleByLocale`, `inLanguageByLocale`, `languageEnglishNames`, the footer language switcher, `og-image-*.png` assets, `sitemap-*.xml.ts` routes (each rendering its own locale), and blog redirect rules SHALL cover exactly that set, enforced by `scripts/check-locales.mjs` on every push.

#### Scenario: A locale is added or renamed

- **WHEN** the locale set changes
- **THEN** `bun run check:locales` fails until every surface above is updated to match

### Requirement: Norwegian share metadata uses a Facebook-supported locale

`og:locale` for the Norwegian locale SHALL be `nb_NO`, matching the Bokmål content and Facebook's supported locale list.

#### Scenario: A Norwegian page is shared to Facebook

- **WHEN** the Facebook crawler scrapes any `/no/` page
- **THEN** `og:locale` parses as a supported locale instead of falling back to default
