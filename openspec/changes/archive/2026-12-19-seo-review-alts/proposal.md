## Why

All 6 review screenshots in `src/config/reviews.ts` share one identical `alt` (`m.review_image_alt()`), which gives assistive tech and image search six indistinguishable images.

## What Changes

- Derive each review image `alt` from its already-localized `subject` (falling back to `m.review_image_alt()` only when no subject exists), keeping width/height and everything else unchanged. No new message catalog keys.

## Capabilities

### Added Capabilities

- `company-website`: each review screenshot carries a distinct localized `alt` derived from its review subject.

## Out of Scope

- New message catalog keys (reuse existing `review_*_subject` keys and the `review_image_alt` fallback).
- Changes to `public/_headers` (per current Google guidance, `llms.txt`/markdown twins "neither harm nor help" Search visibility, so no crawler directives are added for them).
- Archiving (verify only, per task instructions).
