# Proposal

## Why

The project deploys a fully static prerendered site through `wrangler` (v4) reading `wrangler.jsonc`, with no Cloudflare Vite plugin in the build at all. Cloudflare's new v2 Vite plugin (`@cloudflare/vite-plugin@beta`) plus the `cf` CLI is the supported path: it reads `cloudflare.config.ts`, always emits structured Build Output to `.cloudflare/output`, generates types automatically, and Wrangler can no longer deploy apps built with it. Staying on the Wrangler library leaves local dev without the Workers runtime and the project on a deprecated deployment path.

## What Changes

- Add `@cloudflare/vite-plugin@beta` and `cf` as dev dependencies; remove the `wrangler` library dependency.
- Add `cloudflare.config.ts` converting `wrangler.jsonc` 1:1 (asset-only, no Worker entrypoint): same Worker name, same compatibility date, same asset routing (`drop-trailing-slash`, `404-page`), same apex custom domain.
- Register the `cloudflare()` plugin first in `vite.config.ts` (kept on `defineConfig` from `vite-plus`, `vp` scripts stay for local use).
- Update `package.json` scripts (`deploy` via `cf deploy`), `tsconfig.json` includes, and `.gitignore`; delete `wrangler.jsonc`; refresh the stale `wrangler.jsonc` references in `public/_redirects`.
- **BREAKING (tooling only):** `wrangler deploy` / `wrangler dev` / `wrangler types` stop working; replaced by `cf deploy` / `vp dev` (Workers runtime via plugin) / automatic type generation. No site behavior changes: same static assets, same redirects/headers, same domain.

## Capabilities

No new or modified capabilities: this is a deployment-tooling migration with `skip_specs: true`. The site remains a fully static prerendered build with no Worker code in production; all user-facing behavior (routes, redirects, headers, domain) is unchanged.

## Impact

- `package.json`, `bun.lock`: swap `wrangler` for `@cloudflare/vite-plugin@beta` + `cf`.
- New `cloudflare.config.ts`; deleted `wrangler.jsonc`.
- `vite.config.ts` (plugin registration), `tsconfig.json`, `.gitignore`, `public/_redirects` (comment only).
- Deployment now goes through `cf deploy` (Build Output in `.cloudflare/output`); local dev/preview stay on `vp dev` / `vp build` / `vp preview`.
