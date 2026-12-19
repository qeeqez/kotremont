## Why

Visitors evaluating renovation work in Antalya often look to `/about` to verify two practical trust details before contacting a contractor: which languages they can communicate in with the craftsmen, and how the up-to-24-month warranty and work terms apply to their job. Currently, those facts only appear briefly in the homepage FAQ or in a single line inside the generic terms list on `/about`.

## What Changes

- Add a dedicated **Languages & communication** section (`#languages`) on `/about` presenting the verified communication capabilities: spoken Russian, English, and Turkish; comprehension of other CIS languages; and translator support for European languages across the site's 24 localized editions.
- Add a dedicated **Warranty & work terms** section (`#warranty`) on `/about` clearly organizing strictly verified facts about the up-to-24-month warranty on completed work (scope across all five service categories, confirmation during estimate discussion before work starts, wholesale and client-supplied materials, advance agreement of cash/cashless payment options, and Antalya Province on-site visit coverage), together with links to `/contact` and `/services`.
- Add all new user-facing copy across all 24 `messages/*.json` catalogs in canonical key order matching `messages/ru.json`.
- Keep `about_intro_title` concise so breadcrumbs and `AboutPage` structured data stay crisp, and retain the existing Ink & White visual system, semantic HTML, mobile responsiveness, and RTL support.
- Mark optional task `3.1` in `openspec/changes/add-third-party-presence-and-trust-content/tasks.md` as completed.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `company-website`: Add explicit requirements for dedicated `#languages` and `#warranty` sections on `/about` containing only verified communication and warranty/work-terms facts, with links to `/contact` and `/services`.

## Impact

- `src/routes/about.tsx` (new `#languages` and `#warranty` sections; `src/routes/about.tsx` stays tracked by `scripts/generate-sitemap-dates.mjs`)
- `src/index.css` (minimal layout/spacing styles matching the Ink & White system, responsive and RTL-safe)
- `messages/*.json` (all 24 locale catalogs updated in canonical order)
- `openspec/changes/add-third-party-presence-and-trust-content/tasks.md` (mark task `3.1` complete)
- `openspec/specs/company-website/spec.md` (delta synced on archive)
