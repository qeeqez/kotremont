# Tasks

> **Status: TODO (deferred — do not implement until Instagram, Rixl, and optional GBP API access are provisioned).**

## 1. External Accounts & Credentials Setup

- [ ] 1.1 Switch/confirm `@kotremontantalya` as an Instagram Business or Creator account and configure official Instagram API access with long-lived token secrets (`INSTAGRAM_ACCESS_TOKEN`, `INSTAGRAM_USER_ID`), plus confirm the opt-in post filter (e.g. hashtag `#сайт` / `#portfolio`).
- [ ] 1.2 Provision a **Rixl.com** project and API key (`RIXL_API_KEY`, `RIXL_PROJECT_ID`), configure public asset delivery (optionally on a custom domain such as `media.kotremont.com`), and confirm whether a direct public MP4 URL is exposed alongside HLS/DASH.
- [ ] 1.3 (Optional) Request Google Business Profile API access and configure OAuth2 secrets (`GBP_CLIENT_ID`, `GBP_CLIENT_SECRET`, `GBP_REFRESH_TOKEN`, `GBP_ACCOUNT_ID`, `GBP_LOCATION_ID`) for `accounts.locations.media` video gallery uploads.

## 2. Ingestion Script & Weekly CI Workflow

- [ ] 2.1 Add `scripts/sync-instagram-projects.mjs` (plus unit tests with mocked API responses) to fetch recent posts from the official Instagram API, skip already-recorded `instagramId` entries, download media before CDN expiry, upload all videos and photos to Rixl (letting Rixl handle AVIF/WebP optimization and poster extraction; no binaries committed to git), extract clean hashtag-stripped draft Russian text, and update the project manifest.
- [ ] 2.2 Add optional GBP gallery upload step inside the sync script posting new videos via `POST .../v4/accounts/{accountId}/locations/{locationId}/media` (`mediaFormat: "VIDEO"`, `locationAssociation.category: "ADDITIONAL"`, public `sourceUrl`), saving the returned media resource name to prevent duplicates (do not attempt videos on `localPosts`).
- [ ] 2.3 Add `.github/workflows/sync-instagram-projects.yml` running weekly (`cron: "0 6 * * 1"`) and via `workflow_dispatch`, opening/updating a **review PR** whenever new media/drafts are found (never pushing directly to `main`), with token-expiry warning on auth failure.

## 3. Website Pages, SEO Schema & Sitemap

- [ ] 3.1 Create `src/config/projects.ts` (typed manifest backing published projects only), `src/routes/projects.tsx`, and `src/routes/projects_.$slug.tsx` with a lightweight poster-first Rixl video player facade (`aspect-ratio` reserved, lazy player load), visible context, breadcrumbs, and links to matching `/services/$category` pages.
- [ ] 3.2 Add links from matching `/services/$category` pages to related published `/projects/$slug` case studies (and add `/projects` to navigation/footer once published projects exist).
- [ ] 3.3 Add `VideoObject` JSON-LD (for `/projects/$slug`) and `CollectionPage` + `ItemList` JSON-LD (for `/projects`) in `src/lib/seo-structured.ts`.
- [ ] 3.4 Extend `src/lib/sitemap.ts` (adding `xmlns:video` and `<video:video>` entries for published video projects), `scripts/generate-sitemap-dates.mjs`, `scripts/generate-llms.mjs`, and `vite.config.ts` OG image generation for `/projects` and `/projects/{slug}`.
- [ ] 3.5 Add all UI and reviewed project copy across all 24 `messages/*.json` locales (respecting `seo/catalog-limits`: titles `<= 60` chars, descriptions `<= 160` chars).

## 4. Verification & Rollout

- [ ] 4.1 Verify with `vp check`, `vp test --run`, `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, `vpr build`, and Google Rich Results Test on a real `/projects/{slug}` video page.
- [ ] 4.2 Run a manual `workflow_dispatch` dry/first sync, confirm Rixl playback + optional GBP gallery upload, and review/merge the generated PR.

## Workflow follow-up

- Coordinate with `openspec/changes/publish-real-renovation-projects` so manual curated projects and API-synced Instagram projects share the same `/projects` schema and pages.
- Sync specs and archive both changes in the PR that ships the implementation.
