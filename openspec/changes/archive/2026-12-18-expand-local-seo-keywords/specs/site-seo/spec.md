# Spec Delta

## ADDED Requirements

### Requirement: Publish homepage FAQ structured data

The root homepage (`https://kotremont.com/` and localized homepage routes) SHALL emit `FAQPage` JSON-LD matching the visible homepage buyer FAQ items in the active locale.

#### Scenario: Crawler reads the homepage

- **WHEN** a crawler inspects the server-rendered homepage HTML in any configured locale
- **THEN** it finds valid `FAQPage` JSON-LD containing the localized homepage questions and answers with matching `inLanguage`

## MODIFIED Requirements

### Requirement: Publish local service coverage and task-specific content

The site SHALL identify Antalya and its key districts (including Konyaaltı neighborhoods Liman, Hurma, Sarısu, Gürsu, Altınkum, Uncalı; Lara, Şirinyalı, Güzeloba, Muratpaşa, Kepez, Döşemealtı, Kundu, Belek, and Kemer) in natural, high-intent local search copy and metadata across all 24 locales—incorporating everyday trade queries while keeping all meta descriptions `<=160` characters and all claims strictly factual.

#### Scenario: A visitor searches by area

- **WHEN** a visitor reads the homepage or prepares an inquiry on the contact page in any locale
- **THEN** they can find Liman, Hurma, Sarısu, Gürsu, Altınkum, Uncalı, Lara, Şirinyalı, Güzeloba, Konyaaltı, Muratpaşa, Kepez, Döşemealtı, Kundu, Belek, and Kemer (Antalya, Türkiye) plus clear, natural copy stating that on-site work covers Antalya and nearby areas of Antalya Province, Türkiye

#### Scenario: A visitor searches for a particular repair

- **WHEN** a visitor opens a service detail page
- **THEN** its search title and visible headings identify specific jobs appropriate to the category
- **AND** descriptive links connect the visitor to complementary service pages
- **AND** expanded factual buyer Q&As cover work scope, estimates, wholesale materials, payment, and warranty up to 24 months

#### Scenario: A visitor or search crawler inspects Antalya neighborhood and trade coverage

- **WHEN** a visitor or crawler reads the homepage, catalog, service detail pages, or structured `areaServed` data
- **THEN** Antalya neighborhoods (including Liman and Konyaaltı) and specific trade terms (handyman, plumbing, electrical, mold removal, tiling, painting, custom kitchens, balcony glazing, roof repair, and odor removal) appear naturally in visible copy and metadata
- **AND** every SEO and service meta description across all 24 locales stays at or below 160 characters
