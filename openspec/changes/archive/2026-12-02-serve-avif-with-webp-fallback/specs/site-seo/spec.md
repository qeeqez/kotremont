## ADDED Requirements

### Requirement: Serve optimized content images with a fallback

Content photography and review screenshots SHALL offer an AVIF source and a WebP fallback. Both versions SHALL be available as static assets.

#### Scenario: A browser loads a content image

- **WHEN** a visitor loads an image on a prerendered page or opens an enlarged review
- **THEN** an AVIF-capable browser selects the AVIF source and a browser using the fallback receives the equivalent WebP image
- **AND** the existing responsive sizes, accessible text and loading behavior remain available
