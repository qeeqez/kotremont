<div align="center">
  <a href="https://kotremont.com">
    <img src="public/logo.svg" alt="Kotremont logo" width="120" height="90" />
  </a>
  <h1>Kotremont</h1>
  <p>
    Renovation, construction, and handyman services in Antalya, Türkiye — official website in 24 languages.
  </p>
  <p>
    <a href="https://kotremont.com"><strong>kotremont.com</strong></a>
    &nbsp;·&nbsp;
    <a href="#getting-started">Getting Started</a>
    &nbsp;·&nbsp;
    <a href="#commands--scripts">Commands</a>
    &nbsp;·&nbsp;
    <a href="#architecture--deployment">Architecture</a>
    &nbsp;·&nbsp;
    <a href="LICENSE">MIT License</a>
  </p>
</div>

---

## Overview

This repository contains the source code for **[https://kotremont.com](https://kotremont.com)** — the official website of **Kotremont** in Antalya, Türkiye. It is prerendered at build time with client-side SPA navigation, translated into **24 languages**, and deployed to **Cloudflare Workers Static Assets** with automated SEO, structured data, and Markdown/`llms.txt` endpoints.

The project is public and licensed under the [MIT License](LICENSE) — feel free to explore the architecture, borrow patterns, or fork and adapt the codebase for your own site.

## Highlights

- **Static-First TanStack Start + SPA Hydration**: Every page is prerendered to static HTML at build time (`src/server.ts` runs only as the build-time prerender worker; no runtime server ships to production) and hydrates into a client-side router with intent preloading (`defaultPreload: "intent"`).
- **24-Locale URL-Based i18n (`@inlang/paraglide-js`)**: Russian (`ru`) is served at `/` and 23 additional locales live under `/{locale}/...` (including RTL support for `ar` and `fa`). The URL is the sole source of truth (`strategy: ["url", "baseLocale"]`) with zero cookie or `Accept-Language` redirects.
- **Per-Locale Client Bundle Splitting**: A custom Vite plugin (`splitClientLocaleMessages` in `vite.config.ts`) replaces Paraglide's barrel with dynamic per-locale imports, `src/client.tsx` loads only the active locale chunk before hydrating, and `scripts/optimize-static-html.mjs` injects `<link rel="modulepreload" fetchPriority="low">` for that locale's chunk.
- **Pure Custom CSS + Inlined Critical Styles**: No CSS utility runtime (`src/index.css`). At build time, `optimizeStaticHtml` inlines the built stylesheet directly into each prerendered HTML `<head>` to eliminate render-blocking CSS requests.
- **Automated SEO, Sitemaps, Social Cards & Markdown**:
  - Per-route `<lastmod>` dates derived from git history (`scripts/generate-sitemap-dates.mjs`), emitted as a root `/sitemap.xml` index and per-locale `/sitemap-{locale}.xml` files.
  - Localized `manifest.json` per locale, `JSON-LD` (`HomeAndConstructionBusiness`, `WebSite`, `Service`, `BreadcrumbList`), and per-page `1200×630` localized Open Graph PNGs generated at build time via `src/routes/og/$.ts` (`takumi-js` WASM + `@fontsource-variable/*`).
  - Static `.md` alternates for every canonical HTML page (`<link rel="alternate" type="text/markdown">`) plus `/llms.txt` and `/llms-full.txt` per locale (`scripts/generate-llms.mjs`).
  - Static edge `public/404.html` that localizes itself client-side from the URL prefix (`scripts/generate-fallback-404.mjs`).
- **Vite+ Unified Toolchain (`vp`)**: Powered by [`vite-plus`](package.json) (`vp dev`, `vp build`, `vp preview`, `vp check`, `vp fmt`, `vp lint`, `vp test`) alongside **TypeScript 7**, **React 19** (React Compiler enabled), **Node.js 26**, and **Bun** (`bun@1.5.0`).
- **Source Maps & Strict Quality Guardrails**: Client source maps (`sourcemap: true`) ship for production debugging and Lighthouse audits; automated scripts enforce complete translation coverage and forbid hardcoded UI copy.

## Tech Stack

| Layer                | Technology                                                                                     |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| Framework & Routing  | React 19 (React Compiler) · TanStack Start · TanStack Router                                   |
| Build & Toolchain    | [Vite+](vite.config.ts) (`vp` / `vite-plus`) · TypeScript 7 · Node.js 26 · Bun (`1.5.0`)       |
| Internationalization | [Inlang Paraglide JS](project.inlang/settings.json) · Inlang CLI                               |
| Hosting & Edge       | [Cloudflare Workers Static Assets](cloudflare.config.ts) (`@cloudflare/vite-plugin` v2 + `cf`) |
| Icons & SVG          | `lucide-react` · `vite-plugin-react-rich-svg` (`svgo`)                                         |
| Spec & Git Hooks     | [OpenSpec](openspec/) (`@fission-ai/openspec`) · [Lefthook](lefthook.yml)                      |

## Routes & Supported Locales

### Public Pages

| Route                 | Description                                                                                                        |
| --------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `/`                   | Homepage: overview, repair scopes (`#cosmetic-repair`, `#capital-repair`), featured services, and featured reviews |
| `/services`           | Full catalog of all five service categories                                                                        |
| `/services/$category` | Detailed category pages (`interior`, `exterior`, `fabrication`, `handyman`, `odor-removal`)                        |
| `/about`              | Company details, working terms, warranty, and Antalya service area                                                 |
| `/reviews`            | Customer review gallery with accessible screenshot dialog viewer                                                   |
| `/contact`            | Direct phone, WhatsApp, Telegram, Instagram, Google Maps links, and inquiry checklist                              |

Non-HTML & edge routes generated/served alongside the pages:

- `/sitemap.xml` and `/sitemap-{locale}.xml` (canonical URLs + `hreflang` alternates + git `<lastmod>`)
- `/manifest.json` and `/{locale}/manifest.json`
- `/og/{page}.png` and `/{locale}/og/{page}.png` (240 per-page, per-locale `1200×630` Open Graph PNGs)
- `/{page}.md`, `/llms.txt`, `/llms-full.txt`, and `/{locale}/llms*.txt`
- `/404.html` (edge 404 fallback) and `/blog` `308` redirects in [`public/_redirects`](public/_redirects)

### Locales (`24`)

Defined in [`project.inlang/settings.json`](project.inlang/settings.json):

- **Base locale (unprefixed `/`)**: `ru`
- **Localized prefixes (`/{locale}/...`)**: `tr`, `en`, `uk`, `kk`, `ky`, `hy`, `az`, `uz`, `tg`, `ar` (RTL), `fa` (RTL), `de`, `be`, `ka`, `tk`, `lt`, `no`, `sv`, `da`, `fi`, `nl`, `pl`, `zh`

## Getting Started

### Prerequisites

- **Node.js** (`26` pinned in `.node-version`)
- **Bun** (`1.5.0` declared in `packageManager`)
- **Vite+ CLI (`vp`)** installed globally (Cloudflare Workers Builds includes it; `vite-plus` is also a project dev dependency)

### Install & Run Locally

```bash
git clone https://github.com/qeeqez/kotremont.git
cd kotremont
vp install --frozen-lockfile
```

Start the local dev server with Vite+ (`http://localhost:3000`):

```bash
vp dev
```

Build the full static site (generates sitemap git dates, compiles Paraglide + client/SSR bundles, prerenders all localized routes, generates `.md` / `llms*.txt`, and inlines CSS + locale `modulepreload`):

```bash
vp run build
# or run Vite directly (uses existing src/lib/sitemap-dates.ts):
vp build
```

Preview the built static output locally:

```bash
vp preview
```

## Commands & Scripts

### Vite+ (`vp`) Commands

This repository uses the unified **Vite+ (`vp`)** toolchain for development, formatting, linting, type-checking, and tests:

| Command                     | Purpose                                                                                              |
| --------------------------- | ---------------------------------------------------------------------------------------------------- |
| `vp dev`                    | Start development server on port `3000`                                                              |
| `vp build`                  | Build client + prerender worker and emit static assets                                               |
| `vp preview`                | Preview the production build locally                                                                 |
| `vp check`                  | Run formatting, linting (type-aware `oxlint`), and TypeScript checks                                 |
| `vp fmt` / `vp fmt --write` | Check or write formatting across code, CSS, JSON, Markdown, and YAML                                 |
| `vp lint`                   | Run type-aware linting with `react`, `react-perf`, `typescript`, `jsx-a11y`, and `vite-plus` plugins |
| `vp test`                   | Run Vitest suite via Vite+ (`vitest.config.ts`)                                                      |
| `vpr <script>`              | Vite+ shorthand for `vp run <script>` to run scripts defined in `package.json`                       |
| `vpx <file\|pkg>`           | Run a local script file (JS/TS) or package binary with Vite+                                         |

### `package.json` Scripts

Run with `vpr <script>`:

| Script                   | Description                                                                                                                                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `dev`                    | Runs `vp dev`                                                                                                                                                                                         |
| `build`                  | Runs `vpr generate:sitemap-dates && vp build` (updates `src/lib/sitemap-dates.ts` from git history, then builds static assets)                                                                        |
| `preview`                | Runs `vp preview`                                                                                                                                                                                     |
| `deploy`                 | Builds and deploys static assets to Cloudflare via `vp run build && vp exec cf deploy --prebuilt`                                                                                                     |
| `check:i18n`             | Validates Inlang project and message catalogs (`inlang check --project ./project.inlang`)                                                                                                             |
| `check:i18n:coverage`    | Runs `vpx scripts/check-paraglide-coverage.mjs` — verifies zero hardcoded copy/Cyrillic in `src/` or `public/` and 100% key usage matching `messages/ru.json`                                         |
| `check:locales`          | Runs `vpx scripts/check-locales.mjs` — verifies all 24 locales stay synced across `project.inlang/settings.json`, `messages/*.json`, SEO maps, footer switcher, OG config, sitemaps, and `_redirects` |
| `generate:fallback-404`  | Runs `vpx scripts/generate-fallback-404.mjs` — regenerates `public/404.html` from `messages/*.json`                                                                                                   |
| `generate:sitemap-dates` | Runs `vpx scripts/generate-sitemap-dates.mjs` — updates `src/lib/sitemap-dates.ts` with git commit dates per route and locale                                                                         |

## Project Structure

```text
kotremont/
├── messages/                 # Paraglide translation catalogs (24 locales, ru base)
├── openspec/                 # Spec-driven change proposals & main capability specs
│   ├── specs/                # company-website, site-markdown, site-seo, sitemap specs
│   └── changes/              # Active & archived OpenSpec changes
├── project.inlang/           # Inlang project settings & locale list
├── public/                   # Static media, icons, robots.txt, _headers, _redirects, 404.html
│   ├── reviews/              # Customer review screenshots (.avif / .webp)
│   └── services-media/       # Service category & work-group illustrations (.avif / .webp)
├── scripts/                  # Build optimization, llms.txt/Markdown, 404, sitemap, and i18n check scripts
├── src/
│   ├── assets/               # SVG icons imported as React components
│   ├── components/           # Layout, navigation, directory, review gallery, contact actions
│   ├── config/               # Business contact info, service catalog, navigation, identifiers
│   ├── lib/                  # SEO metadata, JSON-LD builders, canonical host, sitemap helpers
│   ├── paraglide/            # Generated Paraglide runtime & messages (gitignored)
│   ├── routes/               # TanStack Router file-based routes, sitemaps, and manifests
│   ├── client.tsx            # Client hydration (loads active locale chunk first)
│   ├── index.css             # Custom stylesheet (inlined into static HTML at build)
│   ├── router.tsx            # TanStack Router config & URL locale rewriting
│   └── server.ts             # Build-time prerender worker entry (redirects, Paraglide, headers)
├── AGENTS.md                 # Repository OpenSpec development workflow instructions
├── cloudflare.config.ts      # Static Cloudflare Workers Assets configuration (no runtime worker)
├── lefthook.yml              # Git pre-commit (vp check/fmt) and pre-push (vp test/check:locales) hooks
├── package.json
├── tsconfig.json
├── vite.config.ts            # Vite+, TanStack Start, Paraglide, locale splitting, post-build hooks
└── vitest.config.ts
```

## Development Workflow

### OpenSpec (`AGENTS.md`)

This repository follows a spec-driven workflow using **OpenSpec** (`@fission-ai/openspec`):

1. Inspect active changes and main specs before editing:
   ```bash
   openspec list --json
   openspec list --specs
   ```
2. Create or continue a change in `openspec/changes/<change-name>/` (`proposal.md`, spec deltas or `skip_specs: true` for non-behavioral changes, optional `design.md`, and `tasks.md`).
3. Implement tasks, keep checkboxes current, verify with `openspec validate --specs`, and archive finished changes into `openspec/changes/archive/`.

### Git Hooks & Quality Checks

[`lefthook.yml`](lefthook.yml) configures automatic hooks via `vp install` (`prepare` script):

- **Pre-commit**: `vp check --fix` on staged JS/TS files and `vp fmt --write` on staged JSON/Markdown/YAML/CSS files.
- **Pre-push**: `vp test related` and `vpr check:locales`.

Full validation before opening a PR:

```bash
vp check
vpr check:locales
vpr check:i18n
vpr check:i18n:coverage
openspec validate --specs
vp run build
```

## Architecture & Deployment

- **Cloudflare Workers Static Assets**: [`cloudflare.config.ts`](cloudflare.config.ts) intentionally omits a runtime `entrypoint`, so `vp exec cf deploy --prebuilt` publishes purely static assets from `.cloudflare/output/v1/workers/default/assets` to `kotremont.com`.
- **Cloudflare Workers Builds**: set the **Build command** to `vp run build` and the **Deploy command** to `vp exec cf deploy --prebuilt`. Workers Builds includes the global `vp` CLI and installs dependencies with Bun from `packageManager`.
- **Edge Rules**: Caching headers (immutable 1-year caching for media and `/assets/*`, short revalidating TTL + `X-Robots-Tag: noindex, follow` for `llms*.txt` and `*.md`, and security headers) live in [`public/_headers`](public/_headers); retired `/blog` `308` redirects live in [`public/_redirects`](public/_redirects).

## Reusing This Project

Because the codebase is MIT-licensed, you can adapt it as a template for your own local service or multilingual static site:

1. Replace business identity, phone numbers, social links, and address in [`src/config/content.ts`](src/config/content.ts) and [`src/lib/seo-structured.ts`](src/lib/seo-structured.ts).
2. Update the production domain in [`cloudflare.config.ts`](cloudflare.config.ts), [`src/lib/seo.ts`](src/lib/seo.ts), [`scripts/generate-llms.mjs`](scripts/generate-llms.mjs), and [`public/robots.txt`](public/robots.txt).
3. Update service categories, copy, and customer assets in [`src/config/`](src/config/), [`messages/`](messages/), and [`public/`](public/) (`logo.svg`, favicons, reviews, and media).
4. Adjust supported locales in [`project.inlang/settings.json`](project.inlang/settings.json), then run `vpr check:locales`, `vpr check:i18n:coverage`, and `vpr generate:fallback-404`.

## Author

- **Max Sosnovsky** — [qeeqez@gmail.com](mailto:qeeqez@gmail.com)
- Live Website: [https://kotremont.com](https://kotremont.com)

## License

Licensed under the [MIT License](LICENSE).
