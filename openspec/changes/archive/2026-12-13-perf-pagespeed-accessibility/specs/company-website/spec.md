# Spec Delta

## MODIFIED Requirements

### Requirement: Offer a footer language switcher

The footer SHALL list every configured locale as a real link to the same page in that locale, marking the current locale. The interactive language dialog trigger SHALL expose both the dialog purpose and the currently active language in its accessible name, and its search input container SHALL show a clear focus-within indicator.

#### Scenario: Visitor switches language

- **WHEN** a visitor uses the footer switcher
- **THEN** each locale is a link to the localized URL of the current page and the current locale is marked with `aria-current`

#### Scenario: Screen reader announces the language switcher button

- **WHEN** an assistive technology reads the footer language button
- **THEN** its accessible name includes both the language selection label and the currently active language name

## ADDED Requirements

### Requirement: Match header keyboard order to desktop visual order

At desktop viewport widths, the header DOM and keyboard tab order SHALL follow the left-to-right visual sequence of brand link, primary navigation, and contact actions. Landmarks and supplementary panels SHALL carry accessible names where appropriate.

#### Scenario: Keyboard user tabs through the desktop header

- **WHEN** a user tabs through the header at desktop width
- **THEN** focus moves from the brand link to the primary navigation links and then to the phone and messenger contact links

#### Scenario: Assistive technology navigates supplementary panels

- **WHEN** a screen reader inspects the about page proof panel
- **THEN** the `<aside>` element is labeled by its heading via `aria-labelledby`

### Requirement: Inline stylesheet and split client translations per locale

Prerendered HTML pages SHALL inline the compiled site stylesheet in `<head>` to avoid render-blocking stylesheet requests, and the client bundle SHALL load only the active locale's translation module rather than bundling all configured locales together.

#### Scenario: Prerendered page loads without render-blocking CSS

- **WHEN** a browser fetches a prerendered HTML page
- **THEN** the stylesheet is embedded inline in `<head>` with no external `<link rel="stylesheet">` request

#### Scenario: Client hydrates a localized page

- **WHEN** the client application hydrates for a page in a single locale
- **THEN** it fetches only that locale's message chunk and does not embed translations for the other 23 locales in the entry bundle

### Requirement: Cache immutable brand assets and publish client source maps

Static asset headers SHALL apply a 1-year `immutable` cache policy to `/logo.svg` and `/icon.png`, and production client JavaScript bundles SHALL publish hashed `.js.map` source maps.

#### Scenario: Browser or audit tool inspects asset headers and source maps

- **WHEN** static assets are built and served with `public/_headers`
- **THEN** `/logo.svg`, `/icon.png`, and `/assets/*` carry `Cache-Control: public, max-age=31536000, immutable`
- **AND** client JavaScript chunks under `/assets/` include matching `.js.map` source maps
