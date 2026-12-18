# site-seo Specification

## Purpose

The site provides accurate crawl directives, page metadata, structured business information, and social previews so search engines and social platforms can understand and present its public content.

## Requirements

### Requirement: Publish permissive crawler directives and sitemap location

The site SHALL allow all crawlers and provide the absolute canonical sitemap URL in `/robots.txt`.

#### Scenario: Crawler reads robots.txt

- **WHEN** a crawler requests `/robots.txt`
- **THEN** it receives an allow-all rule and `Sitemap: https://kotremont.com/sitemap.xml`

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

### Requirement: Publish truthful business structured data

The site SHALL expose truthful JSON-LD without inventing opening hours or ratings. `WebSite` SHALL appear only on the root homepage with `alternateName`. `HomeAndConstructionBusiness` SHALL declare a PNG `ImageObject` `logo`, real service `image`, `availableLanguage: ["Russian"]`, language-only BCP-47 `inLanguage`, `hasOfferCatalog`, Google Business Profile `hasMap`/`sameAs`, Antalya Province `areaServed`, and verified `PostalAddress` (`streetAddress`, `postalCode`) + `geo`.

#### Scenario: Business data is rendered

- **WHEN** a crawler reads an indexable page
- **THEN** it finds valid `HomeAndConstructionBusiness` JSON-LD with the business name, verified `PostalAddress` (`Liman, 8. Sk. 2A`, `Konyaaltı`, `Antalya`, `07130`, `TR`), `geo`, Antalya Province service area in Türkiye, `availableLanguage: ["Russian"]`, single PNG `ImageObject` logo, `hasOfferCatalog`, `hasMap`, and social/Google Business Profile links in `sameAs`
- **AND** `WebSite` JSON-LD with `name` and `alternateName` is emitted only on the domain root homepage `https://kotremont.com/`
- **AND** `inLanguage` uses valid language-only BCP-47 tags (e.g. `ru`, `en`, `ar`, `tk`, `nb`)
- **AND** the site footer and contact/about pages expose visible links to the verified address and Google Maps business profile

### Requirement: Describe meaningful content images

Content images SHALL provide concise alternative text describing their subject in the site's primary language.

#### Scenario: Content image is rendered

- **WHEN** an image conveys project or service information
- **THEN** its `alt` text describes that information in Russian

### Requirement: Return a not-found response for missing pages

The static deployment SHALL return HTTP 404 and a navigable error page for unknown addresses. The static edge fallback page is a single file served as-is before any worker runs, so it SHALL localize itself client-side from the requested URL: a supported non-default locale prefix (e.g. `/zh/nonexistent`) selects that locale for the page title, heading, text, navigation label, text direction, and nav links, while any other address uses the base locale (Russian) with unprefixed links. The browser's language SHALL NOT influence the locale. The page SHALL stay `noindex` and absent from the sitemap.

#### Scenario: A visitor enters an incorrect address

- **WHEN** a visitor or crawler requests an address that does not correspond to a page, redirect, or asset
- **THEN** the response status is 404, the page links back to available content, and the error page is absent from the sitemap

#### Scenario: A visitor enters an incorrect address under a locale prefix

- **WHEN** a visitor requests `/zh/nonexistent`, whatever their browser language is
- **THEN** the 404 page is shown in Chinese and its nav links point to `/zh/services` and `/zh/contact`

#### Scenario: A visitor enters an incorrect unprefixed address

- **WHEN** a visitor requests `/nonexistent` with an English browser language
- **THEN** the 404 page is shown in Russian and its nav links point to `/services` and `/contact`

#### Scenario: A right-to-left locale

- **WHEN** a visitor requests `/ar/nonexistent`
- **THEN** the page sets `lang="ar"` and `dir="rtl"`

### Requirement: Publish local service coverage and task-specific content

The site SHALL identify Antalya and its key districts (including Konyaaltı neighborhoods Liman, Hurma, Sarısu, Gürsu, Altınkum, Uncalı; Lara, Şirinyalı, Güzeloba, Muratpaşa, Kepez, Döşemealtı, Kundu, Belek, and Kemer) in natural, high-intent local search copy and metadata across all 24 locales—incorporating everyday trade queries while keeping all meta descriptions `<=160` characters and all claims strictly factual.

#### Scenario: A visitor searches by area

- **WHEN** a visitor reads the homepage or prepares an inquiry on the contact page in any locale
- **THEN** they can find Liman, Hurma, Sarısu, Gürsu, Altınkum, Uncalı, Lara, Şirinyalı, Güzeloba, Konyaaltı, Muratpaşa, Kepez, Döşemealtı, Kundu, Belek, and Kemer (Antalya, Türkiye) plus clear, natural copy stating that on-site work covers Antalya and nearby areas of Antalya Province, Türkiye

#### Scenario: A visitor searches for a particular repair

- **WHEN** a visitor opens a service detail page
- **THEN** its search title and visible headings identify specific jobs appropriate to the category
- **AND** descriptive links connect the visitor to complementary service pages
- **AND** expanded factual buyer Q&As cover work scope, estimates, wholesale materials, payment, and warranty up to 24 months

#### Scenario: A visitor or search crawler inspects Antalya neighborhood and trade coverage

- **WHEN** a visitor or crawler reads the homepage, catalog, service detail pages, or structured `areaServed` data
- **THEN** Antalya neighborhoods (including Liman and Konyaaltı) and specific trade terms (handyman, plumbing, electrical, mold removal, tiling, painting, custom kitchens, balcony glazing, roof repair, and odor removal) appear naturally in visible copy and metadata
- **AND** every SEO and service meta description across all 24 locales stays at or below 160 characters

### Requirement: Serve optimized content images with a fallback

Content photography and review screenshots SHALL offer an AVIF source and a WebP fallback. Both versions SHALL be available as static assets. Hero, service illustrations, service-directory thumbnails, and review-card thumbnails SHALL declare responsive `srcSet`/`sizes` matching real asset widths, while keeping `alt` text and `width`/`height` for stable layout. The hero image SHALL load eagerly with high fetch priority without a competing logo preload ahead of it.

#### Scenario: A browser loads a content image

- **WHEN** a visitor loads an image on a prerendered page or opens an enlarged review
- **THEN** an AVIF-capable browser selects the AVIF source and a browser using the fallback receives the equivalent WebP image
- **AND** the existing responsive sizes, accessible text and loading behavior remain available

#### Scenario: A browser loads the homepage hero or service directory thumbnails

- **WHEN** a visitor loads the homepage at mobile or desktop width
- **THEN** the hero `<picture>` offers AVIF and WebP candidates including an intermediate width so mobile viewports avoid downloading the full 1080w image
- **AND** the hero `<picture>` loads eagerly with high fetch priority without an auto-emitted `/logo.svg` preload ahead of it
- **AND** service-directory thumbnails declare `srcSet`/`sizes` matching the compact directory column (`84px`–`156px`)

#### Scenario: A browser loads a service illustration

- **WHEN** a visitor loads a service page
- **THEN** the `<picture>` block offers AVIF and WebP sources with `srcSet` width descriptors matching the real full and `-small` assets, plus `sizes`, `alt`, `width`, and `height`
- **AND** the hero image loads eagerly with high fetch priority

#### Scenario: A browser loads review cards and enlarged previews

- **WHEN** a visitor loads `/reviews` and opens a review dialog
- **THEN** the compact review card button loads a small review thumbnail while the enlarged `<dialog>` continues to load the full-size review screenshot

### Requirement: Publish structured breadcrumb navigation on inner pages

Each indexable inner page with a visible breadcrumb trail SHALL expose a matching `BreadcrumbList` in JSON-LD, with ordered positions, labels, and canonical absolute URLs for each breadcrumb item.

#### Scenario: A crawler reads an inner page

- **WHEN** a crawler reads an indexable inner page that displays breadcrumbs
- **THEN** it finds a `BreadcrumbList` JSON-LD matching the visible breadcrumb hierarchy and ending with the current page

### Requirement: Emit locale-aware canonical and hreflang metadata

Each indexable page SHALL render a non-trailing-slash canonical link (or `/` for root) plus `hreflang` alternates for every configured locale and `x-default`, with valid `og:locale` (including `tk_TM` and `nb_NO`) and `og:url`.

#### Scenario: Crawler reads alternates

- **WHEN** a crawler reads any indexable page
- **THEN** it finds `rel="canonical"` pointing at its non-trailing-slash canonical URL in the same language, one `rel="alternate" hreflang="..."` link per locale, an `x-default` link to the unprefixed Russian URL, and a valid `og:locale` (`tk_TM` for Turkmen, `nb_NO` for Norwegian)

#### Scenario: Document language matches locale

- **WHEN** a page is server-rendered
- **THEN** `<html lang>` equals the resolved locale (e.g. `ru`)

### Requirement: Expose language alternatives without JavaScript

The footer language switcher SHALL render a static crawlable `<noscript>` fallback and interactive dialog linking to every supported locale using canonical non-trailing-slash paths so no language link triggers a redirect.

#### Scenario: A crawler without JavaScript reads the footer

- **WHEN** a crawler parses any server-rendered page with scripting disabled
- **THEN** it finds a `<noscript>` list linking to each supported locale with matching `hreflang` and `lang` attributes and canonical non-trailing-slash paths (e.g. `/en`, not `/en/`)

### Requirement: Redirect retired blog paths in a single hop without 404s

Retired `/blog` and `/{locale}/blog` paths SHALL redirect permanently with HTTP 308 directly to the canonical home URL for that locale (`/` for base locale `ru`, `/{locale}` without trailing slash for all other locales).

#### Scenario: A crawler requests retired blog URLs

- **WHEN** a client requests `/ru/blog` or `/ru/blog/`
- **THEN** the edge responds with HTTP 308 directly to `/`
- **AND** requests to `/{locale}/blog` for any non-base locale respond with HTTP 308 directly to `/{locale}` without a trailing-slash hop

### Requirement: Serve a crisp multi-size favicon

The site SHALL serve a multi-size full-color `/favicon.ico` (16x16, 32x32, and 48x48) alongside `/icon.png` and a vector `<link rel="icon" type="image/svg+xml" href="/logo.svg">`.

#### Scenario: Browser or crawler fetches favicon.ico

- **WHEN** a crawler requests `/favicon.ico`
- **THEN** it receives a valid multi-size full-color ICO containing 16x16, 32x32, and 48x48 images

#### Scenario: Modern browser loads the SVG favicon

- **WHEN** a browser parses `<head>` on any rendered page or the static fallback 404 page
- **THEN** it finds `<link rel="icon" type="image/svg+xml" href="/logo.svg">` alongside `/favicon.ico`

### Requirement: Publish homepage FAQ structured data

The root homepage (`https://kotremont.com/` and localized homepage routes) SHALL emit `FAQPage` JSON-LD matching the visible homepage buyer FAQ items in the active locale.

#### Scenario: Crawler reads the homepage

- **WHEN** a crawler inspects the server-rendered homepage HTML in any configured locale
- **THEN** it finds valid `FAQPage` JSON-LD containing the localized homepage questions and answers with matching `inLanguage`
