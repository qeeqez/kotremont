# Design

## Context

`kotremont.com` is a static, SSR-prerendered TanStack Start + Cloudflare Workers Static Assets site in 24 locales (`ru` unprefixed base, 23 prefixed). Production serves static HTML/assets with no Worker runtime (`cloudflare.config.ts` has no entrypoint), using `public/_headers` and `public/_redirects` for edge behavior, and `src/server.ts` only during prerender/build. See `proposal.md` for motivation and scope.

## Goals / Non-Goals

**Goals:**

- Resolve every verified code-level SEO, GEO, structured data, CWV, and internal-linking gap identified across the 16 active SEO/GEO skills from `aaron-he-zhu/aaron-marketing-skills` (successor to `seo-geo-claude-skills`) plus `entity-registry` and `memory-management`.
- Stay strictly truthful: never invent ratings, opening hours, pricing, timelines, team size, or case studies.
- Keep all 24 locale catalogs synchronized and guarded by `scripts/check-locales.mjs`, `vpr check:i18n`, and `vpr check:i18n:coverage`.

**Non-Goals:**

- Creating doorway/district swap pages without unique area-specific proof or real project photos.
- Fabricating author/founder credentials or adding `Review`/`AggregateRating` JSON-LD (which violates Google's self-serving reviews guideline — see `seo-review-snippet-removal`).
- Promising Google FAQ rich-result accordions (Google retired FAQ rich results on 2026-05-07; `FAQPage` JSON-LD is retained for AEO/LLM extraction only).
- Adding a static `Content-Security-Policy` that would break TanStack Start's inline scripts.

## Decisions

1. **Title length tightening (50–60 chars target across 24 locales)**
   - _Measured baseline_: 193 / 240 SEO title tags exceed 60 chars (max 87 in `hy.service_fabrication_search`, 76 in `ru.service_odor_search`, 75 in `en.service_fabrication_search`).
   - _Decision_: Trim redundant secondary lists and keep `[Primary trade + Antalya] — Kot Remont / Кот Ремонт` within 60 characters for every locale (allowing natural CJK compactness for `zh`). Add a length guard in `scripts/check-locales.mjs` (warning or hard limit of 60 chars for non-CJK, excluding `zh` where character density differs, while confirming `<=160` chars for all meta descriptions).
   - _Alternative_: Truncating dynamically at render time — rejected because algorithmic clipping cuts mid-word or drops the brand/city.

2. **Explicit 2026 AI crawler rules in `public/robots.txt`**
   - _Decision (confirmed by owner)_: **Default-open** stance explicitly allowing all search, AI retrieval, and AI training crawlers (`Googlebot`, `Bingbot`, `YandexBot`, `OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`, `GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`, plus `User-agent: * / Allow: /`) so AI systems can learn about and promote the business. Also verify Cloudflare WAF/Bot Fight Mode rules do not override origin `robots.txt`.
   - _Alternative_: Split mode — rejected by owner.

3. **Service hero LCP parity**
   - _Observed gap_: `src/routes/services_.$category.tsx:57` renders `<ServiceIllustration>` eagerly without `fetchPriority="high"` or `<link rel="preload" as="image">`, unlike `src/routes/index.tsx` and contrary to `site-seo/spec.md`.
   - _Decision_: Pass `fetchPriority="high"` to the top `ServiceIllustration` only (not work-group images below the fold) and emit a matching AVIF `<link rel="preload" as="image" imageSrcSet=... imageSizes=... fetchPriority="high">` in the route `head()`.

4. **Normalized JSON-LD & page-level WebPage graph**
   - _Decision_:
     - Keep `HomeAndConstructionBusiness` (`@id: https://kotremont.com/#business`) with verified `PostalAddress`, `geo`, owner-confirmed `availableLanguage: ["Russian", "English", "Turkish"]`, PNG `logo`, `hasOfferCatalog`, `hasMap`, and `sameAs` (currently Instagram, Telegram, Google Maps CID; Yandex Maps / 2GIS / Apple Maps / Bing Places / Facebook deferred until profiles exist).
     - Add `name` and real `image` URLs to `Service` JSON-LD.
     - Normalize `getAntalyaAreaServed()` so districts (`Konyaaltı`, `Muratpaşa`, `Kepez`, `Döşemealtı`, `Kemer`) are `@type: "AdministrativeArea"` and neighborhoods (`Liman`, `Hurma`, `Sarısu`, `Gürsu`, `Altınkum`, `Uncalı`, `Lara`, `Şirinyalı`, `Güzeloba`, `Kundu`) are `@type: "Place"`, all consistently referencing `containedInPlace: { "@type": "AdministrativeArea", "name": "Antalya Province", "containedInPlace": turkeyCountry }`.
     - Emit `AboutPage` (`/about`), `ContactPage` (`/contact`), `CollectionPage` + `ItemList` (`/services`), and `CollectionPage` (`/reviews`) with `inLanguage` and `mainEntity: { "@id": businessId }`.
     - Use `contact.googleMapsCid` (`https://www.google.com/maps?cid=13455211009433378057`) for visible footer/about/contact Google Maps links so crawlers and users avoid the `maps.app.goo.gl` short-link redirect.

5. **Review screenshot alt text**
   - _Observed gap_: `src/config/reviews.ts:33` sets `alt: subject || m.review_image_alt()`, rendering bare labels like `"Mold removal"` instead of describing a chat review screenshot.
   - _Decision_: Introduce a parameterized Paraglide message key (e.g. `review_image_alt_with_subject`: `"Client review screenshot — {subject}"`) across all 24 locales and use it for both thumbnail and dialog images.

6. **Structured `/llms.txt` generation**
   - _Observed gap_: `scripts/generate-llms.mjs` appends the 23 localized `llms.txt` links directly under the root Russian heading without separation or a factual entity block.
   - _Decision_: Add a concise factual summary block (brand, Antalya/Konyaaltı address, phone, WhatsApp, Russian-speaking craftsmen, warranty up to 24 months) derived strictly from the rendered homepage/config — no crawler directives, no unsupported claims — and place localized `llms.txt` links under `## Languages`.

7. **Sitemap source dependency tracking**
   - _Observed gap_: `scripts/generate-sitemap-dates.mjs` omits `src/components/HomeSeoSections.tsx` and `src/components/PopularTasks.tsx` from `routeSourceFiles["/"]` and `PopularTasks.tsx` from `routeSourceFiles["/services"]`.
   - _Decision_: Add those component paths so real git `<lastmod>` updates whenever scenarios, FAQ, or popular-task links change.

8. **Internal linking & semantic HTML**
   - _Decision_:
     - Add a compact services link column in `Footer.tsx` pointing to all 5 `/services/$category` pages.
     - Wrap footer address in `<address>` linking to `contact.googleMapsCid`.
     - Add one contextual `<Link to="/services/$category">` inside each of the 3 `AntalyaScenarios` cards on the homepage.
     - Add a semantic `<table>` on `/services` comparing cosmetic renovation, major renovation, and single household handyman jobs across scope, utilities, materials, estimate inputs, and warranty (strictly reusing existing verified copy).

9. **Skill-by-skill audit provenance note**
   - _Code-auditable skills completed_: `meta-tags-optimizer` / `serp-markup-builder`, `schema-markup-generator` / `serp-markup-builder`, `geo-content-optimizer`, `seo-content-writer` / `content-writer`, `on-page-seo-auditor` / `on-page-seo-checker`, `technical-seo-checker`, `internal-linking-optimizer` / `site-structure-optimizer`, `page-play-builder` (local mode), `entity-optimizer` / `entity-registry`.
   - _Live-data / external-runtime skills flagged `Unknown` / `NOT_SCORED` (zero fabricated metrics)_: `keyword-research`, `competitor-analysis`, `serp-analysis`, `content-gap-analysis`, `content-quality-auditor` (CORE-EEAT 80-item gate), `domain-authority-auditor` (CITE 40-item gate), `offsite-signal-analyzer` (`backlinks` + `ai-referrals`), `rank-tracker`, `performance-monitor` (`report` + `alert`), and `memory-management`.

## Risks / Trade-offs

- **[Risk] Tightening 193 titles across 24 locales may accidentally drop a valuable trade keyword** → Keep the highest-intent primary trade + Antalya city name front-loaded before the `— Brand` separator; review `ru`, `tr`, and `en` manually before shipping.
- **[Risk] Footer adding 5 service links increases mobile footer height** → Use a compact column/grid matching existing `.footer-links` styling and verify narrow viewport layout.
- **[Risk] Expanding FAQ answers to 40–60 words adds translation effort across 24 locales** → Reuse verified terms (districts, estimate inputs, wholesale materials, cash/cashless payment, up to 24-month warranty) cleanly without stuffing.
- **[Risk] Changing `contact.googleMaps` visible links to `googleMapsCid` changes the raw URL format** → Keep `contact.googleMaps` available if needed externally, verify `https://www.google.com/maps?cid=13455211009433378057` resolves to the exact GBP listing in production before removing the short link.
- **[Risk] Norwegian locale uses `no` in URLs/`hreflang`/`<html lang>` while JSON-LD uses `nb` and `og:locale` uses `nb_NO`** → Documented as intentional per `seo-locale-codes` (URL prefix stays `/no`), no breaking URL migration proposed.

## Open Questions

- **Founder/team bio & warranty terms**: Supply factual owner/lead-craftsman details and written warranty scope/exclusions if desired for `/about` E-E-A-T upgrades.
- **Deferred third-party profiles & services (not yet available)**:
  - Maps & local citation directories (only Google Maps exists today): Yandex Maps, 2GIS, Apple Maps, Bing Places, Facebook. Add to `sameAs` and footer/contact once created and verified against canonical NAP (`Liman, 8. Sk. 2A, 07130 Konyaaltı/Antalya, Türkiye`, `+90 (531) 4577870`).
  - Analytics, indexing & authority tools: Google Search Console, Yandex Webmaster, GA4 (including AI-referral tracking), IndexNow key/push for Bing & Yandex, backlink CSV exports, and named Antalya peer competitors to complete CITE/CORE-EEAT/SERP scoring.
