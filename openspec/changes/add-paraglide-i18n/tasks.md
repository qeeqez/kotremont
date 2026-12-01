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
- [x] 3.2 Add footer language switcher using `locales` + `localizeHref(current pathname)` with `aria-current` for active locale.
- [x] 3.3 Verify: `vp build` succeeds, prerendered HTML has correct `lang`/canonical/hreflang, `/sitemap.xml` + `/sitemap-ru.xml` return valid XML, no hydration/flicker, footer switcher links resolve.
