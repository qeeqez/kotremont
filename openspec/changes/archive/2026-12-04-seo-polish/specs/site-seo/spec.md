# Spec Delta

## Purpose

The site provides accurate crawl directives, page metadata, structured business information, and social previews so search engines and social platforms can understand and present its public content.

## MODIFIED Requirements

### Requirement: Provide landing-page search and social metadata

Each indexable company page SHALL render a descriptive page-specific title, description, canonical URL, Open Graph metadata, and a large social preview image in the server-rendered document head. Social image metadata SHALL include alt text for both Open Graph and Twitter cards, and the declared `og:image` dimensions SHALL match the actual asset files.

#### Scenario: Landing page is shared

- **WHEN** a supported search or social crawler reads the landing page
- **THEN** it finds the page's title, description, canonical absolute URL, and absolute social image URL

#### Scenario: An interior page is shared

- **WHEN** a supported search or social crawler reads an indexable company page other than the homepage
- **THEN** it finds the page's title, description, canonical absolute URL, and absolute social image URL

#### Scenario: Search titles distinguish indexable pages

- **WHEN** a crawler compares the titles of the indexable company pages
- **THEN** each page has one distinct Russian title identifying its primary purpose and relevant location
- **AND** the matching Open Graph and Twitter titles describe the same page

#### Scenario: Social image metadata is complete and truthful

- **WHEN** a crawler reads the social card metadata of any indexable page
- **THEN** it finds `og:image:alt` and `twitter:image:alt` describing the preview image
- **AND** the declared `og:image:width`/`og:image:height` (1200x630) match the actual per-locale `og-image-*.png` assets

### Requirement: Publish truthful business structured data

The site SHALL expose JSON-LD describing the business using only verified site details and without inventing a street address, opening hours, or review rating. The business logo SHALL include a raster (PNG) fallback alongside the SVG brand mark.

#### Scenario: Business data is rendered

- **WHEN** a crawler reads an indexable page
- **THEN** it finds valid JSON-LD with the business name, service area, contact methods, website, logo, and social profiles
- **AND** the service area identifies the city of Antalya as being in Turkey
- **AND** the logo resolves to both the SVG brand mark and a raster PNG fallback

### Requirement: Serve optimized content images with a fallback

Content photography and review screenshots SHALL offer an AVIF source and a WebP fallback. Both versions SHALL be available as static assets. Service illustrations SHALL declare responsive `srcSet`/`sizes` with width descriptors matching the measured asset files, while keeping `alt` text and `width`/`height` for stable layout. The hero image SHALL declare eager loading with high fetch priority.

#### Scenario: A browser loads a content image

- **WHEN** a visitor loads an image on a prerendered page or opens an enlarged review
- **THEN** an AVIF-capable browser selects the AVIF source and a browser using the fallback receives the equivalent WebP image
- **AND** the existing responsive sizes, accessible text and loading behavior remain available

#### Scenario: A browser loads a service illustration

- **WHEN** a visitor loads a service page
- **THEN** the `<picture>` block offers AVIF and WebP sources with `srcSet` width descriptors matching the real full and `-small` assets, plus `sizes`, `alt`, `width`, and `height`
- **AND** the hero image loads eagerly with high fetch priority

### Requirement: Return a not-found response for missing pages

The static deployment SHALL return HTTP 404 and a navigable error page for unknown addresses. The static edge fallback page is intentionally Russian-only: it is served as-is for requests that never reach the worker, so no locale negotiation is possible. It SHALL stay `noindex` and absent from the sitemap, and enhance its nav links client-side when the visitor's browser language matches a supported locale.

#### Scenario: A visitor enters an incorrect address

- **WHEN** a visitor or crawler requests an address that does not correspond to a page, redirect, or asset
- **THEN** the response status is 404, the page links back to available content, and the error page is absent from the sitemap

## ADDED Requirements

### Requirement: Expose language alternatives without JavaScript

The footer language switcher SHALL render a static crawlable fallback listing every supported locale with `hreflang` links, while keeping the existing dialog interaction for visitors with JavaScript.

#### Scenario: A crawler without JavaScript reads the footer

- **WHEN** a crawler parses any server-rendered page with scripting disabled
- **THEN** it finds a `<noscript>` list linking to each supported locale with matching `hreflang` and `lang` attributes
