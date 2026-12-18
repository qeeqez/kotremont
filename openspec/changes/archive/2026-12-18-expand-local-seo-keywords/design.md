# Design

## Context

See `proposal.md` for motivation and scope. The site uses TanStack Start prerendering with Paraglide i18n (`messages/*.json`, 24 locales with `ru` base), strict Oxlint function/file limits (`vite.config.ts`), `scripts/check-paraglide-coverage.mjs` (every key in `messages/ru.json` must be consumed via `m.*`, zero hardcoded JSX text), and `scripts/check-locales.mjs` (all 24 locale catalogs must match `messages/ru.json` keys).

## Goals / Non-Goals

**Goals:**

- Substantially increase high-intent Antalya local search coverage across titles, headings, visible sections, work-item tags, and structured data (`areaServed` + homepage `FAQPage`).
- Add reusable, scannable task links (`PopularTasks`), Antalya renovation scenarios (`AntalyaScenarios`), expanded district coverage (`ServiceArea`), and a homepage FAQ (`HomeFaq`) using existing Ink & White design tokens and CSS primitives.
- Keep every meta description `<=160` characters across all 24 locales and keep all claims strictly grounded in verified company facts.

**Non-Goals:**

- Removing, `noindex`-ing, or restricting any of the 24 configured locales (explicitly deferred by the user).
- Adding new top-level service category routes beyond the existing 5 slugs, or inventing unverified pricing, schedules, ratings, or project portfolio claims.

## Decisions

1. **Shared `PopularTasks` component (`src/components/PopularTasks.tsx`) linking to existing `/services/$category#work-N` anchors**
   - _Rationale:_ Every `ServiceScope` group in `src/routes/services_.$category.tsx` already exposes `#work-1`..`#work-5` with `:target` highlight styling. Reusing one component across `/` and `/services` strengthens internal anchor text (`мастер на час`, `сантехник`, `электрик`, `удаление плесени`, `укладка плитки`, `кухни на заказ`, `остекление балконов`, `ремонт кровли`) without duplicating JSX or violating Oxlint `max-lines` (`<=250` lines per file).
   - _Alternative rejected:_ Creating 10+ thin category routes without unique photography or portfolio case studies.

2. **Dedicated homepage helper components (`src/components/HomeSeoSections.tsx` + `src/components/PopularTasks.tsx`)**
   - _Rationale:_ `src/routes/index.tsx` is already 205 lines (Oxlint `max-lines: 250`). Placing `AntalyaScenarios`, `HomeFaq`, and `PopularTasks` into focused components keeps all files well under line and complexity limits.

3. **Homepage `FAQPage` JSON-LD emitted alongside `WebSite` (on root `/`) or on all localized homepages**
   - _Rationale:_ Rendering `FAQPage` JSON-LD on every localized homepage (`src/routes/index.tsx`) mirrors `getServiceStructuredData` in `src/lib/seo-structured.ts` (`WebSite` stays root-only per `site-seo` spec, while `FAQPage` matches the visible localized FAQ on each locale's homepage).

4. **Strict `<=160`-character enforcement for `seo_*_description` and `service_*_description` across all 24 locales**
   - _Rationale:_ `site-seo` spec enforces `<=160` characters across all 24 catalogs; we will validate character lengths programmatically after translating all 24 files.

## Risks / Trade-offs

- [24-locale key expansion creates translation drift or >160 char descriptions] -> Translate in parallel batches of locales from `messages/ru.json`, then run a length audit script plus `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, `vp check`, and `vpr build`.
- [Additional homepage blocks increase page height] -> Keep cards compact and reuse `.tinted-section`, `.work-shortcuts`, `.guidance-grid`, and `.service-questions` styling so scannability and LCP remain crisp.
