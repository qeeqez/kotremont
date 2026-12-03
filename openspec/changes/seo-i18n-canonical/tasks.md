## 1. URL-only locale resolution

- [x] 1.1 Change the Paraglide strategy in `vite.config.ts` to `["url", "baseLocale"]` with a comment documenting the guarantee (`/` always `ru`; cookies/`Accept-Language` never affect content or redirects). Verify `src/server.ts` keeps the standard TanStack `paraglideMiddleware` integration and that no `setLocale`/cookie-based switching exists (footer already uses `localizeHref` URL links).
- [x] 1.2 Rebuild so `src/paraglide` regenerates with the new strategy. Verify prerendered `/index.html` has `<html lang="ru">`, canonical `https://kotremont.com/`, full hreflang set, and Russian content; verify `/tr/index.html` has `lang="tr"`, canonical `https://kotremont.com/tr/`, and Turkish content.

## 2. Breadcrumb canonical URLs + head placement

- [x] 2.1 Add `getBreadcrumbItems()` (single source of truth for breadcrumb items), `getBreadcrumbStructuredData()`, and a `<`-escaping JSON-LD script helper to `src/lib/seo.ts`. Verify helper output parses as JSON and `item` URLs equal `localizedAbsoluteUrl()` canonicals.
- [x] 2.2 Fix `src/components/PageIntro.tsx`: de-localize the router pathname with `deLocalizeHref()` before `localizedAbsoluteUrl()`; remove the body `<script>` JSON-LD (visible nav unchanged). Verify no `/tr/tr/...`-style URLs can be produced.
- [x] 2.3 Wire `BreadcrumbList` JSON-LD into `head()` scripts for `about`, `services`, `services_.$category` (loader-derived title/path, `parent="services"`), `reviews`, and `contact`. Verify each prerendered page contains exactly one `BreadcrumbList` in `<head>` matching visible crumbs and canonicals.

## 3. Verification

- [x] 3.1 Run `bun run build` and inspect prerendered HTML for `/`, `/tr/`, `/services`, `/tr/services/` (or another inner page + its localized variant): `lang`, canonical, hreflang/`x-default`, `og:url`/`og:locale`, head `BreadcrumbList` URLs, and no body JSON-LD `<script>`. Validate extracted JSON-LD with `JSON.parse` and confirm `</script>`-safe serialization.
- [x] 3.2 Run relevant checks (`bunx vp lint`) with no new errors. Remaining findings are pre-existing/concurrent, none from this change: 3× `Footer.tsx` (untouched file), 1× `seo.ts` max-lines (file already over the 250-line limit from concurrent additions before this change's ~48 lines; persists with or without them). No TypeScript errors.
