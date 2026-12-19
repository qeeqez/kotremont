# Spec Delta

## ADDED Requirements

### Requirement: Publish real renovation project pages with Rixl-hosted videos

The site SHALL publish a `/projects` portfolio index and dedicated `/projects/{slug}` case-study pages sourced from verified project entries (ingested from Instagram via official API or curated manually), serving Rixl-optimized AVIF/WebP photos/posters and Rixl-delivered public videos without Instagram `<iframe>` embeds.

#### Scenario: Visitor browses a project video page

- **WHEN** a visitor opens `/projects/{slug}` for a published video project
- **THEN** the video player is the primary media element with a lightweight poster image, locked `aspect-ratio`, and visible text describing the task, work performed, result, and approved district
- **AND** the page links back to `/projects` and to the matching `/services/{category}` page

#### Scenario: Visitor opens a related service page

- **WHEN** a visitor browses a `/services/{category}` page that has published projects
- **THEN** the page links to those relevant `/projects/{slug}` case studies

### Requirement: Sync new Instagram posts weekly via PR-gated official API workflow

An automated weekly workflow SHALL fetch new approved posts from `@kotremontantalya` via the official Instagram API, download media before CDN expiry, upload videos to Rixl, persist idempotent state by Instagram post ID, and open a review Pull Request rather than pushing directly to `main`.

#### Scenario: Weekly sync finds a new opted-in Instagram video post

- **WHEN** the scheduled job runs and finds a post not yet recorded in the project manifest
- **THEN** it uploads the video/photos to Rixl (letting Rixl handle AVIF/WebP optimization and poster extraction), records the returned Rixl URLs and draft caption metadata (without publishing untranslated copy live or committing media binaries), and opens or updates a review PR

#### Scenario: Weekly sync runs with no new posts

- **WHEN** all eligible Instagram posts already exist in the project manifest
- **THEN** the workflow exits cleanly without creating duplicate Rixl uploads, duplicate GBP uploads, or an empty PR

### Requirement: Optionally upload synced project videos to Google Business Profile gallery

When Google Business Profile API credentials are configured, the sync workflow SHALL upload each newly published video once to the location's media gallery via `media.create` (`mediaFormat: "VIDEO"`, public `sourceUrl`) and record its resource name to prevent duplicates.

#### Scenario: GBP sync uploads a new video

- **WHEN** a project video has a stable public MP4 `sourceUrl` and GBP credentials are present
- **THEN** the script posts it to `accounts.locations.media` with `mediaFormat: "VIDEO"` and `category: "ADDITIONAL"` (without attempting unsupported video attachments on `localPosts`)
- **AND** it saves the returned GBP media resource name so subsequent runs skip re-uploading
