# Design

## Context

`kotremont.com` is a static, SSR-prerendered TanStack Start + Cloudflare Workers Static Assets site in 24 locales with strict Paraglide coverage (`vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`). Real work is currently posted on `https://www.instagram.com/kotremontantalya/`. Credentials for Instagram, Rixl, and Google Business Profile API are not yet provisioned, so this change is documented as a ready-to-implement blueprint only. See `proposal.md` for motivation.

## Goals / Non-Goals

**Goals:**

- Reliable, ToS-compliant weekly ingestion using official APIs only (zero scraping, zero Instagram `<iframe>` embeds).
- Strong video/image SEO and Core Web Vitals via Rixl-optimized AVIF/WebP posters/photos and adaptive streaming with locked `aspect-ratio`, dedicated `/projects/$slug` watch pages, `VideoObject` JSON-LD, and `<video:video>` sitemap entries—without committing media binaries to git.
- Idempotent, PR-gated workflow so captions, districts, privacy, and 24-locale translations are reviewed before hitting `main`.
- Optional single-source push to the Google Business Profile media gallery via `media.create`.

**Non-Goals:**

- Scraping public Instagram HTML/unofficial endpoints from CI (blocked by login walls/datacenter IP rate limits).
- Hotlinking expiring Instagram CDN `media_url` values.
- Attaching videos to GBP `localPosts` (unsupported by the GBP API; `localPosts` only accepts public image URLs).
- Publishing client/personal identifying details without permission or auto-merging untranslated captions into `main`.

## Decisions

1. **Official Instagram API (weekly PR workflow, opt-in filter)**
   - Use **Instagram API with Instagram Login** (or Graph API for Business/Creator accounts) with a long-lived token stored in GitHub Actions secrets (`INSTAGRAM_ACCESS_TOKEN`, `INSTAGRAM_USER_ID`).
   - Query recent media (`id,caption,media_type,media_url,thumbnail_url,permalink,timestamp`) weekly via `cron: "0 6 * * 1"` plus `workflow_dispatch`.
   - Skip posts already present by `instagramId` in the manifest; optionally require an allowlist hashtag (e.g. `#сайт` / `#portfolio`) so off-topic posts/stories aren't imported.
   - Open/update a single draft PR rather than pushing straight to `main`, preserving manual review for accuracy, privacy, district naming, and 24-locale translations.

2. **Rixl.com media hosting & optimization (`https://api.rixl.com`)**
   - Upload downloaded photos and MP4 videos immediately before Instagram CDN URLs expire using `RIXL_API_KEY` (`X-API-Key` header) and `RIXL_PROJECT_ID` (via official Rixl JS SDK or REST API).
   - Let **Rixl** handle AVIF/WebP image optimization, responsive image variants, multi-bitrate HLS/DASH transcoding, poster thumbnail extraction, and global edge caching—do not duplicate or commit project media binaries under `public/projects/`.
   - Keep video, image, and poster assets **public** (not signed/token-gated) so Googlebot can crawl and index them.
   - Prefer a branded custom domain (e.g. `media.kotremont.com`) if enabled on the Rixl plan for link durability.
   - Store the returned Rixl asset ID, HLS/DASH/MP4 URL(s), optimized AVIF/WebP image/poster URLs, duration (ISO 8601), and dimensions in the project manifest.

3. **Caption & keyword extraction across 24 locales**
   - Strip hashtags/emojis and extract a clean draft Russian title, concise summary, and candidate keywords/service category (`interior`, `exterior`, `fabrication`, `handyman`, `odor-removal`).
   - Treat extracted text as draft copy for the PR; add Paraglide keys across all 24 `messages/*.json` locales before merge (keeping `seo/catalog-limits` Oxlint rule green: titles `<= 60` chars, descriptions `<= 160` chars).

4. **Dedicated `/projects/$slug` watch pages + `VideoObject` schema**
   - Google only indexes videos for video rich results when the video is the _primary_ content of the page. Put each video project on `/projects/$slug`, linked from `/projects` and matching `/services/$category` pages.
   - Render a lightweight poster-first player facade with explicit `aspect-ratio` (zero CLS), loading player JS/stream on interaction or viewport visibility.
   - Emit `VideoObject` JSON-LD (`name`, `description`, `thumbnailUrl`, `uploadDate`, `duration`, `contentUrl`/`embedUrl`, optional `hasPart` `Clip` chapters and `transcript` if captions/subtitles exist).
   - Add `<video:video>` entries to the relevant locale sitemaps when videos are public.

5. **Google Business Profile API video gallery sync (optional)**
   - **Verified API capability**:
     - Standalone gallery upload IS supported: `POST https://mybusiness.googleapis.com/v4/accounts/{accountId}/locations/{locationId}/media` with `{ "mediaFormat": "VIDEO", "locationAssociation": { "category": "ADDITIONAL" }, "sourceUrl": "<public-mp4-url>" }`.
     - Raw binary upload is photos-only; videos **require** a publicly accessible `sourceUrl` (use a public direct MP4 URL from Rixl or temporary public object storage).
     - `localPosts` does **not** support video attachments via API (public image URLs only). If a Local Post is desired later, attach the poster image and link to `https://kotremont.com/projects/{slug}` in the post CTA.
   - Store returned GBP media resource name in the manifest to prevent duplicate uploads.
   - Gate behind optional secrets (`GBP_CLIENT_ID`, `GBP_CLIENT_SECRET`, `GBP_REFRESH_TOKEN`, `GBP_ACCOUNT_ID`, `GBP_LOCATION_ID`) after Google approves Business Profile API access.

## Risks / Trade-offs

- **[Risk] Instagram long-lived tokens expire (typically 60 days)** → Add a scheduled token-refresh step or surface a clear CI failure notification before expiry.
- **[Risk] Rixl may serve HLS (`.m3u8`) without a direct MP4 URL for GBP `sourceUrl`** → Confirm direct downloadable MP4 URL availability in Rixl before enabling GBP sync; fallback to a short-lived public R2/staging URL during the `media.create` call.
- **[Risk] Untranslated draft Russian captions in CI fail `vpr check:i18n:coverage`** → Keep raw drafts in the manifest / staging file and only wire Paraglide keys + promote a project to `published: true` once all 24 locales are populated and reviewed in the PR.
- **[Risk] Private details visible in raw captions/photos** → Require manual PR review before merging and keep only district-level locations.
- **[Risk] Google Business Profile API quota approval can take time** → Keep GBP sync an independent, optional step behind feature-flag env vars so the Instagram → Rixl → website pipeline works without it.

## Open Questions

- Exact hashtag or allowlist rule to select which `@kotremontantalya` posts should be synced to the site.
- Whether Rixl exposes a stable public MP4 `sourceUrl` suitable for GBP `media.create` (confirm once the Rixl account is provisioned).
- Whether to also cross-post the same vertical/short clips to YouTube separately later for extra YouTube search & AI-citation reach.
