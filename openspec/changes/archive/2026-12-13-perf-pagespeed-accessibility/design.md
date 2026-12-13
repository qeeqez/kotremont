# Design

## Context

See `proposal.md` for PageSpeed Insights and accessibility findings. This is a static prerendered TanStack Start + React 19 site deployed to Cloudflare Workers Static Assets across 24 locales via Paraglide JS (`@inlang/paraglide-js`).

Currently:

- `paraglideVitePlugin` compiles with `virtual-modules`, embedding all 24 locale strings inside every `m.*()` function in the client bundle (`1.09 MB` raw / `389 KB` gzip).
- `src/routes/__root.tsx` imports `getBusinessStructuredData()` which calls `getServices()`, pulling `service-work-groups.ts` and route-specific service messages into the entry chunk.
- `src/routes/__root.tsx` links `index.css?url` externally (`31.6 KB` / `7.34 KB` gzip), blocking first paint.
- React 19 SSR auto-injects `<link rel="preload" as="image" href="/logo.svg">` ahead of the hero `<picture>`.

## Goals / Non-Goals

**Goals:**

- Reduce main client JS bundle size by loading only the active locale's translation module on the client while keeping SSR/prerendering synchronous across all 24 locales.
- Eliminate the render-blocking external CSS request on prerendered pages without breaking Vite dev HMR.
- Right-size hero, service-directory, and review-card images and prioritize the hero LCP image over the brand logo.
- Emit client `.js.map` source maps and fix missing cache headers + desktop header tab order / ARIA gaps.

**Non-Goals:**

- Rewriting the routing framework or removing client-side hydration (kept for SPA navigation, language modal, and review gallery progressive disclosure).
- Modifying Cloudflare dashboard settings (any 3rd-party/analytics scripts injected at the edge remain outside the repo).

## Decisions

### 1. Client-only per-locale message splitting (`outputStructure: "locale-modules"` + client shim)

- **Choice:** Use `paraglideVitePlugin({ outputStructure: "locale-modules" })` and add a Vite plugin scoped to the `client` environment (`resolveId` / `load` on `src/paraglide/messages/_index.js`) paired with `src/client.tsx` calling `await loadClientLocale(getLocale())` before `hydrateRoot`.
- **Why over `experimentalPerLocaleBuild`:** `@inlang/paraglide-js`'s `experimentalPerLocaleBuild` throws when a framework (`tanstackStart` / `@cloudflare/vite-plugin`) defines `builder.buildApp`. A `client`-environment shim works seamlessly with TanStack Start's prerender worker (`ssr` environment keeps synchronous all-locale `_index.js`) and lets Rolldown code-split `src/paraglide/messages/<locale>.js` into 24 separate chunks.
- **Preload:** Inject `<link rel="modulepreload">` for the page's active locale chunk into each prerendered HTML `<head>` post-build so hydration does not wait for a sequential `index-*.js` → `<locale>-*.js` waterfall.
- **Root bundle decoupling:** Extract `getServiceSummaries()` in `src/config/services.ts` for `seo-structured.ts`'s `getOfferCatalog` so `__root.tsx` does not pull `service-work-groups.ts` into the entry chunk.

### 2. Post-build CSS inlining into prerendered HTML

- **Choice:** Keep `<link rel="stylesheet" href={appCss}>` in `src/routes/__root.tsx` for dev HMR, and in `vite.config.ts`'s `buildApp.post` handler inline the built `assets/index-*.css` into `<style>...</style>` in every prerendered `.html` file (removing the render-blocking `<link>`).
- **Why over `index.css?inline` in `__root.tsx`:** Importing `?inline` in TSX embeds the CSS string inside the client JS bundle too; post-build HTML inlining adds 0 bytes to client JS.
- **CSS trim:** Replace `@import "tailwindcss"` + the single `mt-5` class in `src/routes/contact.tsx` with a focused base reset in `src/index.css` only if `@shadcn/lint` rules allow it; otherwise keep `@import "tailwindcss"` and inline the `~7.3 KB` gzipped CSS.

### 3. Inline Brand SVG + Responsive Image Variants

- **Choice:** Inline the `logo.svg` markup inside a `BrandMark` component in `Header.tsx` (reused in `Footer.tsx`) while keeping `public/logo.svg` in `public/` with immutable cache headers (`public/_headers`). Add a `hero` preload (`<link rel="preload" as="image" ...>`) or rely on `fetchPriority="high"` without `<link rel="preload" as="image" href="/logo.svg">` competing.
- **Image variants:**
  - Generate `720w` (`renovation-hero-medium.avif`/`.webp`) alongside `640w` and `1080w` so PSI mobile (`412px × 1.75 DPR ≈ 649px`) avoids fetching the `1080w` (`57 KB`) hero image.
  - Generate `180×135` (`-thumb.avif`/`.webp`) and `360×270` (`-small.avif`/`.webp`) `srcSet` + `sizes` for the 5 `ServiceDirectory` thumbnails rendered at `84px–156px`.
  - Generate `160×213` (`reviews/01..06-thumb.avif`/`.webp`) for the compact `34×44px` review card buttons while keeping full `1200×1600` images in the `<dialog>` preview.

### 4. Source maps and Accessibility

- Enable `build: { sourcemap: true, target: "es2022" }` in `vite.config.ts` (client environment).
- Reorder `.primary-nav` before `.header-contact` in `Header.tsx` so desktop DOM/tab order matches left-to-right visual order (`BrandLink` → nav → contact).
- Remove the overriding `aria-label` on the footer language switcher button (or include both label and active language name) and add `aria-labelledby="about-proof-title"` to `<aside className="dark-panel proof-panel">` in `about.tsx`.

## Risks / Trade-offs

- [Client locale chunk missing on hydration if `m.*()` is called at module top-level] → Verified all `m.*()` calls are inside functions/getters/components; `src/client.tsx` awaits `loadClientLocale(getLocale())` before `hydrateRoot`.
- [SPA navigation to a different locale prefix] → Language switcher links already use `<a href>` (full-document navigation), so the active locale never changes mid-SPA session.
- [Source map upload size] → Splitting Paraglide per locale keeps `index-*.js` and its `.js.map` compact.
