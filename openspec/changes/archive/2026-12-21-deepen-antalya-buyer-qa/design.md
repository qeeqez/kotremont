# Design

## Context

`HomeFaq()` renders `getHomeFaqItems()` on `/` and `getHomeFaqStructuredData()` emits matching `FAQPage` JSON-LD. Each service detail page (`/services/{slug}`) renders `service.questions` in `ServiceQuestions` and `getServiceStructuredData()` emits matching `FAQPage` JSON-LD. Therefore, adding keys to `messages/*.json` and registering them in `getHomeFaqItems()` and `getServices()` automatically updates visible accordions, `FAQPage` JSON-LD, and build-time Markdown exports (`llms-full.txt`, `*.md`) without touching route components or structured-data generators.

## Goals / Non-Goals

**Goals:**

- Answer 6 practical, unanswered Antalya renovation decision topics with concise, standalone 40–70 word answers grounded strictly in owner-verifiable operational guidance.
- Avoid duplicating existing FAQ answers or the recently added `#warranty` and `#languages` sections on `/about`.
- Keep all 24 locale catalogs complete, valid Paraglide syntax, and natural (with careful native phrasing in `ru`, `en`, and `tr`).
- Keep `src/config/content.ts` and `src/config/services.ts` within existing oxlint limits (`max-lines: 250`, `max-lines-per-function: 50`).

**Non-Goals:**

- Do not modify `seo_*_title`, `seo_*_description`, `service_*_search`, or `service_*_description` metadata keys.
- Do not modify `src/lib/sitemap-dates.ts`, `scripts/generate-sitemap-dates.mjs`, `vite.config.ts`, `scripts/submit-indexnow.mjs`, or `src/lib/seo-structured.ts`.
- Do not add district/doorway pages, pricing, timelines, legal advice, license numbers, ratings, team sizes, or unverified claims (such as itemized receipts or guaranteed permit handling).

## Decisions

### Key allocation (24 new keys total, 12 Q&A pairs)

| Page                     | Keys                                               | Topic                                                                                                                                           |
| ------------------------ | -------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                      | `home_faq_q6`, `home_faq_a6`                       | Confirming `site yönetimi` rules (noisy hours, elevator/debris, facade changes, `cam balkon`) before work starts                                |
| `/`                      | `home_faq_q7`, `home_faq_a7`                       | Confirming estimate inclusions/exclusions, wholesale vs. client-supplied materials, purchase coordination, payment, and up-to-24-month warranty |
| `/services/interior`     | `service_interior_q5`, `service_interior_a5`       | Rough-in before finishing sequence (electrical, plumbing, ventilation before plastering, tiling, painting, or kitchen installation)             |
| `/services/interior`     | `service_interior_q6`, `service_interior_a6`       | Checking coastal humidity, condensation, grout/silicone, leaks, and ventilation before tiling or repainting wet zones                           |
| `/services/exterior`     | `service_exterior_q5`, `service_exterior_a5`       | Confirming `site yönetimi` rules before facade, roof, or terrace work in residential complexes                                                  |
| `/services/exterior`     | `service_exterior_q6`, `service_exterior_a6`       | Distinguishing peeling surface paint from water-entry points before facade painting or waterproofing                                            |
| `/services/fabrication`  | `service_fabrication_q5`, `service_fabrication_a5` | Site readiness before final measurements for kitchens, wardrobes, interior doors, shower enclosures, and `cam balkon`                           |
| `/services/fabrication`  | `service_fabrication_q6`, `service_fabrication_a6` | Confirming `site yönetimi` facade/glazing rules, work hours, and elevator access before ordering `cam balkon`                                   |
| `/services/handyman`     | `service_handyman_q5`, `service_handyman_a5`       | Mold vs. underlying moisture, leaks, condensation, grout/silicone, and ventilation in humid Antalya apartments (Konyaaltı, Liman, Hurma)        |
| `/services/handyman`     | `service_handyman_q6`, `service_handyman_a6`       | Coordinating minor repairs with building quiet hours and sharing photos of existing fixtures/parts before purchasing                            |
| `/services/odor-removal` | `service_odor_q5`, `service_odor_a5`               | Source removal/cleaning, airing out, and why masking with fragrance differs from treating affected surfaces                                     |
| `/services/odor-removal` | `service_odor_q6`, `service_odor_a6`               | Combining odor removal with cleaning or repainting when smoke, soot, pet urine, or dampness affects surfaces                                    |

### Factuality guardrails

- Frame `site yönetimi` strictly as confirming building rules in advance (no legal advice, no claim that the company secures permits).
- Frame mold/moisture and odor prep as practical diagnostics and preparation (no guaranteed eradication timeframes or chemical claims).
- Frame estimate/materials/warranty consistently with `/about`: wholesale materials available or client-supplied items accommodated, purchase coordination agreed before buying, cash/cashless payment agreed in advance, warranty on completed work up to 24 months clarified before work begins.

### File-size compliance

- `src/config/content.ts`: ~56 → ~58 lines.
- `src/config/services.ts`: ~129 → ~139 lines; each `*Service` helper remains ~19 lines (well under the 50-line cap).

## Risks / Trade-offs

- **Message catalog drift across 24 locales**: Mitigated by programmatic insertion preserving exact key order/formatting and running `vpr check:locales`, `vpr check:i18n`, and `vpr check:i18n:coverage`.
- **Naturalness in non-base locales**: Base copy written natively in `ru`, `en`, and `tr`, then carefully translated into the remaining 21 locales with Paraglide-safe punctuation (no stray `{}` placeholders) and verified against existing terminology in each locale (e.g., local words for Antalya districts, `site yönetimi`, `cam balkon`).
