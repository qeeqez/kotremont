## MODIFIED Requirements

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

### Requirement: Support IndexNow URL change submission

The site SHALL publish a valid IndexNow verification key text file at the domain root and provide a standalone post-deploy script to submit changed or selected canonical URLs to `api.indexnow.org` without making outbound network requests during builds. Default changed-URL selection SHALL read the built locale sitemaps (comparing against live sitemaps outside `--dry-run` when reachable, and falling back to URLs matching the latest built `<lastmod>` date) without depending on a committed `src/lib/sitemap-dates.ts` file.

#### Scenario: Verification key is published

- **WHEN** a crawler or IndexNow endpoint fetches `https://kotremont.com/<key>.txt`
- **THEN** it receives HTTP 200 with a UTF-8 body equal to `<key>` (32 lowercase hexadecimal characters)

#### Scenario: Dry-run builds a valid IndexNow payload

- **WHEN** a maintainer runs `vpr submit:indexnow -- --dry-run` after a production build
- **THEN** the script validates the key file in `public/`, reads canonical URLs and `<lastmod>` dates from the built locale sitemaps, selects URLs matching the latest built `<lastmod>` date offline, and prints the JSON submission payload (`host`, `key`, `keyLocation`, `urlList`) without sending any HTTP request
