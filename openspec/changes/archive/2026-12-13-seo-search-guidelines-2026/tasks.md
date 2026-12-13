# Tasks

## 1. Redirects, canonical links, OG tags, structured data & sitemap freshness

- [x] 1.1 Fix `public/_redirects` (`/ru/blog` → `/` 308; all non-base `/{locale}/blog` → `/{locale}` 308 without trailing slashes) and align `src/routes/blog.tsx` to strip trailing slashes on non-root redirects.
- [x] 1.2 Strip trailing slashes from non-root locale links in `src/components/layout/Footer.tsx` (`<dialog>` and `<noscript>`), `src/router.tsx` (`rewrite.output`), and `src/routes/manifest[.]json.ts` (`start_url`, `id`).
- [x] 1.3 Fix `og:locale:alternate` deduplication by rendering all 23 `<meta property="og:locale:alternate" />` tags directly in `src/routes/__root.tsx` (for indexable routes) and removing the duplicate array entries from `createSeoMetadata` in `src/lib/seo.ts`.
- [x] 1.4 Fix locale codes (`tk_TM` in `ogLocaleByLocale`; valid language-only BCP-47 codes in `inLanguageByLocale` including `ar`, `tk`, `nb`) and update `scripts/check-locales.mjs` guards accordingly.
- [x] 1.5 Update `src/lib/seo-structured.ts` and `src/routes/index.tsx`: emit `WebSite` JSON-LD only on the domain root homepage with `alternateName`; use single PNG `ImageObject` for `logo`; use real service photography for `HomeAndConstructionBusiness.image`; set truthful `ContactPoint.availableLanguage: ["Russian"]`; strengthen Antalya Province `areaServed` (Konyaaltı, Lara, Muratpaşa, Kepez, Döşemealtı, Kundu, Belek, Kemer), `addressRegion: "Antalya"`, Antalya `geo`, and `hasOfferCatalog`; note Google's May 2026 `FAQPage` rich result retirement in code comments.
- [x] 1.6 Replace uniform build-date `<lastmod>` in `src/lib/sitemap.ts` with real per-route/per-locale git modification dates via `scripts/generate-sitemap-dates.mjs` (and clean omission fallback when unavailable).

## 2. Markdown / `llms*.txt` headers, H1 hygiene & multi-size favicon

- [x] 2.1 Update `public/_headers` with explicit UTF-8 `Content-Type`, `Cache-Control`, and `X-Robots-Tag: noindex, follow` for `/*.md`, `/llms.txt`, `/llms-full.txt`, `/*/llms.txt`, and `/*/llms-full.txt`.
- [x] 2.2 Fix duplicate `# ` H1 output in `scripts/generate-llms.mjs` so each generated `.md` page has exactly one `# ` title heading (demoting inner `<main>` `<h1>` to `## `).
- [x] 2.3 Regenerate `public/favicon.ico` as a crisp multi-size full-color ICO (16x16, 32x32, 48x48) from `public/icon.png`.

## 3. Localized OG images for all 24 locales

- [x] 3.1 Create `scripts/generate-og-images.mjs` to generate 24 localized 1200x630 `public/og-image-{locale}.png` assets (including RTL layout for `ar` and `fa` and proper script fonts) and run it to replace the identical Russian placeholders.

## 4. Antalya, Türkiye exclusivity, meta trims & factual AEO/GEO content

- [x] 4.1 Trim `service_handyman_description` to <=160 characters in `messages/no.json`, `messages/nl.json`, and `messages/fi.json`.
- [x] 4.2 Strengthen Antalya & nearby Antalya Province, Türkiye geographic exclusivity across all 24 `messages/*.json` files (explicit Türkiye/Antalya-only service scope in hero/contact/service-area copy and SEO descriptions so foreign visitors such as Finland immediately see Türkiye-only coverage).
- [x] 4.3 Expand factual buyer Q&As (from 2 to 4 per service category, strictly using verified company facts) across all 24 `messages/*.json` files and wire them in `src/config/services.ts`; add a concise structured quick-facts block to `src/routes/about.tsx` and `src/routes/contact.tsx`.

## 5. Cloudflare infrastructure & full verification

- [x] 5.1 Inspect Cloudflare (`kotremont` Worker + `kotremont.com` zone) to diagnose why production is behind `HEAD` and configure `www.kotremont.com` → `https://kotremont.com/` 301 redirect (or document exact dashboard action if blocked).
- [x] 5.2 Run `bun run check:locales`, `bun run check:i18n`, `bun run check:i18n:coverage`, `bunx tsc --noEmit`, `bunx vp lint`, and `bun run build`, and verify emitted HTML, JSON-LD, sitemaps, OG images, Markdown files, and `_redirects`/`_headers`.
