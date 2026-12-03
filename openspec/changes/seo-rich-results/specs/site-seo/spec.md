## ADDED Requirements

### Requirement: Publish service rich-result structured data

Each service detail page SHALL expose `FAQPage` JSON-LD matching its visible questions and `Service` JSON-LD describing the offered service, with the provider referencing the business node, `areaServed` identifying Antalya (TR), the canonical page URL, and the page locale.

#### Scenario: A crawler reads a service detail page

- **WHEN** a crawler reads `/services/interior` (or any service detail page)
- **THEN** it finds a valid `FAQPage` whose questions and answers match the visible FAQ and a valid `Service` with `serviceType`, `provider` referencing the business `@id`, `areaServed` of Antalya/TR, canonical `url`, and matching `inLanguage`
- **AND** all `@id`s on the page are unique

### Requirement: Publish review structured data without fabricated ratings

The reviews page SHALL expose an `ItemList` of `Review` JSON-LD entries matching the visible reviews, without any rating or aggregate rating.

#### Scenario: A crawler reads the reviews page

- **WHEN** a crawler reads `/reviews`
- **THEN** it finds a valid `ItemList` whose `Review` entries match the visible review subjects, bodies, and images, each linked to the reviewed business
- **AND** no `reviewRating` or `aggregateRating` is present

### Requirement: Publish complete and truthful business structured data

The business JSON-LD SHALL list all site locales as available languages and SHALL include a postal address identifying Antalya, Türkiye, while continuing to use only verified details (no invented street address, opening hours, geo-coordinates, or ratings) with an absolute-URL logo.

#### Scenario: A crawler reads business data

- **WHEN** a crawler reads any indexable page
- **THEN** the business node lists 24 available languages, contains a `PostalAddress` with `addressLocality` Antalya and `addressCountry` TR, keeps the absolute logo URL, and contains no `openingHours`, `geo`, or rating properties
