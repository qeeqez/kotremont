## 1. Scroll-based progressive disclosure in ReviewGallery

- [x] 1.1 Render the full entry list in SSR with stable `id={reviewAnchor(id)}` items; collapse entries past the first page client-side after hydration via the `hidden` attribute (no new strings, no buttons).
- [x] 1.2 Auto-reveal further pages with an IntersectionObserver sentinel (`rootMargin` prefetch); fall back to the full list when IntersectionObserver is unavailable.
- [x] 1.3 On mount and `hashchange`, expand the list to include a `#review-XX` target so deep links (incl. home-page `/reviews#review-XX`) keep resolving.
- [x] 1.4 Keep dialog preview behavior, `loading="lazy"` images, explicit `width`/`height`, and the localized alt scheme untouched.

## 2. Verification

- [x] 2.1 `bunx tsc --noEmit` passes (no errors outside the pre-existing `routeTree.gen.ts` conflict, since resolved).
- [x] 2.2 `bunx vp lint` exits 0 with no warnings in the changed file.
- [x] 2.3 Coverage script (`check:i18n:coverage`) stays green; no `messages/*.json` key added, changed, or removed.
- [x] 2.4 `openspec validate --changes` passes for this change.
- [x] 2.5 SSR smoke test (`renderToStaticMarkup`, 6/12/30 entries): all anchors present, no `hidden` attributes, no sentinel, lazy images with width/height intact; route file untouched so no `Review`/`ItemList` JSON-LD.
