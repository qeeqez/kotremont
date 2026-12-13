# Proposal

## Why

Google’s Rich Results Test flags `streetAddress` and `postalCode` as missing fields on `HomeAndConstructionBusiness` (`LocalBusiness`) structured data. The business now has a verified Konyaaltı, Antalya address (`Liman, 8. Sk. 2A, 07130 Konyaaltı/Antalya, Türkiye`), so adding it to both JSON-LD and visible site copy resolves the Rich Results Test warnings while keeping structured data strictly truthful to visible page content.

## What Changes

- Add verified `address` (`Liman, 8. Sk. 2A, 07130 Konyaaltı/Antalya, Türkiye`) and structured address components to `contact` in `src/config/content.ts`.
- Add `streetAddress: "Liman, 8. Sk. 2A"`, `addressLocality: "Konyaaltı"`, `addressRegion: "Antalya"`, `postalCode: "07130"`, `addressCountry: "TR"`, and Liman/Konyaaltı `geo` coordinates (`36.8525, 30.611`) to `HomeAndConstructionBusiness` in `src/lib/seo-structured.ts`.
- Display the verified address visibly in `src/components/layout/Footer.tsx` and on `src/routes/contact.tsx` (linked to Google Maps) so structured data matches visible page text.

## Capabilities

### New Capabilities

_(None.)_

### Modified Capabilities

- `site-seo`: Include verified `streetAddress`, `postalCode`, `addressLocality`, `addressRegion`, `addressCountry`, and matching `geo` on `HomeAndConstructionBusiness` JSON-LD, mirrored in visible footer and contact page text.

## Impact

- Affected files: `src/config/content.ts`, `src/lib/seo-structured.ts`, `src/components/layout/Footer.tsx`, `src/routes/contact.tsx`.
- Out of scope: Opening hours or review ratings (not added without explicit owner confirmation).
