## 1. Base Catalog (`messages/ru.json`) & SEO Metadata Expansion

- [x] 1.1 Fix Antalya district spellings (`Коньяалты`, `Дёшемеалты (Дошмеалты)`), add missing neighborhoods (`Лиман`, `Сарысу`, `Гюрсу`, `Алтынкум`, `Унджалы`, `Шириньялы`, `Гюзельоба`, `Кунду`, `Белек`, `Кемер`), and naturally cover both `в Анталии` and `в Анталье` in `messages/ru.json`.
- [x] 1.2 Upgrade `seo_*` titles/descriptions and `service_*_search` / `service_*_description` keys in `messages/ru.json` with high-intent Russian search keywords (`мастер на час`, `муж на час`, `ремонт под ключ`, `сантехник`, `электрик`, `плиточник`, `удаление плесени`, `остекление балконов`, `кухни на заказ`, `ремонт кровли`) keeping all descriptions `<=160` characters.
- [x] 1.3 Add new keys in `messages/ru.json` for `PopularTasks`, `AntalyaScenarios`, expanded `ServiceArea` districts, `HomeFaq` (5 Q&As), and expanded `ServiceScope` work-item pills.

## 2. UI Components, Routes, Styles & Structured Data

- [x] 2.1 Create `src/components/PopularTasks.tsx` and `src/components/HomeSeoSections.tsx` (`AntalyaScenarios`, `HomeFaq`) using Paraglide messages and Ink & White design tokens.
- [x] 2.2 Wire `PopularTasks`, `AntalyaScenarios`, expanded `ServiceArea`, `HomeFaq`, and homepage `FAQPage` JSON-LD into `src/routes/index.tsx` and `PopularTasks` into `src/routes/services.tsx`.
- [x] 2.3 Expand `src/config/service-work-groups.ts` work-item arrays to consume the new verified task pills across all five service categories.
- [x] 2.4 Update `src/lib/seo-structured.ts` (`antalyaAreas` neighborhoods + `getHomeFaqStructuredData`) and add any needed layout styles in `src/index.css`.

## 3. Multilingual Translations (All 23 Other Locales)

- [x] 3.1 Update `messages/tr.json` and `messages/en.json` with native high-intent Antalya search keywords (`tadilat`, `su tesisatçısı`, `elektrikçi`, `cam balkon`, `küf temizleme`; `handyman`, `plumber`, `electrician`, `mold removal`, `custom kitchen`) and all new keys (`<=160` char meta descriptions).
- [x] 3.2 Translate all new and updated keys across the remaining 21 `messages/*.json` catalogs (`uk`, `kk`, `ky`, `hy`, `az`, `uz`, `tg`, `ar`, `fa`, `de`, `be`, `ka`, `tk`, `lt`, `no`, `sv`, `da`, `fi`, `nl`, `pl`, `zh`) and verify zero descriptions exceed 160 characters.

## 4. Verification & Archive

- [x] 4.1 Regenerate static fallback (`vpr generate:fallback-404` if needed) and run `vp check`, `vp test`, `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, `openspec validate --specs`, and `vpr build`.
- [x] 4.2 Archive `expand-local-seo-keywords` once all verification passes.
