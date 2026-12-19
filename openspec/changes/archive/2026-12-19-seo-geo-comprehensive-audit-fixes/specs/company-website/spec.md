# Spec Delta

## MODIFIED Requirements

### Requirement: Surface popular repair tasks and Antalya renovation scenarios

The homepage and services catalog SHALL present scannable links for common Antalya repair tasks linking directly to the relevant service work groups, and the homepage SHALL describe common Antalya homeowner scenarios linking to their corresponding service categories.

#### Scenario: Visitor looks for a specific trade or task on the homepage or catalog

- **WHEN** a visitor views the homepage or services catalog
- **THEN** they see concrete task links covering handyman ("мастер на час"), plumbing, electrical work, mold removal, tiling and bathroom renovation, wall painting and laminate, custom kitchens and wardrobes, balcony glazing and mosquito nets, roof and facade repair, and odor removal
- **AND** each task link opens the corresponding service page section

#### Scenario: Visitor reads Antalya renovation scenarios on the homepage

- **WHEN** a visitor scrolls the homepage
- **THEN** they see concise scenarios for move-in or rental refresh, humidity and seasonal rain protection, and finishing a developer-delivered apartment without unsupported price or schedule promises
- **AND** each scenario links directly to the most relevant service category page

### Requirement: Provide a homepage buyer FAQ

The homepage SHALL include an expandable buyer FAQ section with concise, standalone 40–60 word answers covering estimates, wholesale materials, urgent handyman visits, Russian-speaking craftsmen, Antalya districts, payment methods, and warranty up to 24 months.

#### Scenario: Visitor opens a homepage FAQ item

- **WHEN** a visitor expands a question in the homepage FAQ accordion
- **THEN** they read a factual, self-contained answer grounded strictly in verified company terms that can be extracted without surrounding page context

## ADDED Requirements

### Requirement: Expose service hub links and semantic address in the shared footer

The shared footer SHALL link directly to all five service category pages and wrap the verified street address in a semantic `<address>` element linking to the canonical Google Business Profile URL.

#### Scenario: Visitor or crawler inspects the footer

- **WHEN** a visitor or crawler renders any indexable page
- **THEN** the footer includes descriptive navigation links to `/services/interior`, `/services/exterior`, `/services/fabrication`, `/services/handyman`, and `/services/odor-removal` in the active locale
- **AND** the verified address (`Liman, 8. Sk. 2A, 07130 Konyaaltı/Antalya, Türkiye`) is wrapped in `<address>` and links to the canonical Google Maps business profile

### Requirement: Present a factual repair scope comparison table on the services page

The `/services` page SHALL present a scannable comparison table contrasting cosmetic renovation, major renovation, and single household handyman jobs using only verified scope, utility, materials, estimate, and warranty facts.

#### Scenario: Visitor or answer engine compares repair scopes

- **WHEN** a visitor opens `/services`
- **THEN** they can compare cosmetic renovation, major renovation, and single household jobs in a semantic `<table>` with clear column and row headers
- **AND** the table omits unsupported pricing, duration, or team-size claims
