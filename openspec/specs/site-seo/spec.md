# site-seo Specification

## Purpose

The site provides accurate crawl directives, page metadata, structured business information, and social previews so search engines and social platforms can understand and present its public content.

## Requirements

### Requirement: Publish permissive crawler directives and sitemap location

The site SHALL explicitly allow all search, AI retrieval, and AI training crawlers and provide the absolute canonical sitemap URL in `/robots.txt`.

#### Scenario: Crawler reads robots.txt

- **WHEN** a crawler requests `/robots.txt`
- **THEN** it receives an allow-all fallback rule, explicit AI crawler rules (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `ChatGPT-User`, `Claude-User`, `GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`, `Googlebot`, `Bingbot`, `YandexBot`), and `Sitemap: https://kotremont.com/sitemap.xml`

### Requirement: Provide landing-page search and social metadata

Each indexable page SHALL render a distinct title (`<=60` characters across locales), description (`<=160` characters), canonical URL, `robots` directive allowing full snippets and large image previews, complete Open Graph metadata, and a per-page, per-locale `1200×630` Open Graph PNG with matching alt text and dimensions.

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

The site SHALL expose truthful JSON-LD without inventing hours, ratings, or `Article` schema on commercial pages. `WebSite` SHALL appear only on the root homepage. The `#business` node SHALL declare `@type: ["HomeAndConstructionBusiness", "Organization"]` with verified address, `geo`, `logo`, `image`, `contactPoint`, `hasOfferCatalog`, `hasMap`, `sameAs`, and normalized `areaServed`. Indexable pages SHALL emit a `WebPage` (or subtype) node referencing `#business` as `publisher` with content-aware real git `dateModified` from `virtual:sitemap-dates` when available (never bumped by JSON-LD/code-only edits or unrelated catalog keys).

#### Scenario: Business data is rendered

- **WHEN** a crawler reads an indexable page
- **THEN** it finds valid JSON-LD for `#business` with `@type: ["HomeAndConstructionBusiness", "Organization"]`, `url: "https://kotremont.com/"`, the business name, verified `PostalAddress` (`Liman, 8. Sk. 2A`, `Konyaaltı`, `Antalya`, `07130`, `TR`), `geo`, normalized Antalya Province districts and neighborhoods in `areaServed` (consistent `containedInPlace` naming), `contactPoint.areaServed`, `availableLanguage: ["Russian", "English", "Turkish"]`, single PNG `ImageObject` logo, `hasOfferCatalog`, `hasMap`, and social/Google Business Profile links in `sameAs`
- **AND** `WebSite` JSON-LD with `name` and `alternateName` is emitted only on the domain root homepage `https://kotremont.com/`
- **AND** `inLanguage` uses valid language-only BCP-47 tags (e.g. `ru`, `en`, `ar`, `tk`, `nb`)
- **AND** visible footer, about, and contact links to the Google Business Profile use the canonical Google Maps URL without a short-link redirect hop

#### Scenario: Service and inner page structured data are rendered

- **WHEN** a crawler reads `/`, `/services`, `/services/{slug}`, `/about`, `/reviews`, or `/contact`
- **THEN** `/` emits `WebPage` JSON-LD with `inLanguage`, `about`, `publisher` referencing `#business`, and real content-aware git `dateModified` when available
- **AND** `/services/{slug}` emits `WebPage` (with `inLanguage`, `mainEntity` referencing `#service`, `publisher` referencing `#business`, and `dateModified` when available) plus `Service` JSON-LD with `name`, `serviceType`, `description`, `image`, `url`, `provider`, and normalized `areaServed` (omitting invalid `inLanguage` on `Service`)
- **AND** `/services` emits `CollectionPage` JSON-LD with `publisher`, `dateModified` when available, and an `ItemList` of the five service categories
- **AND** `/about`, `/contact`, and `/reviews` emit `AboutPage`, `ContactPage`, and `CollectionPage` JSON-LD respectively with `inLanguage`, `mainEntity` and `publisher` referencing `#business`, and `dateModified` when available

### Requirement: Describe meaningful content images

Content images SHALL provide concise alternative text describing their subject in the active locale. Review screenshot images SHALL identify themselves as client review screenshots rather than bare topic labels.

#### Scenario: Content image is rendered

- **WHEN** an image conveys project or service information
- **THEN** its `alt` text describes that information in the active locale

#### Scenario: Review screenshot image is rendered

- **WHEN** a review screenshot thumbnail or enlarged dialog image is rendered
- **THEN** its `alt` text states that it is a client review screenshot and names the review subject when present

### Requirement: Return a not-found response for missing pages

The static deployment SHALL return HTTP 404 and a `noindex`, navigable error page excluded from the sitemap. The single edge fallback file SHALL localize itself client-side strictly from the URL prefix (never the browser language), defaulting to Russian with unprefixed links.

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
- **AND** expanded factual buyer Q&As cover work scope, estimates, wholesale materials, payment, warranty up to 24 months, and practical Antalya decision topics (mold versus underlying moisture and ventilation, rough-in before finishing sequence, `site yönetimi` coordination, custom fabrication site readiness, and odor-removal preparation versus masking) without fabricating prices, timelines, licenses, ratings, or legal advice

#### Scenario: A visitor or search crawler inspects Antalya neighborhood and trade coverage

- **WHEN** a visitor or crawler reads the homepage, catalog, service detail pages, or structured `areaServed` data
- **THEN** Antalya neighborhoods (including Liman and Konyaaltı) and specific trade terms (handyman, plumbing, electrical, mold removal, tiling, painting, custom kitchens, balcony glazing, roof repair, and odor removal) appear naturally in visible copy and metadata
- **AND** every SEO and service meta description across all 24 locales stays at or below 160 characters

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

### Requirement: Publish structured breadcrumb navigation on inner pages

Each indexable inner page with a visible breadcrumb trail SHALL expose a matching `BreadcrumbList` in JSON-LD, with ordered positions, labels, and canonical absolute URLs for each breadcrumb item.

#### Scenario: A crawler reads an inner page

- **WHEN** a crawler reads an indexable inner page that displays breadcrumbs
- **THEN** it finds a `BreadcrumbList` JSON-LD matching the visible breadcrumb hierarchy and ending with the current page

### Requirement: Emit locale-aware canonical and hreflang metadata

Each indexable page SHALL render a non-trailing-slash canonical link (or `/` for root) plus lowercase `hreflang` alternates for every configured locale and `x-default`, with valid `og:locale` (including `tk_TM` and `nb_NO`), `og:url`, and `og:image:type: image/png`. The URL path SHALL solely determine the locale, ignoring cookie and `Accept-Language` signals.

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

### Requirement: Mark SPA-rendered not-found views as non-indexable

SPA-rendered not-found views (unknown addresses and loader-triggered `notFound()`) SHALL render a localized title, a localized description, and a `noindex,nofollow` robots directive in the document head. Indexable pages SHALL NOT carry a `noindex` robots directive.

#### Scenario: SPA navigation reaches an unknown address

- **WHEN** the router renders the not-found view for an address that matches no page route
- **THEN** the document head contains a non-empty localized `<title>`, a localized description meta, and `<meta name="robots" content="noindex,nofollow">`

#### Scenario: A visitor opens an unknown service slug

- **WHEN** a visitor opens `/services/<unknown-slug>`
- **THEN** the loader throws `notFound()`, the not-found view renders, and the document head contains the same 404 title, description, and `noindex,nofollow` robots directive

#### Scenario: Indexable pages stay indexable

- **WHEN** a crawler reads the prerendered HTML of any indexable page
- **THEN** the document contains exactly one non-empty `<title>`, the page-specific description, and no `noindex` robots directive

### Requirement: Guarantee a default document title and description

The root route head SHALL provide a default title and description so that any route without its own head never emits an empty `<title>`.

#### Scenario: A route without head is rendered

- **WHEN** a route with no `head` export (e.g. the `/blog` redirect) is rendered
- **THEN** the document head still contains a non-empty `<title>` and a description meta from the root fallback

### Requirement: Canonicalize the site host to apex HTTPS

Every response served for the site's production hosts SHALL canonicalize to `https://kotremont.com`, preserving path and query: `www.kotremont.com` requests redirect to the apex host, and `http:` requests upgrade to `https:`. Non-production hosts SHALL be unaffected.

#### Scenario: Crawler requests the www host

- **WHEN** a crawler requests any `https://www.kotremont.com/...` URL
- **THEN** it receives a permanent 301 redirect to the same path and query on `https://kotremont.com/...` via the Cloudflare Redirect Rule (with identical fallback logic in Worker code)

#### Scenario: Crawler requests the apex host over HTTP

- **WHEN** a crawler requests an `http://kotremont.com/...` or `http://www.kotremont.com/...` URL
- **THEN** it receives a permanent redirect to the `https:` equivalent

### Requirement: Set safe security and permissions policy headers on static and SSR responses

The deployment SHALL include safe global security headers and a `Permissions-Policy` header disabling unused sensitive browser capabilities without breaking inline scripts or messenger navigation.

#### Scenario: Client fetches any site response

- **WHEN** a browser or security auditor fetches a page or asset served via `public/_headers` or `src/server.ts`
- **THEN** the response includes `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()` with no static CSP

### Requirement: Support IndexNow URL change submission

The site SHALL publish a valid IndexNow verification key text file at the domain root and provide a standalone post-deploy script to submit changed or selected canonical URLs to `api.indexnow.org` without making outbound network requests during builds. Default changed-URL selection SHALL read the built locale sitemaps (comparing against live sitemaps outside `--dry-run` when reachable, and falling back to URLs matching the latest built `<lastmod>` date) without depending on a committed `src/lib/sitemap-dates.ts` file.

#### Scenario: Verification key is published

- **WHEN** a crawler or IndexNow endpoint fetches `https://kotremont.com/<key>.txt`
- **THEN** it receives HTTP 200 with a UTF-8 body equal to `<key>` (32 lowercase hexadecimal characters)

#### Scenario: Dry-run builds a valid IndexNow payload

- **WHEN** a maintainer runs `vpr submit:indexnow -- --dry-run` after a production build
- **THEN** the script validates the key file in `public/`, reads canonical URLs and `<lastmod>` dates from the built locale sitemaps, selects URLs matching the latest built `<lastmod>` date offline, and prints the JSON submission payload (`host`, `key`, `keyLocation`, `urlList`) without sending any HTTP request
