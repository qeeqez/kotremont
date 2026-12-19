## ADDED Requirements

### Requirement: Disclose gallery entries progressively on scroll

Once the review collection outgrows a single page, the reviews gallery SHALL initially show the first page of entries and auto-reveal further entries as the visitor scrolls, without buttons or additional copy. The full list SHALL remain server-rendered (every entry present in SSR HTML with its stable anchor), and collapsing SHALL apply only as a client-side enhancement so visitors without JavaScript see all entries.

#### Scenario: A visitor scrolls a large gallery

- **WHEN** the gallery holds more entries than the initial page and the visitor scrolls toward the end of the visible entries
- **THEN** further entries appear automatically without any action or new controls

#### Scenario: A crawler or no-JS visitor reads the gallery

- **WHEN** the reviews page is read without JavaScript
- **THEN** every review entry, anchor, and thumbnail is present and visible, identical to the unenhanced gallery

#### Scenario: A visitor follows a deep link to a collapsed review

- **WHEN** a visitor opens `/reviews#review-XX` where the entry sits beyond the initially visible page
- **THEN** the gallery expands to include that entry and the page scrolls to it
