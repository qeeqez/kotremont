## 1. 404 head helper

- [x] 1.1 Add `getNotFoundSeo()` to `src/lib/seo.ts` returning localized title (`m.fallback404_title()`), description (`m.fallback404_text()`), and `{name: "robots", content: "noindex,nofollow"}` meta (no canonical/OG — error page is non-indexable, matching the `public/404.html` precedent).

## 2. Not-found routes

- [x] 2.1 Add splat route `src/routes/$.tsx` (`createFileRoute("/$")`) rendering `NotFound` with `head: () => getNotFoundSeo()`; loader throws `notFound()` and route sets `notFoundComponent: NotFound` so SSR returns 404 status (not 200 soft-404) while keeping the noindex head.
- [x] 2.2 Change `services_.$category.tsx` head to return `getNotFoundSeo()` when `!loaderData`, and set `notFoundComponent: NotFound` so the not-found boundary keeps the route match and SSR emits the 404 head (verified: without it SSR falls back to root-only head).
- [x] 2.3 Add default title, description, and `robots: index,follow` to the root head in `src/routes/__root.tsx` (verified deepest-route-wins meta dedupe in `@tanstack/router-core`, so 404 `noindex,nofollow` heads override it).

## 3. Verification

- [x] 3.1 `bun run build` passes (EXIT 0, no errors); `routeTree.gen.ts` regenerated with the `/$` splat route.
- [x] 3.2 Built HTML: index/service/en-home pages have exactly one non-empty `<title>`, page description, no `noindex`; `dist/client/404.html` unchanged with `noindex` + non-empty `<title>`.
- [x] 3.3 Via `vp preview` (Start SSR server): `/` → 200 indexable head; `/services/bad-slug` → 404 + 404 title + `noindex,nofollow` (no soft-404); `/totally-unknown-xyz` → 404 + same 404 head; `/tr/unknown-path` → 404 + localized Turkish 404 head. Production static layer (Cloudflare `not_found_handling: 404-page`) serves `404.html`/404 for unfound assets independently.
- [x] 3.4 `node scripts/check-paraglide-coverage.mjs` passes (389 keys; no new catalog keys — reused `fallback404_*`).
