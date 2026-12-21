# Proposal

## Why

The homepage and five service category pages already cover core verified facts (districts, languages, payment options, wholesale materials, and warranty up to 24 months), but buyers researching Antalya renovation still encounter practical, long-tail decision questions that remain unanswered: mold versus underlying moisture in humid coastal apartments, rough-in before finishing sequence, coordinating with residential complex management (`site yönetimi`), estimate inclusions/exclusions and material coordination, custom fabrication site readiness, and odor-removal preparation versus masking. Adding concise, factual Q&A items grounded strictly in owner-verifiable operational guidance helps both buyers and answer engines without fabricating prices, timelines, licenses, ratings, or project statistics.

## What Changes

- Add 2 new concise, standalone buyer FAQ items to the homepage (`home_faq_q6`/`a6`, `home_faq_q7`/`a7`) wired through `getHomeFaqItems()` in `src/config/content.ts`.
  - Confirming building/site management (`site yönetimi`) rules in Antalya residential complexes (noisy work hours, elevator/debris rules, exterior facade work, and `cam balkon` approvals).
  - Clarifying estimate inclusions versus exclusions, wholesale material sourcing versus client-supplied items, purchase coordination, payment options, and up-to-24-month warranty terms before work begins.
- Add 2 new concise, standalone Q&A items to each of the 5 service category pages (`service_<cat>_q5`/`a5`, `service_<cat>_q6`/`a6`) wired through `getServices()` in `src/config/services.ts`:
  - **Interior (`/services/interior`)**: rough-in before finishing sequence (electrics/plumbing/ventilation planned before plastering, tiling, painting, or kitchen installation); bathroom and coastal-room moisture/grout/silicone/ventilation checks before sealing or repainting.
  - **Exterior (`/services/exterior`)**: confirming `site yönetimi` rules before facade, roof, or terrace work in residential complexes; distinguishing flaking paint from water-entry points (cracks, window edges, damp traces after rain) before repainting or waterproofing.
  - **Fabrication (`/services/fabrication`)**: site readiness for final measurements of kitchens, wardrobes, interior doors, shower enclosures, and `cam balkon` (after wall finishing, floor/tile levels, and plumbing/electrical rough-ins); checking `site yönetimi` rules before balcony glazing (`cam balkon`).
  - **Handyman (`/services/handyman`)**: mold versus underlying moisture/leaks/ventilation in humid Antalya apartments (Konyaaltı, Liman, Hurma, coastal areas); planning minor jobs around complex quiet hours and discussing client-supplied parts before buying or visiting.
  - **Odor removal (`/services/odor-removal`)**: realistic preparation and source elimination before treatment (cleaning/removing odor sources, airing out, difference between masking smells and treating affected surfaces); combining odor removal with surface cleaning or repainting when smoke, soot, pet urine, or dampness affects walls, grout, joints, or textiles.
- Add all 24 new message keys across all 24 locales in `messages/*.json` without changing any SEO title/description metadata keys (`seo_*_title`, `seo_*_description`, `service_*_search`, `service_*_description`).
- Existing `FAQPage` JSON-LD on `/` and `/services/{slug}` picks up the new items automatically via `getHomeFaqItems()` and `service.questions`.

## Capabilities

### New Capabilities

_(none)_

### Modified Capabilities

- `company-website`: Expand the homepage buyer FAQ requirement to include practical Antalya operational questions on residential complex management (`site yönetimi`) coordination and estimate/materials/warranty confirmation before starting.
- `site-seo`: Expand the local service coverage and task-specific content requirement to include practical decision Q&As across all five service categories (moisture vs. mold, rough-in sequencing, `site yönetimi` coordination, custom fabrication site readiness, and odor-removal preparation).

## Impact

- Modified source files: `src/config/content.ts`, `src/config/services.ts`.
- Modified catalogs: all 24 `messages/{locale}.json` files (24 new keys appended; zero metadata keys modified).
- No changes to sitemap date plugins, `src/lib/sitemap-dates.ts`, `scripts/generate-sitemap-dates.mjs`, `vite.config.ts`, `scripts/submit-indexnow.mjs`, route components, or `src/lib/seo-structured.ts`.
- No new district/doorway landing pages, pricing, timelines, licenses, ratings, team sizes, or unverified legal/warranty promises.
