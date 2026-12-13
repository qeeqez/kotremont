# Spec Delta

## MODIFIED Requirements

### Requirement: Serve a crisp multi-size favicon

The site SHALL serve a multi-size full-color `/favicon.ico` (16x16, 32x32, and 48x48) alongside `/icon.png` and a vector `<link rel="icon" type="image/svg+xml" href="/logo.svg">`.

#### Scenario: Browser or crawler fetches favicon.ico

- **WHEN** a crawler requests `/favicon.ico`
- **THEN** it receives a valid multi-size full-color ICO containing 16x16, 32x32, and 48x48 images

#### Scenario: Modern browser loads the SVG favicon

- **WHEN** a browser parses `<head>` on any rendered page or the static fallback 404 page
- **THEN** it finds `<link rel="icon" type="image/svg+xml" href="/logo.svg">` alongside `/favicon.ico`
