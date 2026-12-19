## 1. Unique review image alts

- [x] 1.1 Change `reviewImage()` in `src/config/reviews.ts` to derive `alt` from the already-localized review `subject` (fall back to `m.review_image_alt()` only when no subject exists); pass the subject through from `getReviews()`. Keep width/height; no other behavior change.

## 2. Verification

- [x] 2.1 `bunx tsc --noEmit` passes.
- [x] 2.2 `bunx vp lint` is clean.
- [x] 2.3 `openspec change validate seo-review-alts` passes.
