## ADDED Requirements

### Requirement: Localize URLs with prefix-except-default

The site SHALL keep Russian canonical URLs unprefixed and serve future locales under `/{locale}/...` for the same route tree.

#### Scenario: Russian page keeps canonical address

- **WHEN** a visitor or crawler requests `/services/showerrepair` (any existing page)
- **THEN** the Russian version is served at that unprefixed address.

#### Scenario: Future locale gets prefixed address

- **WHEN** a locale is added to the Paraglide project
- **THEN** the same page is also reachable at `/{locale}/...` without duplicating route files.

### Requirement: Resolve locale per request without flicker

The site SHALL resolve the locale server-side from the URL and render `<html lang>` and translated content in the first response.

#### Scenario: Page loads with correct language

- **WHEN** a visitor opens any page
- **THEN** the server-rendered `<html lang>` matches the resolved locale and visible copy does not change after hydration.

### Requirement: Source visible copy from Paraglide messages

All user-facing Russian copy SHALL come from Paraglide message functions backed by `messages/ru.json`, preserving the original wording.

#### Scenario: Copy audit

- **WHEN** the message catalog and components are inspected
- **THEN** no hardcoded Russian sentence remains in routes, components, config display strings, SEO titles/descriptions, aria labels, or alt texts outside `messages/ru.json` (identifiers such as slugs, URLs, and asset paths excluded).

### Requirement: Offer a footer language switcher

The footer SHALL list every configured locale as a real link to the same page in that locale, marking the current locale.

#### Scenario: Visitor switches language

- **WHEN** a visitor uses the footer switcher
- **THEN** each locale is a link to the localized URL of the current page and the current locale is marked with `aria-current`.
