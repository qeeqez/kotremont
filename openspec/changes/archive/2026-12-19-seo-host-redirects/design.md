## Decisions

### www→apex: dashboard Redirect Rule, with in-repo fallback

Verified against the Cloudflare docs and this repo: Workers Static Assets
does not support domain-level `_redirects` rules, `_redirects`/`_headers`
rules never apply to Worker-served responses, and — decisively — this
deployment is asset-only (`wrangler.jsonc` defines no Worker entry, and a
local `wrangler dev` serves every route from `dist/client` alone). Worker
code therefore never runs in production today. So:

- `wrangler.jsonc` binds `www.kotremont.com` so www traffic reaches the
  deployment, and canonicalization to `https://kotremont.com` (preserving
  path and query) is done by a Cloudflare dashboard Redirect Rule — the
  only edge layer that can match on hostname here.
- `src/server.ts` + `src/lib/canonical-host.ts` implement the same
  www→apex / http→https guard (unit-tested) as defense-in-depth: it takes
  effect automatically if a Worker entry is ever wired, and documents the
  exact canonicalization semantics in code.

### 308 to locale home, not 410, for `/blog`

`/blog` is a retired section with possible inbound links. A 410 would discard that link equity; a permanent redirect to the closest live equivalent (the same locale's home page) consolidates it, which is what the issue asks for ("wasting link equity"). 308 (rather than 301) preserves the request method per RFC 7538. `/blog` stays out of the sitemap and serves no indexable content (it only ever 308s), so crawlers cannot index it as duplicate content.

### One redirect per navigation mode for `/blog`: edge rules plus route

Because the deployment is asset-only, `src/routes/blog.tsx` never runs for
direct hits — edge behavior must live in `public/_redirects`, which (unlike
Worker code) applies even when no asset matches. Locale-aware
`/tr/blog → /tr/` therefore cannot be a single dynamic rule; it is 50
explicit static rules (`/blog`, `/blog/`, plus both variants for each of
the 24 locales) pointing at each locale's home with a 308. `blog.tsx` keeps
a mirrored locale-aware redirect for in-app client-side navigation, where
edge rules never run. Both point at the same targets, so they cannot drift.

### Headers: `_headers` for static assets, Worker code for SSR responses

`_headers` rules do not apply to Worker-generated (SSR) responses, so global security headers are attached in both layers: `public/_headers` covers prerendered static assets (including static HTML), and `src/server.ts` stamps the same safe headers onto Worker responses. No `Content-Security-Policy` is set in either layer because TanStack Start emits inline scripts that a static CSP would break; `X-Frame-Options: SAMEORIGIN` (not `DENY`) keeps any same-origin framing working. `Strict-Transport-Security` uses a long `max-age` without `includeSubDomains`/`preload` to enforce HTTPS without committing unrelated subdomains. Each URL matches exactly one `Cache-Control` rule so directives never join into conflicting duplicates.

## Risks

- Workers `*.workers.dev` preview URLs are untouched: the host guard only fires for `www.kotremont.com` (and `http:` upgrades only for the two production hosts), so previews and localhost keep working.
