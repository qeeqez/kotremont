# Proposal

## Why

The site currently lacks on-site real renovation case studies and videos, sending visitors off-site to Instagram (`https://www.instagram.com/kotremontantalya/`). Scraping public Instagram breaks in CI and `<iframe>` embeds hurt Core Web Vitals and SEO/GEO indexing. An automated weekly pipeline using official APIs—Instagram → Rixl.com (video hosting/CDN) → native site pages (+ optional Google Business Profile gallery sync)—lets real work compound search visibility without third-party embed bloat.

## What Changes

- **Planned (TODO — do not implement until Instagram, Rixl, and GBP API credentials are available)**:
  - Add a weekly GitHub Actions sync script (`scripts/sync-instagram-projects.mjs`, run via `cron` once a week) that reads new posts from `@kotremontantalya` using the official **Instagram API** (Business/Creator account, filtered by an opt-in hashtag such as `#сайт` or `#portfolio` or explicit allowlist).
  - Download media before Instagram CDN URLs expire and upload **all project photos, video posters, and videos** via the official **Rixl API** (`https://api.rixl.com`, `X-API-Key: $RIXL_API_KEY`), letting Rixl handle AVIF/WebP image optimization, multi-bitrate HLS/DASH transcoding, poster extraction, and edge delivery (optionally on a custom domain such as `media.kotremont.com`)—without committing bulky media files to `public/projects/`.
  - Record normalized project entries in a versioned manifest (e.g. `src/config/projects.ts` / JSON) with stable Instagram post IDs for idempotency, draft Russian title/description/keywords derived from captions (stripped of hashtag spam), matching service category, district (when approved), media URLs, and upload timestamp.
  - Open a **review Pull Request** (never blind auto-push to `main`) so titles, descriptions, district labels, and translations across all 24 `messages/*.json` locales are verified against `vpr check:locales`, `vpr check:i18n`, and `vpr check:i18n:coverage` before publishing.
  - Publish a `/projects` gallery page and dedicated `/projects/$slug` watch/case-study pages (linked from matching `/services/$category` pages) using lightweight poster-first Rixl video playback, `VideoObject` JSON-LD, and video sitemap metadata.
  - **Google Business Profile (GBP) gallery sync (optional stage)**: after a video is available at a stable public URL, upload it to the GBP location gallery via `POST https://mybusiness.googleapis.com/v4/accounts/{accountId}/locations/{locationId}/media` (`mediaFormat: "VIDEO"`, `locationAssociation.category: "ADDITIONAL"`, `sourceUrl`). Note: GBP API does **not** support attaching videos to `localPosts` (photos only).

## Capabilities

### New Capabilities

None — extends existing `company-website`, `site-seo`, and `sitemap` capabilities.

### Modified Capabilities

- `company-website`: Publish a `/projects` index and dedicated `/projects/$slug` case-study pages hosting Rixl-optimized photos/posters and Rixl-delivered videos, linked from matching service pages (with no Instagram `<iframe>` embeds).
- `site-seo`: Emit `VideoObject` JSON-LD (and `CollectionPage` / `ItemList` on `/projects`) matching visible project video pages, keeping video/poster URLs public and CLS-free.
- `sitemap`: Include `/projects`, `/projects/{slug}` pages, real git `<lastmod>` dates, and `<video:video>` entries for published project videos.

## Impact

- Deferred until credentials exist: Instagram Business/Creator API token, Rixl API key/project ID, and (optional) Google Business Profile API OAuth2 credentials + approved API access.
- Complements `openspec/changes/publish-real-renovation-projects` (defines the automated ingestion, Rixl hosting, and GBP sync architecture).
- Future affected files when implemented: `scripts/sync-instagram-projects.mjs`, `.github/workflows/sync-instagram-projects.yml`, `src/config/projects.ts`, `src/routes/projects.tsx`, `src/routes/projects_.$slug.tsx`, `src/lib/seo-structured.ts`, `src/lib/sitemap.ts`, `scripts/generate-sitemap-dates.mjs`, `messages/*.json`.
