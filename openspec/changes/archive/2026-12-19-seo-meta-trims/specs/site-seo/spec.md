## MODIFIED Requirements

### Requirement: Provide landing-page search and social metadata

Each indexable company page SHALL render a descriptive page-specific title, description, canonical URL, Open Graph metadata, and a large social preview image in the server-rendered document head. Titles SHALL fit display limits (at most 60 characters) and descriptions SHALL fit display limits (at most 160 characters) in every locale so results are not truncated. Social image metadata SHALL include alt text for both Open Graph and Twitter cards, and the declared `og:image` dimensions SHALL match the actual asset files.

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

#### Scenario: Search titles fit display limits

- **WHEN** a crawler reads the title or description of any indexable company page in any locale
- **THEN** the title is at most 60 characters and the description is at most 160 characters

#### Scenario: Social image metadata is complete and truthful

- **WHEN** a crawler reads the social card metadata of any indexable page
- **THEN** it finds `og:image:alt` and `twitter:image:alt` describing the preview image
- **AND** the declared `og:image:width`/`og:image:height` (1200x630) match the actual per-locale `og-image-*.png` assets
