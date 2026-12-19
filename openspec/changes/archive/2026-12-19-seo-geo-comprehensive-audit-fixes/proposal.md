# Proposal

## Why

A full audit of `kotremont.com` against every skill in `aaron-he-zhu/seo-geo-claude-skills` (and its active successor `aaron-he-zhu/aaron-marketing-skills`, 16 SEO/GEO skills plus `entity-registry` and `memory-management`) shows strong foundational technical SEO (SSR prerendering, 24-locale hreflang/canonicals, per-page OG images, inline CSS, AVIF/WebP, `llms.txt`, real git sitemap dates), but uncovered concrete defects and high-value gaps across meta title lengths, LCP image prioritization, structured data completeness/consistency, AI crawler policy, `llms.txt` structure, internal linking, GEO answer readiness, sitemap date tracking, and review image accessibility.

## What Changes

- **On-page & metadata (`site-seo`, 24 locales)**:
  - Shorten SEO `<title>` strings exceeding 60 characters (currently **193 / 240** titles across the 24 locales, up to 87 chars in `hy.service_fabrication_search`, 76 in `ru`, 75 in `en`) to target 50–60 characters without losing primary trade + Antalya intent.
  - Enrich short meta descriptions under 120 characters where appropriate (26 / 240, e.g. `tr.service_fabrication_description` at 107 chars, `en.seo_contact_description` at 117 chars, and short `ar`/`fa` entries — keeping all descriptions `<= 160` chars and natural for `zh`).
  - Add `max-image-preview:large,max-snippet:-1` to the default indexable `robots` meta directive in `src/routes/__root.tsx` (while keeping 404 routes `noindex,nofollow`).
  - Make review screenshot `alt` text describe the image as a client review screenshot (including the review subject) instead of bare subject labels.
- **Technical SEO, CWV & crawler policy (`site-seo`, `sitemap`)**:
  - Add `fetchPriority="high"` and a matching `<link rel="preload" as="image">` for the above-the-fold service-detail hero illustration in `src/routes/services_.$category.tsx` (closing a gap against the existing `site-seo` requirement).
  - Add an explicit AI-crawler policy section to `public/robots.txt` covering search/retrieval bots (`OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `ChatGPT-User`, `Claude-User`, `Googlebot`, `Bingbot`, `YandexBot`) and training bots (`GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`) — defaulting to documented open discovery unless the owner requests a split policy.
  - Add safe `Permissions-Policy: camera=(), microphone=(), geolocation=()` header in `public/_headers` and `src/server.ts`.
  - Track `src/components/HomeSeoSections.tsx` and `src/components/PopularTasks.tsx` in `scripts/generate-sitemap-dates.mjs` so sitemap `<lastmod>` dates update when FAQ, scenarios, or popular task links change.
  - Align the outdated `site-seo` thumbnail `sizes` requirement wording (`84px`–`156px`) with the actual responsive 6-column desktop / compact mobile grid implemented in `ServiceDirectory.tsx` and `src/index.css`.
- **Structured data & entity consistency (`site-seo`)**:
  - Update `contactPoint.availableLanguage` in `HomeAndConstructionBusiness` JSON-LD to `["Russian", "English", "Turkish"]` (owner-confirmed spoken languages; CIS languages understood and European languages handled via translator).
  - Add `name` and real `image` URLs to `Service` JSON-LD on `/services/$category`.
  - Normalize `getAntalyaAreaServed()` so districts (`Konyaaltı`, `Muratpaşa`, `Kepez`, `Döşemealtı`, `Kemer`) and neighborhoods (`Liman`, `Hurma`, `Sarısu`, `Gürsu`, `Altınkum`, `Uncalı`, `Lara`, `Şirinyalı`, `Güzeloba`, `Kundu`) use consistent `containedInPlace` naming (`Antalya Province`) and accurate Schema.org types (`AdministrativeArea` / `Place`).
  - Emit page-level `WebPage` subtypes with `inLanguage` and `mainEntity: {"@id": businessId}` (`AboutPage` on `/about`, `ContactPage` on `/contact`, `CollectionPage` + `ItemList` of the 5 services on `/services`, `CollectionPage` on `/reviews`).
  - Standardize visible Google Maps links to `contact.googleMapsCid` (eliminating `maps.app.goo.gl` redirect hops) or keep one documented canonical GBP URL across visible UI and JSON-LD.
- **Internal linking, semantic HTML & GEO readiness (`company-website`, `site-markdown`)**:
  - Add direct links to the 5 `/services/$category` pages in the shared footer so every page distributes internal link equity and anchor text to the core service hubs.
  - Wrap the footer address in a semantic `<address>` element linked to the canonical Google Maps business profile.
  - Add contextual links from the 3 homepage `AntalyaScenarios` cards to their matching `/services/$category` pages.
  - Add a compact, factual scope comparison table (`<table>`) on `/services` (cosmetic vs. major vs. single-task handyman) to improve scannability and AI-answer extraction without inventing prices or timelines.
  - Expand homepage FAQ answers (currently 18–36 words in RU/EN) to standalone 40–60 word direct answers strictly grounded in verified company facts.
  - Update `scripts/generate-llms.mjs` so `/llms.txt` separates root-locale pages from a dedicated `## Languages` section and includes a concise factual business/NAP/service-area summary block in the header blockquote without adding crawler directives or unsupported promises.
- **Out of scope / owner-gated follow-ups (documented in `design.md` and `tasks.md`, not fabricated here)**:
  - Real project portfolio/case studies (already tracked in `openspec/changes/publish-real-renovation-projects`).
  - District/neighborhood landing pages (deferred until unique area-specific facts/photos exist to avoid doorway/thin-page risk).
  - Named founder/craftsman bio, opening hours, pricing ranges, or ratings (require owner confirmation and verified facts).
  - External third-party listings and analytics services (not yet created/available — tracked for later): Yandex Maps, 2GIS, Apple Maps, Bing Places, Facebook, Google Search Console, Yandex Webmaster, GA4, IndexNow, backlink/AI-referral exports, and peer-cohort CITE/CORE-EEAT scoring.

## Capabilities

### New Capabilities

None — all changes strengthen the existing `site-seo`, `site-markdown`, `sitemap`, and `company-website` capabilities.

### Modified Capabilities

- `site-seo`: Enforce `<=60` char search title targets (or tightened per-locale SERP bounds), `max-image-preview:large,max-snippet:-1` robots directive, explicit AI-crawler policy in `robots.txt`, `Permissions-Policy` security header, `ServiceIllustration` hero preload/`fetchPriority="high"`, descriptive review screenshot alts, enriched truthful JSON-LD (`Service.name`/`image`, normalized `areaServed`, `AboutPage`/`ContactPage`/`CollectionPage`/`ItemList`, canonical GBP URL), and align the `ServiceDirectory` thumbnail `sizes` wording with the responsive layout.
- `site-markdown`: Structure `/llms.txt` with a concise factual company summary and separate `## Languages` section for localized index links.
- `sitemap`: Track `HomeSeoSections.tsx` and `PopularTasks.tsx` in `generate-sitemap-dates.mjs` so `<lastmod>` reflects edits to homepage scenarios, FAQs, and popular tasks.
- `company-website`: Add footer service-category links and semantic `<address>` linking to Google Maps, contextual links from homepage scenarios to service pages, a factual scope comparison table on `/services`, and GEO-ready standalone homepage FAQ answers grounded strictly in verified company facts.

## Impact

- Affected code: `public/robots.txt`, `public/_headers`, `src/server.ts`, `src/routes/__root.tsx`, `src/routes/services.tsx`, `src/routes/services_.$category.tsx`, `src/routes/about.tsx`, `src/routes/contact.tsx`, `src/routes/reviews.tsx`, `src/components/layout/Footer.tsx`, `src/components/HomeSeoSections.tsx`, `src/config/reviews.ts`, `src/lib/seo-structured.ts`, `scripts/generate-llms.mjs`, `scripts/generate-sitemap-dates.mjs`, `scripts/check-locales.mjs`, and `messages/*.json` (24 locales).
- Preserves existing strict constraints: zero fabricated ratings/hours/prices/team size, truthful owner-confirmed `availableLanguage: ["Russian", "English", "Turkish"]`, real git `<lastmod>` dates, `<=160` char meta descriptions, `X-Robots-Tag: noindex, follow` on Markdown/llms files, and no static CSP that breaks inline scripts.
