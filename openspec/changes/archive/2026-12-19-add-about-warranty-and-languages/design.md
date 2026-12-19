## Context

The `/about` page (`src/routes/about.tsx`) currently renders `PageIntro`, `PropertyStrip`, a two-column `guidance-grid` (scope + how to arrange a visit), and `CompanyTerms` (a `<dl>` of general terms paired with the dark `proof-panel`). All user-facing copy lives in the 24 `messages/*.json` catalogs. `src/index.css` already defines the Ink & White tokens, `.site-width`, `.section-block`, `.guidance-grid`, `.company-terms`, `.content-heading`, `.action-row`, `.action`, `.action-accent`, `.text-link`, and logical CSS properties for RTL.

## Goals / Non-Goals

**Goals:**

- Surface verified communication languages (`#languages`) and up-to-24-month warranty / work terms (`#warranty`) as first-class, linkable sections on `/about`.
- Reuse existing Ink & White visual patterns and semantic HTML (`<section>`, `<h2>`, `<dl>` / `<ul>`, `aria-labelledby`, `scroll-margin-top`).
- Keep `src/routes/about.tsx` compact and well under oxlint limits (`max-lines: 250`, `max-lines-per-function: 50`, `complexity: 10`, `max-params: 3`).
- Keep `about_intro_title` unchanged so breadcrumbs and `AboutPage` JSON-LD stay crisp.
- Provide accurate, idiomatic translations in all 24 `messages/*.json` catalogs in canonical key order matching `messages/ru.json`.

**Non-Goals:**

- Adding legal exclusions, warranties beyond the verified "up to 24 months on completed work" statement, prices, schedules, response times, ratings, team size, or opening hours.
- Changing `AboutPage` or `BreadcrumbList` JSON-LD structure.
- Modifying homepage FAQ or service detail pages.

## Decisions

1. **Section placement on `/about`**:
   - Keep `PageIntro`, `PropertyStrip`, and the existing `guidance-grid` (scope + visit steps) at the top.
   - Keep `CompanyTerms` tinted band directly below.
   - Add a dedicated white `.site-width.section-block` containing the `#warranty` section and `#languages` section (either stacked cleanly or as a balanced two-column grid on desktop collapsing to one column on mobile). Let's place `#languages` and `#warranty` as clear, separate `<section>` landmarks with `scroll-margin-top` so deep links `/about#languages` and `/about#warranty` land cleanly on their headings:
     - First, `#languages` inside a concise `.guidance-grid` or bordered band alongside `#warranty` — actually, putting `#warranty` as a dedicated structured section (`<h2>` + 4-item `<dl>` grid for Scope, Confirmation, Materials, Payment & visits + `.action-row` CTAs to `/contact` and `/services`) and `#languages` as a dedicated compact section (`<h2>` + intro + 3-item `<dl>` for Spoken languages, CIS languages, European languages) gives both sections crisp hierarchy, scannability for users and AI/search crawlers, and zero crowding on mobile or RTL.
   - Using logical CSS properties (`margin-inline`, `padding-inline`, `border-block-start`, `text-align: start`) guarantees RTL parity for `ar` and `fa`.

2. **Component structure in `src/routes/about.tsx`**:
   - Decompose into focused local components: `About`, `LanguagesSection`, `WarrantySection`, `CompanyTerms`. Each stays well below 50 lines and the entire file stays well below 250 lines.
   - Keep all copy in `messages/*.json` with an `about_languages_*` and `about_warranty_*` prefix, placed right after `about_proof_reviews` in canonical order matching `messages/ru.json`.

3. **Message keys** (19 new keys):
   - `about_languages_title`
   - `about_languages_intro`
   - `about_languages_spoken_title`
   - `about_languages_spoken_text`
   - `about_languages_cis_title`
   - `about_languages_cis_text`
   - `about_languages_eu_title`
   - `about_languages_eu_text`
   - `about_warranty_title`
   - `about_warranty_intro`
   - `about_warranty_scope_title`
   - `about_warranty_scope_text`
   - `about_warranty_confirm_title`
   - `about_warranty_confirm_text`
   - `about_warranty_materials_title`
   - `about_warranty_materials_text`
   - `about_warranty_payment_title`
   - `about_warranty_payment_text`
   - `about_warranty_contact_cta`
   - `about_warranty_services_cta`
     (That's 20 keys total — clean, semantic, zero duplication with existing keys, and every key is rendered on `/about` so `vpr check:i18n:coverage` passes 100%.)

4. **Minimal CSS in `src/index.css`**:
   - Add targeted rules for `.about-section` (`scroll-margin-top: 24px`), `.about-detail-grid` (2-column grid for warranty terms / 3-column grid for language items with `border-top` rule matching `.home-estimate-steps` / `.company-terms`), `.about-section-lead` (muted readable intro width `max-width: 65ch`), and `.about-warranty-actions` (gap + margin-top for the `/contact` and `/services` CTAs).
   - Collapse grids cleanly to 1 column on `max-width: 820px` / `max-width: 600px`.

## Risks / Trade-offs

- **Copy drift across 24 locales**: We will validate all 24 JSON files programmatically for exact key order matching `messages/ru.json`, no missing/extra keys, no unintended cross-script characters, and run `vpr check:locales`, `vpr check:i18n`, and `vpr check:i18n:coverage`.
- **Oxlint function/file limits**: Decomposing `src/routes/about.tsx` into small functions keeps everything comfortably under the configured thresholds.
