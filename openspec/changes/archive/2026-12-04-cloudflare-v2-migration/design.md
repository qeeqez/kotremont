# Design

## Config translation (`wrangler.jsonc` → `cloudflare.config.ts`)

| `wrangler.jsonc`                                            | `cloudflare.config.ts`                              | Notes                                                                                                                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name: "kotremont"`                                         | `worker.name`                                       | unchanged                                                                                                                                                                                                                                                                                                                                                               |
| `compatibility_date: "2026-01-09"`                          | `worker.compatibilityDate`                          | unchanged (no runtime bump)                                                                                                                                                                                                                                                                                                                                             |
| (no `compatibility_flags`)                                  | `worker.compatibilityFlags: ["nodejs_compat"]`      | NEW but required: the worker (SSR at build time via workerd, fallback in prod) imports `node:stream`; without the flag workerd throws. Previously harmless — no worker ever ran                                                                                                                                                                                         |
| `assets.directory: "./dist/client"`                         | omitted                                             | v2 has no `assets.directory`: the asset source is the Vite client build output                                                                                                                                                                                                                                                                                          |
| `assets.html_handling: "drop-trailing-slash"`               | `worker.assets.htmlHandling`                        | same value, camelCase                                                                                                                                                                                                                                                                                                                                                   |
| `assets.not_found_handling: "404-page"`                     | `worker.assets.notFoundHandling`                    | same value, camelCase                                                                                                                                                                                                                                                                                                                                                   |
| `routes: [{pattern: "kotremont.com", custom_domain: true}]` | `worker.domains: ["kotremont.com"]`                 | string entries serve production traffic only                                                                                                                                                                                                                                                                                                                            |
| (no `main`)                                                 | (no `entrypoint`) + `prerenderWorker` plugin option | assets-only production (zero Worker code, as before). TanStack prerender boots `vite.preview()`, which the v2 plugin serves through local miniflare — with an assets-only entry the unrendered routes 404 and the build dies (verified), so the dedicated prerender worker (`src/server.ts`) replaces the default worker during prerendering only and is never deployed |

`src/server.ts` (canonicalization + security headers + paraglide middleware) renders pages at build time through the plugin's dedicated prerender worker and keeps working in `vp dev`. Production is workerless: unmatched paths are served by the static-asset layer (`404-page`), exactly as under `wrangler.jsonc` before.

## Vite plugin registration

`vite.config.ts` keeps `defineConfig` from `vite-plus` and registers the Cloudflare plugin **last** in `lazyPlugins` (after `tailwindcss`), so TanStack's dev middleware serves requests first during `vp dev`:

```ts
import {cloudflare} from "@cloudflare/vite-plugin";
...
export default defineConfig({
  ...
  plugins: lazyPlugins(() => [
    paraglideVitePlugin({...}),
    ...
    tailwindcss(),
    cloudflare({prerenderWorker: {...}}),
  ]),
});
```

- No `viteEnvironment.name`: v2 defaults to the `ssr` environment, which is what the TanStack Start guide's explicit `{name: "ssr"}` selects on v1. The prerender worker explicitly binds `viteEnvironment: {name: "ssr"}` so it reuses TanStack's server build.
- No `configPath`: removed in v2; the plugin loads `cloudflare.config.ts` automatically.
- `assetsOnly`: NOT used — tested, no effect here: the flag only skips workers whose Vite environment was never built, and TanStack always builds the server environment, so the entry worker would ship anyway.
- `prerenderWorker` (with `viteEnvironment: {name: "ssr"}` so it reuses TanStack's server build): renders pages at build time through local miniflare only. Never deployed (`cf deploy --dry-run` reads only `workers/default/assets`).
- Vitest gets its own `vitest.config.ts` without the plugin (the plugin needs a Workers runtime and crashes the test runner). Vitest prefers it over `vite.config.ts` automatically, so the pre-push hook is untouched.

Type generation is automatic (`.cloudflare/types/index.d.ts` on dev/build); no `cf-typegen` script needed.

## Scripts (`package.json`)

- `dev`: `vp dev` (unchanged — now runs the Workers runtime via the plugin).
- `build`: `vp build` (unchanged — now emits structured Build Output to `.cloudflare/output`).
- `preview`: `vp preview` (unchanged — serves the recorded build output).
- `deploy`: `cf deploy` (new — builds and deploys; replaces `wrangler deploy`).
- Remove `wrangler` devDependency (already replaced by `@cloudflare/vite-plugin@beta` + `cf`).

"vite plus only locally" is preserved: `cf deploy` runs its own build from the same Vite config; no `vp` wrapper needed in CI.

## Supporting changes

- `tsconfig.json`: `include` gains `cloudflare.config.ts` and `.cloudflare/types` (dot-dir needs the explicit entry since wildcard patterns skip dot-directories). `allowImportingTsExtensions` already set (not needed here — no `entrypoint`, so no `cf-worker` import).
- `.gitignore`: add `.cloudflare/` (build output, generated types).
- Delete `wrangler.jsonc` (v2 ignores it; the `$schema` reference would point at a removed package).
- `public/_redirects` header comment: `wrangler.jsonc` → `cloudflare.config.ts` (comment only, rules untouched).

## Verification

1. `bun run build` (`vp build`) succeeds and writes `.cloudflare/output` with prerendered assets, an assets-only default worker, and a build-time-only `prerender/` worker.
2. `cf deploy --dry-run` reads only `workers/default/assets` (no worker bundle ships; no bindings; no auth required).
3. `vp dev` boots with the plugin (Workers runtime) — smoke check only.
4. `openspec validate` passes for the change.
