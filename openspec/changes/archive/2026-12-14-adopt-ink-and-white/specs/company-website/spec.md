## ADDED Requirements

### Requirement: Ink and White brand palette

The website SHALL use white pages, light neutral gray repair choices, navy text and sunflower yellow primary actions. The cat logo SHALL retain its shape and use the same yellow as the primary actions.

#### Scenario: View a localized homepage

- **WHEN** a visitor opens the homepage
- **THEN** the background is white, repair choices use `#F4F5F6`, and headings use `#0F2236`
- **AND** the cat and primary WhatsApp button share `#FFD438` with navy details

#### Scenario: Encounter the brand outside a regular page

- **WHEN** a visitor opens the static error page, saves the site or shares a page
- **THEN** the fallback, installed icons and social previews use the matching cat on neutral surfaces
- **AND** the browser and installed app theme colors are white
