# Tasks

## 1. Polish Russian SEO description and service-area copy

- [x] 1.1 Rewrite `seo_home_description`, `contact_intro_description`, `contact_note`, `home_service_area_p2`, `service_area_exclusivity_title`, and `service_area_exclusivity_text` in `messages/ru.json` to natural, high-CTR Antalya, Türkiye SEO copy without harsh "только"/"исключительно" phrasing.

## 2. Translate updated copy across all 23 other locales (Hydrogen subagent)

- [x] 2.1 Use a `gemini-4-hydrogen` subagent to naturally update the 6 keys across all 23 non-Russian `messages/*.json` files while keeping `seo_home_description` and all SEO/service descriptions <=160 characters.
- [x] 2.2 Run `check:locales`, `check:i18n`, `check:i18n:coverage`, `tsc`, `vp lint`, `vp test`, and `bun run build`, archive the OpenSpec change, and verify built JSON-LD and meta descriptions.
