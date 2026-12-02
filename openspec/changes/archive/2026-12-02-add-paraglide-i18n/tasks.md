## 1. Paraglide setup

- [x] 1.1 Init Paraglide (`project.inlang/settings.json` base `ru`, locales `["ru"]`, `messages/ru.json`), add `paraglideVitePlugin` with `["url","cookie","preferredLanguage","baseLocale"]`, gitignore `src/paraglide`, compile, verify imports work.
- [x] 1.2 Add `src/server.ts` with `paraglideMiddleware`, add router `rewrite` (`deLocalizeUrl`/`localizeUrl`), set `<html lang={getLocale()}>` in `__root.tsx`.
- [x] 1.3 Disable TanStack built-in sitemap, keep prerender + crawlLinks.

## 2. Message migration (wording unchanged)

- [x] 2.1 Extract `src/config/*` display strings (brand/country/slogan, navigation, companyTerms, services/examples/groups/quotes/questions, reviews) into `messages/ru.json`.
- [x] 2.2 Extract routes + components copy (hero, sections, contact/quote templates, PageIntro breadcrumbs, galleries, header/footer/aria, alt texts, NotFound) into messages; wire `m.*` calls with params where needed.
- [x] 2.3 Extract `src/lib/seo.ts` titles/descriptions/og alt + JSON-LD language; make `createSeoMetadata` locale-aware (canonical + hreflang + x-default + og:locale).
- [x] 2.4 Audit pass: grep for Cyrillic outside `messages/` + `src/paraglide/` and move any remaining user-facing strings; verify `bunx paraglide-js compile` + `tsc`/lint pass.

## 3. Sitemap index + language switcher

- [x] 3.1 Add `src/lib/sitemap.ts` (locale-aware URL list from services config) and server routes `sitemap[.]xml.ts` (index) + `sitemap-ru[.]xml.ts` (urlset with hreflang alternates); keep `robots.txt` pointing at `/sitemap.xml`.
- [x] 3.2 Add footer language switcher: button opening a dialog with search; options show native + English names sorted by English, current locale marked; options are plain anchors to `localizeHref(current href)` with `aria-current` for active locale.
- [x] 3.3 Verify: `vp build` succeeds, prerendered HTML has correct `lang`/canonical/hreflang, `/sitemap.xml` + `/sitemap-ru.xml` return valid XML, no hydration/flicker, footer switcher links resolve.

## 4. Translation rollout (15 locales)

- [x] 4.1 Register `tr, en, uk, kk, ky, hy, az, uz, tg, ar, fa, de, be, ka` in settings; add native `language_name_*` keys.
- [x] 4.2 Translate all 377 catalog keys per locale (7 subagents, self-reviewed, placeholders/order preserved).
- [x] 4.3 Consolidate: per-locale sitemap routes, OG locale maps + `og-image-{locale}.png`, locale-aware manifest route, `dir` from `getTextDirection()`.
- [x] 4.4 Verify per locale: `lang`/`dir`, canonical → Russian URL, full hreflang set, `og:locale`/`og:image`, `inLanguage`, sitemap index (15) + locale sitemaps, manifest; `inlang check` with zero missing.

## 5. Second rollout (tk, lt, no, sv, da, fi, nl, pl → 23 locales)

- [x] 5.1 Register new locales; add native `language_name_*` keys + English display names.
- [x] 5.2 Translate all keys per locale (one subagent each, self-reviewed).
- [x] 5.3 Consolidate: per-locale sitemap routes, OG placeholders; verify key parity, sitemap index (23), per-locale pages/canonical/OG; `inlang check` clean.

## 6. Chinese rollout (zh → 24 locales, perfect 8×3 dialog grid)

- [x] 6.1 Register `zh`; add `language_name_zh` + English display name.
- [x] 6.2 Translate all keys (dedicated subagent, self-reviewed; review caught `Polska`→`Turcja` brief error).
- [x] 6.3 Consolidate: sitemap-zh route, OG placeholder; verify 24 sitemaps, zh page/canonical/OG/dialog; `inlang check` clean.

## 7. Static localized SEO and manifests

- [x] 7.1 Publish same-language canonical URLs and verify they match sitemap entries and localized breadcrumbs.
- [x] 7.2 Prerender the sitemap index, locale sitemaps, and localized manifests as static files. Verify that localized Markdown is generated for every sitemap page.
