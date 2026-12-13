# Spec Delta: site-seo

## MODIFIED Requirements

### Requirement: Publish truthful business structured data

The site SHALL expose truthful JSON-LD without inventing a street address, opening hours, or ratings. `WebSite` SHALL appear only on the root homepage with `alternateName`. `HomeAndConstructionBusiness` SHALL declare a PNG `ImageObject` `logo`, real service `image`, `availableLanguage: ["Russian"]`, language-only BCP-47 `inLanguage`, `hasOfferCatalog`, Google Business Profile `hasMap`/`sameAs`, and Antalya Province `areaServed` + `geo`.

#### Scenario: Business data is rendered

- **WHEN** a crawler reads an indexable page
- **THEN** it finds valid `HomeAndConstructionBusiness` JSON-LD with the business name, Antalya Province service area in Türkiye, `availableLanguage: ["Russian"]`, single PNG `ImageObject` logo, `hasOfferCatalog`, `hasMap` pointing to the canonical Google Maps CID URL, and social/Google Business Profile links in `sameAs`
- **AND** `WebSite` JSON-LD with `name` and `alternateName` is emitted only on the domain root homepage `https://kotremont.com/`
- **AND** `inLanguage` uses valid language-only BCP-47 tags (e.g. `ru`, `en`, `ar`, `tk`, `nb`)
- **AND** the site footer and about page expose a visible link to the Google Maps business profile
