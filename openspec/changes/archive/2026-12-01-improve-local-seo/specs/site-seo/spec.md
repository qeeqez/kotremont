# Site SEO

## MODIFIED Requirements

### Requirement: Publish truthful business structured data

The site SHALL expose JSON-LD describing the business using only verified site details and without inventing a street address, opening hours, or review rating.

#### Scenario: Business data is rendered

- **WHEN** a crawler reads an indexable page
- **THEN** it finds valid JSON-LD with the business name, service area, contact methods, website, logo, and social profiles
- **AND** the service area identifies the city of Antalya as being in Turkey

## ADDED Requirements

### Requirement: Return a not-found response for missing pages

The static deployment SHALL return HTTP 404 and a navigable error page for unknown addresses.

#### Scenario: A visitor enters an incorrect address

- **WHEN** a visitor or crawler requests an address that does not correspond to a page, redirect, or asset
- **THEN** the response status is 404, the page links back to available content, and the error page is absent from the sitemap
