# Design

## Context

See `proposal.md` for motivation. The site is a 24-locale static-prerendered TanStack Start app deployed to Cloudflare Workers Static Assets (`htmlHandling: "drop-trailing-slash"`, no production Worker entrypoint).

## Goals / Non-Goals

**Goals:**

- Eliminate all redirect chains, 404 redirects, dropped OG tags, and indexable Markdown duplicates.
- Bring structured data, locale codes, OG images, favicon, and sitemap `<lastmod>` into strict compliance with Google Search Central (Dec 2026) and GEO/AEO best practices.
- Strengthen Antalya, Türkiye geographic exclusivity across all 24 languages without dropping any search-indexed language.
- Deepen factual buyer Q&As and entity quick-facts without fabricating unverified business claims.

**Non-Goals:**

- Adding unapproved project case studies or invented pricing/hours/ratings.
- Introducing a production SSR Worker for redirects (host canonicalization `www → apex` belongs in Cloudflare DNS + Redirect Rules).

## Decisions

1. **Direct JSX `<meta property="og:locale:alternate">` in `__root.tsx`:** TanStack Router's `headContentUtils.tsx` deduplicates `head().meta` by `m.name ?? m.property`, silently dropping 22 of 23 alternates. Rendering `og:locale:alternate` meta elements directly inside `<head>` in `RootDocument` (omitted when notFound / or computed from `getOgLocaleAlternates()`) emits all 23 tags reliably during SSR prerendering.
2. **Non-trailing-slash helper for all internal locale links:** Wrap `localizeHref` with a shared `normalizeLocalizedHref` helper stripping trailing slashes for non-root paths so `Footer.tsx`, `blog.tsx`, and `manifest[.]json.ts` match `cloudflare.config.ts` (`drop-trailing-slash`) with zero 307s.
3. **Language-only BCP-47 `inLanguage` tags:** Replace country-qualified `fi-FI`, `de-DE`, `ar-AR`, `tk-TR`, `no-NO` with language-only BCP-47 codes (`fi`, `de`, `ar`, `tk`, `nb`, etc.) so structured data never implies foreign-country service targeting while remaining 100% valid BCP-47.
4. **Homepage-only `WebSite` JSON-LD & single PNG `ImageObject` logo:** Move `WebSite` to `src/routes/index.tsx` (emitted only when `getLocale() === baseLocale`) with `name: "Кот Ремонт"` and `alternateName: ["Kot Remont", "KotRemont"]`, matching Google's domain-level Site Names rule. Keep `HomeAndConstructionBusiness` on `__root.tsx` with a single `ImageObject` logo (`icon.png`), real service photography (`renovation-hero.webp`), `availableLanguage: ["Russian"]`, Antalya Province `areaServed`, Antalya `geo`, and `hasOfferCatalog`.
5. **Build-time git `<lastmod>` map:** Generate a deterministic `src/lib/sitemap-dates.generated.ts` (or compute in `vite.config.ts` / `scripts/generate-sitemap-dates.mjs` before build) mapping `(route, locale)` to `YYYY-MM-DD` from `git log -1 --format=%cs`. Fallback cleanly to omitting `<lastmod>` if git history is missing.
6. **`X-Robots-Tag: noindex, follow` for Markdown & `llms*.txt`:** Keeps `/llms.txt`, `/llms-full.txt`, and `*.md` fully open in `robots.txt` and linked via `<link rel="alternate" type="text/markdown">` for AI agents/tools, while preventing Google Search from indexing raw `.md` copies alongside HTML.
7. **Deterministic localized OG images (`scripts/generate-og-images.mjs`):** Render 24 distinct 1200×630 PNGs via `rsvg-convert` from localized SVGs using each locale's `brand_name`, hero title, and `brand_city, brand_country` (with RTL text layout for `ar`/`fa` and system fonts covering Latin, Cyrillic, Arabic/Persian, Armenian, Georgian, and CJK).

## Risks / Trade-offs

- [Font coverage across 24 scripts in OG PNGs] → Use macOS/standard font stacks with verified rendering for Cyrillic, Arabic, Persian, Armenian, Georgian, and CJK, and inspect generated PNGs before finishing.
- [Shallow git clones on CI for `<lastmod>`] → If `git log` returns a single commit or fails, keep graceful omission fallback and document `fetch-depth: 0` in the handoff guide.
- [Expanded message catalogs across 24 locales] → Run `bun run check:locales`, `bun run check:i18n`, `bun run check:i18n:coverage`, `bunx tsc --noEmit`, `bunx vp lint`, and `bun run build` to guarantee parity across all 24 JSON files.
