## Why

Two crawler-facing defects leak ranking signals and waste crawl budget:

1. `wrangler.jsonc` binds only the apex host. `www.kotremont.com` is unbound, so www requests are either unserved or served as duplicate content instead of consolidating on the canonical apex host (`https://kotremont.com`, matching `siteUrl` in `src/lib/seo.ts`). There is also no in-repo `http→https` enforcement and no `_headers` file, so immutable media is revalidated on every visit and security headers are absent.
2. The retired `/blog` path redirects to `/` with a 308 but drops the locale: `public/_redirects` maps `/blog → /` (static, locale-blind) while `src/routes/blog.tsx` duplicates the same redirect to `/`. A Russian crawler following `/tr/blog` (via locale URL rewriting) lands on the unprefixed `/` instead of `/tr/`, and two redirect sources can drift apart.

## What Changes

- Bind `www.kotremont.com` in `wrangler.jsonc` and canonicalize it (plus `http→https` for production hosts) to `https://kotremont.com`, preserving path and query — via a dashboard Redirect Rule at the edge (the only layer that can match hostnames in this asset-only deployment), with the same logic implemented and unit-tested in `src/server.ts` as fallback.
- Add `public/_headers` with long immutable cache for versioned-style media (`/og-image-*`, `/icon-*`, `/reviews/*`, `/services-media/*`, hashed `/assets/*`), short cache plus explicit content types for `/sitemap*.xml`, `/manifest.json`, `/llms.txt`, and safe global security headers (no CSP, so prerendered inline scripts keep working).
- Make the retired blog redirect locale-preserving with a permanent 308 to the request locale's home (`/tr/blog → /tr/`): explicit per-locale rules in `public/_redirects` for direct hits (the edge source of truth in this asset-only deployment) plus a mirrored redirect in `src/routes/blog.tsx` for in-app client-side navigation.

## Capabilities

### Modified Capabilities

- `site-seo`: host canonicalization (www→apex, http→https), edge cache/security headers, and locale-preserving retired-path redirect.
