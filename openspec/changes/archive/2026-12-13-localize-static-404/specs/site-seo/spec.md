## MODIFIED Requirements

### Requirement: Return a not-found response for missing pages

The static deployment SHALL return HTTP 404 and a navigable error page for unknown addresses. The static edge fallback page is a single file served as-is before any worker runs, so it SHALL localize itself client-side from the requested URL: a supported non-default locale prefix (e.g. `/zh/nonexistent`) selects that locale for the page title, heading, text, navigation label, text direction, and nav links, while any other address uses the base locale (Russian) with unprefixed links. The browser's language SHALL NOT influence the locale. The page SHALL stay `noindex` and absent from the sitemap.

#### Scenario: A visitor enters an incorrect address

- **WHEN** a visitor or crawler requests an address that does not correspond to a page, redirect, or asset
- **THEN** the response status is 404, the page links back to available content, and the error page is absent from the sitemap

#### Scenario: A visitor enters an incorrect address under a locale prefix

- **WHEN** a visitor requests `/zh/nonexistent`, whatever their browser language is
- **THEN** the 404 page is shown in Chinese and its nav links point to `/zh/services` and `/zh/contact`

#### Scenario: A visitor enters an incorrect unprefixed address

- **WHEN** a visitor requests `/nonexistent` with an English browser language
- **THEN** the 404 page is shown in Russian and its nav links point to `/services` and `/contact`

#### Scenario: A right-to-left locale

- **WHEN** a visitor requests `/ar/nonexistent`
- **THEN** the page sets `lang="ar"` and `dir="rtl"`
