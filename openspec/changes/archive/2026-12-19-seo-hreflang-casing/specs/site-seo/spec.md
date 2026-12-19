## MODIFIED Requirements

### Requirement: Emit locale-aware canonical and hreflang metadata

Each indexable page SHALL render a canonical link to its own localized URL plus lowercase `hreflang` alternates for every configured locale and `x-default`, with matching `og:locale`, `og:url`, and `og:image:type`.

#### Scenario: Crawler reads alternates

- **WHEN** a crawler reads any indexable page
- **THEN** it finds `rel="canonical"` pointing at its canonical URL in the same language, one `rel="alternate" hreflang="..."` link per locale with the attribute name in lowercase, an `x-default` link to the unprefixed Russian URL, an `og:locale` matching the page locale, and `og:image:type` of `image/png`.

#### Scenario: Document language matches locale

- **WHEN** a page is server-rendered
- **THEN** `<html lang>` equals the resolved locale (e.g. `ru`).

### Requirement: Expose language alternatives without JavaScript

The footer language switcher SHALL render a static crawlable fallback listing every supported locale with lowercase `hreflang` links, while keeping the existing dialog interaction for visitors with JavaScript.

#### Scenario: A crawler without JavaScript reads the footer

- **WHEN** a crawler parses any server-rendered page with scripting disabled
- **THEN** it finds a `<noscript>` list linking to each supported locale with matching lowercase `hreflang` and `lang` attributes
