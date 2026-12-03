## ADDED Requirements

### Requirement: Canonicalize the site host to apex HTTPS

Every response served for the site's production hosts SHALL canonicalize to `https://kotremont.com`, preserving path and query: `www.kotremont.com` requests redirect to the apex host, and `http:` requests to production hosts upgrade to `https:`. Non-production hosts (previews, localhost) SHALL be unaffected.

#### Scenario: Crawler requests the www host

- **WHEN** a crawler requests any `https://www.kotremont.com/...` URL
- **THEN** it receives a permanent redirect to the same path and query on `https://kotremont.com/...` via the edge Redirect Rule (with identical fallback logic in Worker code)

#### Scenario: Crawler requests the apex host over HTTP

- **WHEN** a crawler requests an `http://kotremont.com/...` or `http://www.kotremont.com/...` URL
- **THEN** it receives a permanent redirect to the `https:` equivalent

### Requirement: Serve cache and security headers for static assets

Prerendered static assets SHALL carry cache and security headers: fingerprinted or content-stable media (`/og-image-*`, `/icon-*`, `/reviews/*`, `/services-media/*`, hashed build assets) use a long immutable cache; crawl-critical text (`/sitemap*.xml`, `/manifest.json`, `/llms.txt`) uses a short cache with an explicit correct content type; all static responses include safe security headers that do not alter rendering.

#### Scenario: Browser re-requests a social image

- **WHEN** a browser that already fetched `/og-image-tr.png` loads another page using it
- **THEN** the cached copy is reused without revalidation for up to one year

#### Scenario: Crawler fetches the sitemap

- **WHEN** a crawler requests `/sitemap.xml` or a per-locale `/sitemap-tr.xml`
- **THEN** it receives an XML content type with a short (hour-scale) cache lifetime

#### Scenario: Browser loads a prerendered page

- **WHEN** a browser loads any prerendered static response
- **THEN** it receives `X-Content-Type-Options: nosniff`, a same-origin framing policy, and a referrer policy, with no content-security-policy that could block the page's own scripts

### Requirement: Redirect the retired blog path to the request locale's home

Requests to the retired `/blog` path (including locale-prefixed variants such as `/tr/blog`) SHALL receive a permanent method-preserving redirect to the same locale's home page (`/tr/blog → /tr/`), declared as explicit per-locale edge rules in `public/_redirects` and mirrored in the application route for client-side navigation. `/blog` SHALL NOT appear in the sitemap or serve indexable content.

#### Scenario: Crawler follows a localized blog link

- **WHEN** a crawler requests `/tr/blog` (or `/tr/blog/`)
- **THEN** it receives a 308 redirect to `/tr/`, preserving any query string

#### Scenario: Crawler follows the unprefixed blog link

- **WHEN** a crawler requests `/blog`
- **THEN** it receives a 308 redirect to `/`, consistent with the application route's redirect target
