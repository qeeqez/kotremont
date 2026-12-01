# Company Website

## MODIFIED Requirements

### Requirement: Publish reviews in multiple formats

The reviews page SHALL support genuine customer reviews as text, a screenshot, or text accompanied by a screenshot. Text SHALL be readable inline as page content. Screenshots SHALL use the existing in-page viewer.

#### Scenario: A visitor reads reviews in different formats

- **WHEN** the gallery includes text-only, image-only, and combined reviews
- **THEN** the text-only entry displays its text without an image control
- **AND** the image-only entry displays its screenshot and an enlarge control
- **AND** the combined entry displays both its text and an enlargable screenshot

#### Scenario: A visitor browses the six original reviews

- **WHEN** a visitor opens the reviews page at a desktop or phone width
- **THEN** each original review presents a verified excerpt as selectable text in its card, alongside a compact control for opening the corresponding original screenshot
- **AND** the card layout accommodates the viewport without horizontal scrolling
