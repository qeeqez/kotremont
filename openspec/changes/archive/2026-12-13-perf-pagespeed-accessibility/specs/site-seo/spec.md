# Spec Delta

## MODIFIED Requirements

### Requirement: Serve optimized content images with a fallback

Content photography and review screenshots SHALL offer an AVIF source and a WebP fallback. Both versions SHALL be available as static assets. Hero, service illustrations, service-directory thumbnails, and review-card thumbnails SHALL declare responsive `srcSet`/`sizes` matching real asset widths, while keeping `alt` text and `width`/`height` for stable layout. The hero image SHALL load eagerly with high fetch priority without a competing logo preload ahead of it.

#### Scenario: A browser loads a content image

- **WHEN** a visitor loads an image on a prerendered page or opens an enlarged review
- **THEN** an AVIF-capable browser selects the AVIF source and a browser using the fallback receives the equivalent WebP image
- **AND** the existing responsive sizes, accessible text and loading behavior remain available

#### Scenario: A browser loads the homepage hero or service directory thumbnails

- **WHEN** a visitor loads the homepage at mobile or desktop width
- **THEN** the hero `<picture>` offers AVIF and WebP candidates including an intermediate width so mobile viewports avoid downloading the full 1080w image
- **AND** the hero `<picture>` loads eagerly with high fetch priority without an auto-emitted `/logo.svg` preload ahead of it
- **AND** service-directory thumbnails declare `srcSet`/`sizes` matching the compact directory column (`84px`–`156px`)

#### Scenario: A browser loads a service illustration

- **WHEN** a visitor loads a service page
- **THEN** the `<picture>` block offers AVIF and WebP sources with `srcSet` width descriptors matching the real full and `-small` assets, plus `sizes`, `alt`, `width`, and `height`
- **AND** the hero image loads eagerly with high fetch priority

#### Scenario: A browser loads review cards and enlarged previews

- **WHEN** a visitor loads `/reviews` and opens a review dialog
- **THEN** the compact review card button loads a small review thumbnail while the enlarged `<dialog>` continues to load the full-size review screenshot
