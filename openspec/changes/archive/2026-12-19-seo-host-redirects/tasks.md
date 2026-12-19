## 1. Host canonicalization

- [x] 1.1 Bind `www.kotremont.com` as a custom domain in `wrangler.jsonc` without changing existing routes.
- [x] 1.2 Add a pure `getCanonicalRedirectUrl` helper plus Worker wiring in `src/server.ts`: 301 www→apex and http→https for production hosts only, preserving path and query; stamp safe security headers on Worker responses.
- [x] 1.3 Unit-check the helper (www, http, query preservation, localhost/workers.dev untouched) with a runnable script.
- [x] 1.4 (Manual, dashboard) Create a Cloudflare Redirect Rule `www.kotremont.com/* → https://kotremont.com/:splat 301` — confirmed existing in Cloudflare (`https://www.kotremont.com/* → https://kotremont.com/${1}`, 301 + preserve query string; proxied `AAAA 100::` placeholder keeps edge routing active).

## 2. Static headers

- [x] 2.1 Author `public/_headers`: immutable year-long cache for `/og-image-*`, `/icon-*`, `/reviews/*`, `/services-media/*`, hashed `/assets/*`; short cache plus explicit content types for `/sitemap*.xml`, `/manifest.json`, `/llms.txt` (root and locale variants); global safe security headers, no CSP.
- [x] 2.2 Build and confirm `dist/client/_headers` is emitted with the intended content; verify at runtime via `wrangler dev` that all 14 rules parse and the immutable/security headers are served.

## 3. Locale-preserving `/blog` redirect

- [x] 3.1 Make `src/routes/blog.tsx` redirect via `href: localizeHref("/", {locale: getLocale()})` with status 308 (covers in-app client-side navigation; verified `/ → /`, `tr → /tr/`).
- [x] 3.2 Replace the locale-blind `/blog` rules in `public/_redirects` with explicit per-locale 308 rules (`/xx/blog → /xx/`, both slash variants) — the edge source of truth for direct hits in this asset-only deployment. 308 (not 410) keeps consolidating inbound link equity to the locale home.
- [x] 3.3 Build and verify: no `/blog` in any sitemap or as a static file, no internal `/blog` links in prerendered HTML, edge rules return 308 `/blog → /` and `/tr/blog → /tr/` with query preserved.
