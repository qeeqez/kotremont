# Tasks

- [x] 1. Swap toolchain deps: add `@cloudflare/vite-plugin@beta` + `cf`, remove `wrangler`
- [x] 2. Create `cloudflare.config.ts` (assets-only: name, compatibilityDate, assets routing, domains — no entrypoint, no worker flags)
- [x] 3. Register `cloudflare({prerenderWorker})` last in `vite.config.ts` plugin list (TanStack dev middleware serves first); separate `vitest.config.ts` without the plugin
- [x] 4. Update `package.json` deploy script, `tsconfig.json` includes, `.gitignore`; delete `wrangler.jsonc`; fix `_redirects` comment
- [x] 5. Verify: `vp build` emits `.cloudflare/output` (assets-only default + build-time prerender worker), `cf deploy --dry-run` ships assets only, preview/dev smoke tests pass, `tsc` clean, pre-push hook passes
