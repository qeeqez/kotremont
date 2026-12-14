## ADDED Requirements

### Requirement: Compact localized navigation

The header SHALL offer language selection on the current page and compact navigation on narrow screens while keeping the phone and messenger links visible.

#### Scenario: Browse on a phone

- **WHEN** the visitor opens the compact menu
- **THEN** all five main destinations are available and the visitor can dismiss the menu with Escape or choose a destination

#### Scenario: Change language from an inner page

- **WHEN** the visitor chooses another language from the header
- **THEN** the equivalent page loads in that language and the footer still offers language selection

### Requirement: Choose a job and prepare a message

The homepage SHALL lead with renovation in Antalya, present the three repair choices before the illustration on phones, and show verified terms and featured reviews before the estimate guide.

#### Scenario: Choose a repair

- **WHEN** the visitor explores any of the three repair choices
- **THEN** they can access relevant service information and open an editable WhatsApp draft identifying the chosen repair without sending it

#### Scenario: Request a general estimate

- **WHEN** the visitor follows the primary homepage WhatsApp action
- **THEN** an editable draft prompts for location and scope

### Requirement: Navigate long service pages

Service pages SHALL offer direct links to their illustrated work groups. On phones, visitors scrolling beyond the main inquiry action on homepage and service detail pages SHALL retain a shortcut to the appropriate WhatsApp draft.

#### Scenario: Inspect a particular job

- **WHEN** a visitor follows a work group shortcut
- **THEN** the matching section is visible and the service inquiry preserves its category
