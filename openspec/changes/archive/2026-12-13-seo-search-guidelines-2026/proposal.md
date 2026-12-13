# Proposal

## Why

Google Search’s late-2026 core updates and consolidated Generative AI Optimization guidelines (Nov–Dec 2026) raise the bar on technical crawl hygiene, truthful structured data, accurate sitemap freshness, non-duplicate Markdown/LLM indexing, and local entity clarity. An audit of `kotremont.com` found live redirect defects (`/ru/blog → /ru/ → 404`, two-hop `308 → 307` chains on localized `/blog` and footer language links), dropped `og:locale:alternate` meta tags, identical Russian OG images across all 24 locales, misleading foreign-country `inLanguage` / 24-language `ContactPoint` claims, uniform build-date `<lastmod>` stamps, indexable duplicate `.md`/`llms*.txt` files, and insufficient Antalya, Türkiye geographic exclusivity (resulting in off-market inquiries from countries like Finland).

## What Changes

- **Redirects & canonical internal links:** Fix `/ru/blog` to redirect directly to `/` (`308`) and all non-base `/{locale}/blog` rules plus `src/routes/blog.tsx` to redirect without trailing slashes (single-hop `308`); remove trailing slashes from footer language switcher links (`<dialog>` and `<noscript>`) and manifest `start_url` so no internal links trigger `307` redirects.
- **Open Graph & favicon compliance:** Render all 23 `og:locale:alternate` `<meta>` tags directly in the document `<head>` (bypassing TanStack Router property deduplication); generate truly localized 1200×630 `public/og-image-{locale}.png` assets for all 24 locales (including RTL for `ar`/`fa`); upgrade `public/favicon.ico` to crisp multi-size full-color (16/32/48px).
- **Truthful structured data & locale codes:** Emit `WebSite` JSON-LD only on the domain root homepage with `alternateName`; use a single PNG `ImageObject` for `HomeAndConstructionBusiness.logo` and real service media for `image`; align `ContactPoint.availableLanguage` strictly with verified business claims (`["Russian"]`); switch Schema.org `inLanguage` to valid language-only BCP-47 tags (fixing `ar-AR`, `tk-TR`, `no-NO` and removing foreign-country signals like `fi-FI`); fix `ogLocaleByLocale.tk` to `tk_TM`; strengthen `areaServed` with Antalya + nearby Antalya Province areas (`Konyaaltı`, `Lara`, `Muratpaşa`, `Kepez`, `Döşemealtı`, `Kundu`, `Belek`, `Kemer`), `addressRegion: "Antalya"`, Antalya `geo`, and `hasOfferCatalog`.
- **Sitemap freshness:** Replace uniform build-date `<lastmod>` with real per-route/per-locale git commit dates computed at build time (omitting `<lastmod>` if git history is unavailable).
- **Markdown & `llms*.txt` hygiene:** Add `X-Robots-Tag: noindex, follow`, explicit UTF-8 `Content-Type`, and cache headers for `*.md`, `llms.txt`, and `llms-full.txt` in `public/_headers` (keeping them discoverable to AI agents while preventing Google Search index pollution), and fix duplicate `# ` H1 headings in `scripts/generate-llms.mjs`.
- **Antalya, Türkiye geographic exclusivity & factual AEO/GEO depth:** Trim the 3 >160-character handyman meta descriptions (`no`, `nl`, `fi`); reinforce across all 24 locales that Kot Remont operates exclusively on-site in Antalya and nearby Antalya Province areas in Türkiye; expand factual buyer Q&As (grounded solely in verified company facts) across all 5 service pages and add a structured quick-facts summary on `/about` and `/contact`.

## Capabilities

### New Capabilities

_(None — all changes refine existing specifications.)_

### Modified Capabilities

- `site-seo`: Enforce single-hop non-trailing-slash redirects and language links, full `og:locale:alternate` emission, localized 1200×630 OG images across all 24 locales, multi-size favicon, valid language-only `inLanguage` and `tk_TM` locale codes, homepage-only `WebSite` with `alternateName`, single PNG `ImageObject` logo, truthful `ContactPoint.availableLanguage`, strengthened Antalya/Türkiye `areaServed` + copy exclusivity, trimmed meta descriptions, and expanded factual AEO Q&As.
- `sitemap`: Emit `<lastmod>` from real per-route/per-locale git modification dates at build time rather than a uniform build date, omitting `<lastmod>` when real dates are unavailable.
- `site-markdown`: Serve `*.md`, `llms.txt`, and `llms-full.txt` with `X-Robots-Tag: noindex, follow`, explicit UTF-8 `Content-Type`, and cache headers; emit a single top-level H1 heading per generated Markdown document.

## Impact

- Affected files: `public/_redirects`, `public/_headers`, `public/favicon.ico`, `public/og-image-*.png`, `src/routes/__root.tsx`, `src/routes/index.tsx`, `src/routes/blog.tsx`, `src/routes/about.tsx`, `src/routes/contact.tsx`, `src/routes/manifest[.]json.ts`, `src/components/layout/Footer.tsx`, `src/lib/seo.ts`, `src/lib/seo-structured.ts`, `src/lib/sitemap.ts`, `src/config/services.ts`, `messages/*.json`, `scripts/generate-llms.mjs`, `scripts/generate-og-images.mjs`, `scripts/check-locales.mjs`, `package.json`.
- Out of scope: Publishing unapproved renovation project case studies (tracked separately in `publish-real-renovation-projects`), inventing pricing/hours/ratings, and external Search Console / Bing Webmaster Tools / GBP dashboard configuration (documented in handoff guide).
