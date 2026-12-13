# Tasks

## 1. Add verified business address to config, schema, and visible UI

- [x] 1.1 Add verified address string and structured fields (`Liman, 8. Sk. 2A, 07130 Konyaaltı/Antalya, Türkiye`) to `src/config/content.ts`.
- [x] 1.2 Populate `streetAddress`, `postalCode`, `addressLocality`, `addressRegion`, `addressCountry`, and Liman/Konyaaltı `geo` on `HomeAndConstructionBusiness` in `src/lib/seo-structured.ts`.
- [x] 1.3 Display the verified address visibly in `src/components/layout/Footer.tsx` and `src/routes/contact.tsx` (linked to Google Maps).
- [x] 1.4 Run full locale, i18n, typecheck, lint, test, and production build checks, archive the OpenSpec change, and verify built JSON-LD and HTML.
