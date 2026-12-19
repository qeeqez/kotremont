## ADDED Requirements

### Requirement: Give each review screenshot a distinct localized alt

Each review screenshot SHALL carry a distinct localized `alt` derived from its already-localized review `subject`, falling back to the generic `review_image_alt` message only when a review has no subject. No new message catalog keys SHALL be added for this.

#### Scenario: A visitor reads the reviews gallery

- **WHEN** the gallery renders the six original review screenshots
- **THEN** each image `alt` differs from the others and reflects that review's localized subject
