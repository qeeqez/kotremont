## MODIFIED Requirements

### Requirement: Emit locale-aware canonical and hreflang metadata

Each indexable page SHALL render a canonical link to its own localized URL plus `hreflang` alternates for every configured locale and `x-default`, with matching `og:locale` and `og:url`. The URL path SHALL be the sole determinant of the served locale: the unprefixed canonical `/` SHALL always serve base-locale (`ru`) content with canonical `https://kotremont.com/`, and `/{locale}/...` SHALL serve that locale. Cookie and `Accept-Language` signals SHALL NOT change served content, canonicals, or trigger locale redirects.

#### Scenario: Crawler reads alternates

- **WHEN** a crawler reads any indexable page
- **THEN** it finds `rel="canonical"` pointing at its canonical URL in the same language, one `rel="alternate" hreflang="..."` link per locale, an `x-default` link to the unprefixed Russian URL, and an `og:locale` matching the page locale.

#### Scenario: Document language matches locale

- **WHEN** a page is server-rendered
- **THEN** `<html lang>` equals the resolved locale (e.g. `ru`).

#### Scenario: Crawler reads canonical root regardless of preferences

- **WHEN** a crawler requests `/` with any cookie or `Accept-Language` header
- **THEN** it receives base-locale (`ru`) content whose canonical is `https://kotremont.com/` and whose `hreflang` set lists every locale plus `x-default`.

#### Scenario: Crawler reads a localized URL

- **WHEN** a crawler requests `/tr/` (or any `/{locale}/` page)
- **THEN** it receives that locale's content with `<html lang>` equal to that locale and a canonical pointing at the localized URL, with no redirect to another locale.

### Requirement: Publish structured breadcrumb navigation on inner pages

Each indexable inner page with a visible breadcrumb trail SHALL expose a matching `BreadcrumbList` in JSON-LD rendered in the document head, with ordered positions, labels, and canonical absolute URLs for each breadcrumb item. Every breadcrumb `item` URL SHALL exactly equal the canonical URL produced for that path, and the JSON-LD SHALL be serialized so a `</script>` sequence in content can never terminate the script element.

#### Scenario: A crawler reads an inner page

- **WHEN** a crawler reads an indexable inner page that displays breadcrumbs
- **THEN** it finds a `BreadcrumbList` JSON-LD in the document head matching the visible breadcrumb hierarchy and ending with the current page, with `item` URLs equal to the page canonicals.
