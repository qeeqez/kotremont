## MODIFIED Requirements

### Requirement: Provide landing-page search and social metadata

Each indexable company page SHALL render a descriptive page-specific title, description, canonical URL, Open Graph metadata, and a large social preview image in the server-rendered document head.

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
