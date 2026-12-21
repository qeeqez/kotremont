# Tasks

## 1. Message Catalogs (24 Locales)

- [x] 1.1 Draft and validate the 24 new factual Q&A keys (`home_faq_q6..7`/`a6..7` and `service_{interior,exterior,fabrication,handyman,odor}_q5..6`/`a5..6`) in `ru`, `en`, and `tr`, confirming concise standalone answers (40–70 words) with zero fabricated prices, timelines, licenses, ratings, or legal advice.
- [x] 1.2 Add natural, Paraglide-safe translations for all 24 new keys to the remaining 21 locale catalogs (`uk`, `kk`, `ky`, `hy`, `az`, `uz`, `tg`, `ar`, `fa`, `de`, `be`, `ka`, `tk`, `lt`, `no`, `sv`, `da`, `fi`, `nl`, `pl`, `zh`) without modifying any existing metadata keys.

## 2. Config Wiring

- [x] 2.1 Wire `home_faq_q6`/`a6` and `home_faq_q7`/`a7` into `getHomeFaqItems()` in `src/config/content.ts`.
- [x] 2.2 Wire `service_*_q5`/`a5` and `service_*_q6`/`a6` into all five service builders in `src/config/services.ts`, keeping file and function sizes within oxlint limits.

## 3. Verification & Archive

- [x] 3.1 Run `vp check`, `vp test`, `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, `openspec validate --specs`, and `vp build` (leaving `src/lib/sitemap-dates.ts` untouched for the sibling sitemap-freshness change).
- [x] 3.2 Spot-check generated prerendered HTML / `FAQPage` JSON-LD / `llms-full.txt` output to confirm the new Q&As appear on `/` and all five `/services/{slug}` pages without touching sitemap-plugin files.
- [x] 3.3 Archive `deepen-antalya-buyer-qa` so `openspec/specs/` reflects the implemented behavior and commit cleanly on `feat/deepen-antalya-buyer-qa`.
