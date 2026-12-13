## MODIFIED Requirements

### Requirement: Provide landing-page search and social metadata

Each indexable page SHALL render a distinct title, description (<=160 characters in all locales), canonical URL, complete Open Graph metadata (including all configured `og:locale:alternate` tags), and a per-page, per-locale `1200×630` Open Graph PNG generated at build time (under `/og/...` for the base locale and `/{locale}/og/...` for localized routes) with matching alt text and dimensions.

#### Scenario: Landing page is shared

- **WHEN** a supported search or social crawler reads the landing page
- **THEN** it finds the page's title, description, canonical absolute URL, all 23 `og:locale:alternate` meta tags, and the localized `1200×630` landing-page social image URL (`/og/index.png` or `/{locale}/og/index.png`)

#### Scenario: An interior page is shared

- **WHEN** a supported search or social crawler reads an indexable company page other than the homepage
- **THEN** it finds the page's title, description, canonical absolute URL, and that page's localized `1200×630` social image URL (e.g. `/og/services/interior.png` or `/{locale}/og/services/interior.png`)

#### Scenario: Search titles distinguish indexable pages

- **WHEN** a crawler compares the titles of the indexable company pages
- **THEN** each page has one distinct localized title identifying its primary purpose and Antalya, Türkiye location
- **AND** the matching Open Graph and Twitter titles describe the same page

#### Scenario: Social image metadata is complete and truthful

- **WHEN** a crawler reads the social card metadata of any indexable page
- **THEN** it finds `og:image:alt` and `twitter:image:alt` describing that page's preview image
- **AND** the declared `og:image:width`/`og:image:height` (`1200×630`) match the actual `1200×630` PNG image emitted at build time for that page and locale

#### Scenario: Meta descriptions stay within SERP snippet bounds

- **WHEN** all 24 locale catalogs are checked for SEO and service meta descriptions
- **THEN** no description exceeds 160 characters
