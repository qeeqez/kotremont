# Spec Delta

## Purpose

The site provides accurate crawl directives, page metadata, structured business information, and social previews so search engines and social platforms can understand and present its public content.

## ADDED Requirements

### Requirement: Publish permissive crawler directives and sitemap location

The site SHALL allow all crawlers and provide the absolute canonical sitemap URL in `/robots.txt`.

#### Scenario: Crawler reads robots.txt

- **WHEN** a crawler requests `/robots.txt`
- **THEN** it receives an allow-all rule and `Sitemap: https://kotremont.com/sitemap.xml`

### Requirement: Provide route-specific search and social metadata

Every indexable page SHALL render a unique title, description, canonical URL, Open Graph metadata, and a large social preview image in the server-rendered document head.

#### Scenario: Public page is shared

- **WHEN** a supported search or social crawler reads an indexable page
- **THEN** it finds that page's title, description, canonical absolute URL, and absolute social image URL

### Requirement: Exclude unfinished content from indexing

The unfinished blog route SHALL provide a `noindex` directive and SHALL be excluded from the sitemap until it contains publishable articles.

#### Scenario: Placeholder blog is crawled

- **WHEN** a crawler requests `/blog`
- **THEN** it receives a `noindex` directive and `/blog` is absent from the sitemap

### Requirement: Publish truthful business structured data

The site SHALL expose JSON-LD describing the business using only verified site details and without inventing a street address, opening hours, or review rating.

#### Scenario: Business data is rendered

- **WHEN** a crawler reads an indexable page
- **THEN** it finds valid JSON-LD with the business name, service area, contact methods, website, logo, and social profiles

### Requirement: Describe meaningful content images

Content images SHALL provide concise alternative text describing their subject in the site's primary language.

#### Scenario: Content image is rendered

- **WHEN** an image conveys project or service information
- **THEN** its `alt` text describes that information in Russian
