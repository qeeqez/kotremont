## Why

Several localized SEO titles/descriptions exceed the lengths Google typically displays (~60 chars for titles, ~160 for descriptions), so they get truncated in results. No penalty applies — this is display polish. The over-limit keys were measured programmatically across all 24 catalogs.

## What Changes

- Trim only the listed keys in `messages/{locale}.json` to ≤60 chars (titles) / ≤160 chars (descriptions), preserving meaning, keywords, and brand terms. No other keys change; no new keys.
- Agent A (hy, ka): `seo_home_title`+`seo_home_description` (hy), `seo_services_title` (hy, ka), `seo_reviews_title` (hy), `seo_about_description` (hy), `seo_contact_description` (hy).
- Agent B (de, nl, en): `seo_home_description` (de, nl, en), `seo_home_title` (nl), `seo_about_description` (de), `seo_contact_description` (de).
- Agent C (fi, no, tk, tr): `seo_home_description` (fi, no, tk), `seo_about_description` (fi, no), `seo_contact_description` (fi, tk, tr).
- Agent D (uz, ky): `seo_contact_description` (uz, ky).

## Capabilities

### Changed Capabilities

- `site-seo`: all per-locale SEO titles/descriptions fit display limits.

## Out of Scope

- New keys, other copy changes, code changes.
- Archiving (verify only, per task instructions).
