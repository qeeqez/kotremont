# Spec Delta

## MODIFIED Requirements

### Requirement: Publish permissive crawler directives and sitemap location

The site SHALL explicitly allow all search, AI retrieval, and AI training crawlers and provide the absolute canonical sitemap URL in `/robots.txt`.

#### Scenario: Crawler reads robots.txt

- **WHEN** a crawler requests `/robots.txt`
- **THEN** it receives an allow-all fallback rule, explicit AI crawler rules (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `ChatGPT-User`, `Claude-User`, `GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`, `Googlebot`, `Bingbot`, `YandexBot`), and `Sitemap: https://kotremont.com/sitemap.xml`

### Requirement: Provide landing-page search and social metadata

Each indexable page SHALL render a distinct title (targeting `<=60` characters across locales), description (`<=160` characters), canonical URL, `robots` directive allowing full snippets and large image previews, complete Open Graph metadata, and a per-page, per-locale `1200×630` Open Graph PNG with matching alt text and dimensions.

#### Scenario: Landing page is shared

- **WHEN** a supported search or social crawler reads the landing page
- **THEN** it finds the page's title, description, canonical absolute URL, `robots` meta including `index,follow,max-image-preview:large,max-snippet:-1`, all 23 `og:locale:alternate` meta tags, and the localized `1200×630` landing-page social image URL (`/og/index.png` or `/{locale}/og/index.png`)

#### Scenario: An interior page is shared

- **WHEN** a supported search or social crawler reads an indexable company page other than the homepage
- **THEN** it finds the page's title, description, canonical absolute URL, and that page's localized `1200×630` social image URL (e.g. `/og/services/interior.png` or `/{locale}/og/services/interior.png`)

#### Scenario: Search titles distinguish indexable pages

- **WHEN** a crawler compares the titles of the indexable company pages
- **THEN** each page has one distinct localized title identifying its primary purpose and Antalya, Türkiye location within `<=60` characters
- **AND** the matching Open Graph and Twitter titles describe the same page

#### Scenario: Social image metadata is complete and truthful

- **WHEN** a crawler reads the social card metadata of any indexable page
- **THEN** it finds `og:image:alt` and `twitter:image:alt` describing that page's preview image
- **AND** the declared `og:image:width`/`og:image:height` (`1200×630`) match the actual `1200×630` PNG image emitted at build time for that page and locale

#### Scenario: Meta descriptions stay within SERP snippet bounds

- **WHEN** all 24 locale catalogs are checked for SEO and service meta descriptions
- **THEN** no description exceeds 160 characters

### Requirement: Publish truthful business structured data

The site SHALL expose truthful JSON-LD without inventing opening hours or ratings. `WebSite` SHALL appear only on the root homepage. `HomeAndConstructionBusiness` SHALL include PNG `ImageObject` `logo`, real service `image`, `availableLanguage: ["Russian", "English", "Turkish"]`, language-only BCP-47 `inLanguage`, `hasOfferCatalog`, Google Business Profile `hasMap`/`sameAs`, normalized Antalya Province `areaServed`, and verified `PostalAddress` + `geo`.

#### Scenario: Business data is rendered

- **WHEN** a crawler reads an indexable page
- **THEN** it finds valid `HomeAndConstructionBusiness` JSON-LD with the business name, verified `PostalAddress` (`Liman, 8. Sk. 2A`, `Konyaaltı`, `Antalya`, `07130`, `TR`), `geo`, normalized Antalya Province districts and neighborhoods in `areaServed` (consistent `containedInPlace` naming), `availableLanguage: ["Russian", "English", "Turkish"]`, single PNG `ImageObject` logo, `hasOfferCatalog`, `hasMap`, and social/Google Business Profile links in `sameAs`
- **AND** `WebSite` JSON-LD with `name` and `alternateName` is emitted only on the domain root homepage `https://kotremont.com/`
- **AND** `inLanguage` uses valid language-only BCP-47 tags (e.g. `ru`, `en`, `ar`, `tk`, `nb`)
- **AND** visible footer, about, and contact links to the Google Business Profile use the canonical Google Maps URL without a short-link redirect hop

#### Scenario: Service and inner page structured data are rendered

- **WHEN** a crawler reads `/services`, `/services/{slug}`, `/about`, `/reviews`, or `/contact`
- **THEN** `/services/{slug}` emits `Service` JSON-LD with `name`, `serviceType`, `description`, `image`, `url`, `inLanguage`, `provider`, and normalized `areaServed`
- **AND** `/services` emits `CollectionPage` JSON-LD with an `ItemList` of the five service categories
- **AND** `/about`, `/contact`, and `/reviews` emit `AboutPage`, `ContactPage`, and `CollectionPage` JSON-LD respectively with `inLanguage` and `mainEntity` referencing the canonical business entity

### Requirement: Describe meaningful content images

Content images SHALL provide concise alternative text describing their subject in the active locale. Review screenshot images SHALL identify themselves as client review screenshots rather than bare topic labels.

#### Scenario: Content image is rendered

- **WHEN** an image conveys project or service information
- **THEN** its `alt` text describes that information in the active locale

#### Scenario: Review screenshot image is rendered

- **WHEN** a review screenshot thumbnail or enlarged dialog image is rendered
- **THEN** its `alt` text states that it is a client review screenshot and names the review subject when present

### Requirement: Serve optimized content images with a fallback

Content photography and review screenshots SHALL offer AVIF and WebP static assets with responsive `srcSet`/`sizes` matching real widths and rendered layout slots, keeping `alt` and `width`/`height`. Above-the-fold hero images on the homepage and service detail pages SHALL load eagerly with `fetchPriority="high"` without a competing logo preload ahead of them.

#### Scenario: A browser loads a content image

- **WHEN** a visitor loads an image on a prerendered page or opens an enlarged review
- **THEN** an AVIF-capable browser selects the AVIF source and a browser using the fallback receives the equivalent WebP image
- **AND** the existing responsive sizes, accessible text and loading behavior remain available

#### Scenario: A browser loads the homepage hero or service directory thumbnails

- **WHEN** a visitor loads the homepage at mobile or desktop width
- **THEN** the hero `<picture>` offers AVIF and WebP candidates including an intermediate width so mobile viewports avoid downloading the full 1080w image
- **AND** the hero `<picture>` loads eagerly with high fetch priority without an auto-emitted `/logo.svg` preload ahead of it
- **AND** service-directory thumbnails declare `srcSet`/`sizes` matching the responsive 6-column desktop grid and compact mobile column

#### Scenario: A browser loads a service illustration

- **WHEN** a visitor loads a service page
- **THEN** the `<picture>` block offers AVIF and WebP sources with `srcSet` width descriptors matching the real full and `-small` assets, plus `sizes`, `alt`, `width`, and `height`
- **AND** the hero image loads eagerly with `fetchPriority="high"` and a matching AVIF `<link rel="preload" as="image">`

#### Scenario: A browser loads review cards and enlarged previews

- **WHEN** a visitor loads `/reviews` and opens a review dialog
- **THEN** the compact review card button loads a small review thumbnail while the enlarged `<dialog>` continues to load the full-size review screenshot

## ADDED Requirements

### Requirement: Set safe permissions policy header on static and SSR responses

The deployment SHALL include a `Permissions-Policy` header disabling unused sensitive browser capabilities without breaking inline scripts or messenger navigation.

#### Scenario: Client fetches any site response

- **WHEN** a browser or security auditor fetches a page or asset served via `public/_headers` or `src/server.ts`
- **THEN** the response includes `Permissions-Policy: camera=(), microphone=(), geolocation=()` alongside existing security headers
