## ADDED Requirements

### Requirement: Emit locale-aware canonical and hreflang metadata

Each indexable page SHALL render a canonical link to its Russian (base) URL plus `hreflang` alternates for every configured locale and `x-default`, with matching `og:locale` and `og:url`.

#### Scenario: Crawler reads alternates

- **WHEN** a crawler reads any indexable page
- **THEN** it finds `rel="canonical"` pointing at the unprefixed URL, one `rel="alternate" hreflang="..."` link per locale, an `x-default` link, and an `og:locale` matching the page locale.

#### Scenario: Document language matches locale

- **WHEN** a page is server-rendered
- **THEN** `<html lang>` equals the resolved locale (e.g. `ru`).
