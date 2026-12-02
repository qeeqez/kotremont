# Site SEO

## MODIFIED Requirements

### Requirement: Provide landing-page search and social metadata

Each indexable company page SHALL render a descriptive page-specific title, description, canonical URL, Open Graph metadata, and a large social preview image in the server-rendered document head.

#### Scenario: Landing page is shared

- **WHEN** a supported search or social crawler reads the landing page
- **THEN** it finds the page's title, description, canonical absolute URL, and absolute social image URL

#### Scenario: An interior page is shared

- **WHEN** a supported search or social crawler reads an indexable company page other than the homepage
- **THEN** it finds the page's title, description, canonical absolute URL, and absolute social image URL
