## Why

The reviews gallery currently renders every entry fully expanded at once. With the planned growth to dozens or hundreds of reviews, the page becomes an unbounded scroll: heavy DOM, poor scannability, and a degraded experience on phones. The gallery must scale while keeping today's guarantees: SEO anchors (`review-01` …), full server-rendered content for crawlers, no Review/ItemList JSON-LD, and zero new message-catalog keys.

## What Changes

- `src/components/ReviewGallery.tsx`: keep rendering the full entry list in SSR HTML (anchors, copy, thumbnails all present without JS), then enhance on the client with scroll-based progressive disclosure — the first page of entries is shown, the rest collapse via the `hidden` attribute and auto-reveal in steps as a sentinel approaches the viewport (IntersectionObserver, generous rootMargin). No buttons, no labels, no new `messages/*.json` keys.
- Deep links keep working: on mount (and on `hashchange`) a `#review-XX` hash expands the list far enough to include the target before scrolling to it, so home-page links to `/reviews#review-XX` keep resolving.
- No-JS / no-IntersectionObserver visitors see the entire list, exactly as today. Dialog preview, `loading="lazy"` images, explicit `width`/`height` (no CLS), and the localized alt scheme in `src/config/reviews.ts` are untouched.
- `src/routes/reviews.tsx`: unchanged (head metadata, BreadcrumbList, single h1 all stay as-is).

## Capabilities

### Changed Capabilities

- `company-website`: the reviews gallery discloses entries progressively on scroll once the collection outgrows a single page, while keeping full SSR content, stable anchors, and the existing dialog viewer.

## Out of Scope

- New review content entries or translations (arrive separately with their own catalog keys).
- Any `Review`/`ItemList` JSON-LD (ineligible self-serving markup; stays removed).
- New message-catalog keys, route/head changes, visual redesign of cards.
- Archiving this change into the main specs (verify only; shared worktree).
