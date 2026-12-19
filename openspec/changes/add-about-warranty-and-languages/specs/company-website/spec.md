## ADDED Requirements

### Requirement: Present communication languages on the company page

The `/about` page SHALL include a dedicated languages and communication section (`#languages`) stating only verified brand-level capabilities: craftsmen speak Russian, English, and Turkish; understand other CIS languages; and use a translator for European languages.

#### Scenario: Visitor checks which languages the craftsmen support

- **WHEN** a visitor opens `/about` or navigates directly to `/about#languages` in any supported locale
- **THEN** the page displays a semantic section with the `#languages` anchor detailing spoken Russian, English, and Turkish, comprehension of other CIS languages, and translator support for European languages
- **AND** all copy comes from the active locale's Paraglide message catalog without hardcoded text

### Requirement: Detail brand-level warranty and work terms on the company page

The `/about` page SHALL include a dedicated warranty and work terms section (`#warranty`) organizing verified facts for the up-to-24-month warranty on completed work—its scope across all five service categories, confirmation during estimate discussion before work starts, wholesale and client-supplied materials handling, advance agreement of cash and cashless payment options, and Antalya Province on-site visit coverage—alongside navigation links to `/contact` and `/services`.

#### Scenario: Visitor reviews warranty scope and terms before contacting the company

- **WHEN** a visitor opens `/about` or navigates directly to `/about#warranty` in any supported locale
- **THEN** the page displays a semantic section with the `#warranty` anchor stating the up-to-24-month qualification, the five covered service categories, confirmation when discussing the estimate before work starts, materials purchasing and client-supplied materials handling, cash and cashless payment options agreed in advance, and Antalya Province visit coverage
- **AND** the section omits unsupported legal clauses, prices, schedules, response times, ratings, team size, or opening hours
- **AND** the section provides direct links to `/contact` and `/services` in the active locale
