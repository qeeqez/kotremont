## 1. Remove ineligible Review markup

- [x] 1.1 Drop the `getReviewsStructuredData()` script block from `src/routes/reviews.tsx` head; keep SEO metadata + BreadcrumbList.
- [x] 1.2 Delete dead `getReviewsStructuredData()` + `ReviewStructuredDataInput` from `src/lib/seo-structured.ts`.

## 2. Verification

- [x] 2.1 `bunx tsc --noEmit` passes.
- [x] 2.2 `bunx vp lint` is clean.
- [x] 2.3 `bun run check:locales` passes.
- [x] 2.4 `openspec change validate seo-review-snippet-removal` passes.
- [x] 2.5 Clean-checkout `bun run build` succeeds; `.cloudflare` output has 2 JSON-LD blocks and 0 `Review` refs on `/reviews`, `llms.txt` + `.md` twins restored.
