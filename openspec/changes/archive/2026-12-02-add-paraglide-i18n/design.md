# Design: Paraglide i18n foundation (ru-only, prefix-except-default)

## Context

TanStack Start 1.170 + TanStack Router file routes, `vite-plus` wrapper, Cloudflare Workers static + SSR. Existing routes: `/`, `/about`, `/services`, `/services/$category`, `/reviews`, `/contact` (`/blog` redirects to `/`). Built-in TanStack sitemap emits one `sitemap.xml`. No custom server entry yet.

## Decisions

### 1. Paraglide project shape

- `project.inlang/settings.json`: `baseLocale: "ru"`, `locales: ["ru"]`. Message format: inlang message format (default plugin), files `messages/{locale}.json`.
- `src/paraglide` outdir (committed? No — generated; gitignore it, compile in `predev`/`prebuild`). Keep `messages/*.json` committed.
- Vite plugin: `paraglideVitePlugin({ project: "./project.inlang", outdir: "./src/paraglide", strategy: ["url", "cookie", "preferredLanguage", "baseLocale"] })`. Default `urlPatterns` give prefix-except-default: `/about` for `ru`, `/{locale}/...` for others. No translated pathnames yet.
- Future locale = append to `locales` in settings + add `messages/{locale}.json` + add prerender/sitemap entries. No routing changes.

### 2. Request locale (SSR) + router rewrite (no route duplication)

- Add `src/server.ts`: `paraglideMiddleware(req, () => handler.fetch(req))` so SSR resolves locale from URL first.
- `src/router.tsx`: `rewrite: { input: deLocalizeUrl, output: localizeUrl }` so the file route tree stays canonical (`/services/...`) while URLs localize.
- `__root.tsx`: `<html lang={getLocale()}>` instead of hardcoded `ru`. No flicker: SSR HTML already has the resolved locale; `setLocale` uses full document navigation (default), never in-place state swap.
- Skip client `shouldRedirect` offline handler: site is online-first marketing content; server middleware + rewrite cover document requests.

### 3. Messages

- Flat descriptive keys (`home_hero_title`, `service_interior_title`, ...). Parameters for interpolation (`{subject}`, `{position}`, `{shortTitle}`, district names stay inline in message text).
- Preserve wording byte-for-byte (including punctuation, quotes «», parentheses). Move: routes, components, `config/*` display strings, `lib/seo` titles/descriptions, aria-labels, alt texts, WhatsApp templates.
- Non-translatable identifiers stay in code: slugs, anchors, URLs, phone `tel:` links, image `src`s.

### 4. SEO head

- Extend `createSeoMetadata({title, description, path})` to read current locale, emit:
  - `canonical` = the current locale URL, with the base locale unprefixed,
  - `hreflang` alternates per locale via `localizeHref(path, {locale})` + `x-default` → unprefixed Russian URL,
  - `og:locale` (`ru_RU`) + `og:locale:alternate` for future locales, `og:url` = localized URL.
- JSON-LD `inLanguage` becomes locale-aware (`ru-RU` now).

### 5. Sitemap index + per-locale sitemaps

- Disable TanStack built-in sitemap (`sitemap.enabled: false`) — it cannot emit an index or hreflang.
- Server routes:
  - `src/routes/sitemap[.]xml.ts` → `<sitemapindex>` listing `/sitemap-ru.xml` (+ future `/sitemap-{locale}.xml`).
  - `src/routes/sitemap-ru[.]xml.ts` → `<urlset>` with `xmlns:xhtml`, each `<url>` has `<loc>` + `<xhtml:link rel="alternate" hreflang="...">` for every locale + `x-default`.
- URL list derived from a shared `src/lib/sitemap.ts`: static paths (`/`, `/about`, `/services`, `/reviews`, `/contact`) + `/services/{slug}` per service. `/blog` excluded (redirect). Review anchors/assets excluded as today.
- `public/robots.txt` keeps `Sitemap: https://kotremont.com/sitemap.xml` (now the index). Prerender keeps `crawlLinks: true` so localized links are discovered; sitemap server routes work dynamically on Workers and during prerender.

### 6. Language switcher

- `Footer` gains a `<nav aria-label>` with one link per locale from Paraglide `locales`: `href={localizeHref(currentPathname, {locale: target})}` (real `<a>`/`<Link>` so crawlers discover variants). Current locale rendered with `aria-current="true"`, no navigation. With only `ru`, renders a single active item — no dead links, no flicker.
- Get current pathname from router state; preserve search/hash.

## Risks

- `vite-plus` plugin ordering: paraglide plugin must run before/after TanStack plugin without breaking HMR — verify `dev` + `build`.
- Cloudflare Workers: `paraglideMiddleware` + dynamic sitemap routes must run at the edge — verify `vp build` output and `wrangler` serve if needed.
- Message key churn: mitigate by compiling before build and typechecking (`m.*` is compile-checked).

## Static metadata assets

Seed the sitemap index, each locale sitemap, and each locale manifest in the prerender configuration using the configured languages. The post-build Markdown generator consumes the sitemap index and produces documents and indexes for the rendered locales.
