## 1. OpenSpec Proposal

- [x] 1.1 Create proposal, design, delta spec, and task list for `add-about-warranty-and-languages`.
- [x] 1.2 Validate the change with `openspec validate add-about-warranty-and-languages --strict`.

## 2. Localized Copy (24 Locales)

- [ ] 2.1 Add `about_languages_*` and `about_warranty_*` message keys to `messages/ru.json` in canonical order.
- [ ] 2.2 Translate and insert the exact same keys in canonical order across the remaining 23 `messages/*.json` catalogs.

## 3. `/about` Implementation & Styles

- [ ] 3.1 Add `#languages` (`LanguagesSection`) and `#warranty` (`WarrantySection`) sections to `src/routes/about.tsx` with CTAs linking to `/contact` and `/services`, preserving `about_intro_title`, breadcrumbs, and `AboutPage` JSON-LD.
- [ ] 3.2 Add minimal responsive, RTL-safe styles for the new `/about` sections in `src/index.css`.
- [ ] 3.3 Mark task `3.1` as `[x]` in `openspec/changes/add-third-party-presence-and-trust-content/tasks.md`.

## 4. Verification & Output Inspection

- [ ] 4.1 Run `vp check`, `vp test --run`, `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, and `vpr build`.
- [ ] 4.2 Inspect built `.cloudflare/output/v1/workers/default/assets/about/index.html`, `en/about/index.html`, and `ar/about/index.html` to confirm `#warranty`, `#languages`, valid JSON-LD, and clean copy.
