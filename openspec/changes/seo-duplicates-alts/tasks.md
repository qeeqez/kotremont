## 1. Noindex duplicate markdown in `_headers`

- [x] 1.1 Add `X-Robots-Tag: noindex` rules to `public/_headers` for `/*.md`, `/*/*.md`, `/*/*/*.md` (depth 3 covers `/<locale>/services/<slug>.md`, the majority of the 240 twins in `dist/client`), plus `/llms-full.txt` and `/*/llms-full.txt`; add `X-Robots-Tag: noindex` to the existing `/llms.txt` and `/*/llms.txt` rules. New rules set no `Cache-Control`/`Content-Type`. Keep `/sitemap-*` untouched.
- [x] 1.2 Verify logically against `dist/client`: every `.md`/`llms*.txt` path matches a noindex rule, every previously covered URL still matches exactly one `Cache-Control` rule, and no indexable HTML page matches a noindex rule.

## 2. Unique review image alts

- [x] 2.1 Change `reviewImage()` in `src/config/reviews.ts` to derive `alt` from the already-localized review `subject` (fall back to `m.review_image_alt()` only when no subject exists); pass the subject through from `getReviews()`. Keep width/height; no other behavior change.

## 3. Verification

- [x] 3.1 `bunx tsc --noEmit` passes.
- [x] 3.2 `bunx vp lint` is clean.
- [x] 3.3 `openspec change validate seo-duplicates-alts` passes.
