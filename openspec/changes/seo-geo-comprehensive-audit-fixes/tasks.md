# Tasks

## 1. Technical SEO, CWV & Crawler Policy

- [ ] 1.1 Update `public/robots.txt` with explicit default-open allow rules for all search, AI retrieval, and AI training crawlers (`OAI-SearchBot`, `ChatGPT-User`, `Claude-SearchBot`, `Claude-User`, `PerplexityBot`, `Perplexity-User`, `GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`, `Googlebot`, `Bingbot`, `YandexBot`, plus `User-agent: * / Allow: /`) while keeping `Sitemap: https://kotremont.com/sitemap.xml`, and verify syntax.
- [ ] 1.2 Add `Permissions-Policy: camera=(), microphone=(), geolocation=()` to `public/_headers` and `src/server.ts`, and verify built/served headers contain it alongside existing security headers without breaking inline scripts.
- [ ] 1.3 Update `src/routes/__root.tsx` default robots meta to `index,follow,max-image-preview:large,max-snippet:-1` (keeping 404 routes `noindex,nofollow`), and verify prerendered HTML output on both indexable and 404 pages.
- [ ] 1.4 Update `src/routes/services_.$category.tsx` so the hero `ServiceIllustration` receives `fetchPriority="high"` and the route `head()` emits a matching AVIF `<link rel="preload" as="image" imageSrcSet=... imageSizes=... fetchPriority="high">`, while below-the-fold work-group images stay `loading="lazy"`, and verify prerendered service HTML.
- [ ] 1.5 Add `src/components/HomeSeoSections.tsx` and `src/components/PopularTasks.tsx` to `routeSourceFiles` in `scripts/generate-sitemap-dates.mjs` (for `/` and `/services` as applicable), regenerate `src/lib/sitemap-dates.ts` with `vpr generate:sitemap-dates`, and verify git dates update accurately.

## 2. Structured Data & Entity Consistency

- [ ] 2.1 Update `src/lib/seo-structured.ts` so `contactPoint.availableLanguage` is `["Russian", "English", "Turkish"]` and `getServiceStructuredData()` adds `name` and real `image` URLs to each `Service` node; verify valid JSON-LD in prerendered pages.
- [ ] 2.2 Normalize `getAntalyaAreaServed()` in `src/lib/seo-structured.ts` so districts (`Konyaaltı`, `Muratpaşa`, `Kepez`, `Döşemealtı`, `Kemer`) use `AdministrativeArea` and neighborhoods use `Place`, all with consistent `containedInPlace` naming (`Antalya Province`), and verify serialized JSON-LD.
- [ ] 2.3 Add page-level WebPage subtype JSON-LD helpers (`AboutPage`, `ContactPage`, `CollectionPage` + `ItemList` of the 5 services on `/services`, `CollectionPage` on `/reviews`) with `inLanguage` and `mainEntity: {"@id": businessId}` and wire them into `src/routes/about.tsx`, `src/routes/contact.tsx`, `src/routes/services.tsx`, and `src/routes/reviews.tsx`; verify prerendered scripts match visible content with no duplicate `@id` conflicts.
- [ ] 2.4 Standardize visible Google Maps links in `src/components/layout/Footer.tsx`, `src/routes/about.tsx`, and `src/routes/contact.tsx` to use the canonical `contact.googleMapsCid` URL (confirming live resolution first) to avoid `maps.app.goo.gl` redirect hops, and verify rendered `href` attributes.

## 3. On-Page Metadata, Alts & Localization (24 Locales)

- [ ] 3.1 Shorten the 193 SEO `<title>` strings exceeding 60 characters across `messages/*.json` (prioritizing primary trade + Antalya front-loading before `— Brand`) so every locale stays within 60 characters, and add a title-length check in `scripts/check-locales.mjs`; verify with `vpr check:locales`.
- [ ] 3.2 Enrich under-120-character meta descriptions where appropriate across `messages/*.json` (e.g. `tr.service_fabrication_description`, `en.seo_contact_description`, short `ar`/`fa` entries) keeping every description `<=160` characters and natural for `zh`; verify with `vpr check:locales`, `vpr check:i18n`, and `vpr check:i18n:coverage`.
- [ ] 3.3 Add a parameterized `review_image_alt_with_subject` message key across all 24 locales describing the image as a client review screenshot with the subject, update `src/config/reviews.ts` to use it, and verify rendered `alt` attributes on `/reviews`.
- [ ] 3.4 Expand homepage FAQ answers (`home_faq_a1`..`home_faq_a5`) in all 24 locales into concise standalone 40–60 word answers grounded strictly in verified company facts (no invented prices, hours, or ratings), and verify `FAQPage` JSON-LD matches visible text on prerendered homepages.

## 4. Internal Linking, Semantic HTML & `llms.txt`

- [ ] 4.1 Update `src/components/layout/Footer.tsx` to link directly to all 5 `/services/$category` pages and wrap `contact.address` in a semantic `<address>` element linked to `contact.googleMapsCid`, checking mobile and RTL layouts in `src/index.css` so no horizontal overflow occurs.
- [ ] 4.2 Update `src/components/HomeSeoSections.tsx` so each of the 3 `AntalyaScenarios` cards links contextually to its most relevant `/services/$category` page (reusing or adding localized link labels across all 24 locales), and verify links resolve without 404s.
- [ ] 4.3 Add a semantic `<table>` comparing cosmetic renovation, major renovation, and single household handyman jobs on `src/routes/services.tsx` using only verified scope, utility, materials, estimate, and warranty facts (all copy via Paraglide across 24 locales), and verify responsive table layout and RTL support.
- [ ] 4.4 Update `scripts/generate-llms.mjs` to include a concise factual business/NAP/service-area summary block in the root `/llms.txt` blockquote and group the 23 localized `llms.txt` links under a dedicated `## Languages` section (no crawler directives or unsupported promises), and verify generated `/llms.txt` and `/llms-full.txt` after build.

## 5. Verification

- [ ] 5.1 Run full repository checks: `vp check`, `vp test`, `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, `openspec validate --specs`, `openspec validate seo-geo-comprehensive-audit-fixes --strict`, and `vpr build`; confirm zero errors and inspect generated `.cloudflare/output/v1/workers/default/assets/{robots.txt,llms.txt,sitemap.xml}` and sample HTML heads across `ru`, `en`, `tr`, `ar`, and `zh`.

## Workflow follow-up

- Archive `seo-geo-comprehensive-audit-fixes` after implementation and verification so `openspec/specs/` stays in sync.
- Deferred third-party map profiles & directories (only Google Maps exists today): create and verify **Yandex Maps**, **2GIS**, **Apple Maps**, **Bing Places**, and **Facebook** profiles matching canonical NAP, then add them to `sameAs` and visible links.
- Deferred third-party tools & external services: connect **Google Search Console**, **Yandex Webmaster**, and **GA4** (with AI-referral tracking); deploy **IndexNow** push for Bing/Yandex; lock a peer cohort and supply backlink exports for CITE/CORE-EEAT scoring; monitor rank and AI-referral deltas over 7/14/28/56-day readback windows; and verify Cloudflare WAF/Bot Fight Mode rules do not override `robots.txt`.
- Keep real project portfolio pages in `openspec/changes/publish-real-renovation-projects` and defer district landing pages until unique area-specific proof exists.
- Optional future E-E-A-T update: add factual founder/team bio and written warranty terms on `/about` when supplied by owner.
