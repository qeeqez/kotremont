# Proposal

## Why

PR #70 updates `vite-plus` (`1.8.0` -> `1.10.0`), `@fission-ai/openspec` (`2.2.0` -> `2.3.0`), `@inlang/paraglide-js` (`3.2.2` -> `3.5.1`), `@inlang/cli` (`3.8.0` -> `3.9.1`), `@cloudflare/vite-plugin` (`2.0.0-rc.9` -> `2.0.1`), and `cf` (`1.0.0-rc.7` -> `1.0.0`), but Dependabot left the `vite` alias and `overrides.vite` pinned to `@voidzero-dev/vite-plus-core@8.3.8001` instead of `8.4.2000`, causing `vp build` (and Cloudflare Workers Builds) to fail. Additionally, `oxfmt@0.82.0` bundled in `vite-plus@1.10.0` formats inline `<script>` blocks inside `public/404.html`, and `@fission-ai/openspec@2.3.0` updates the project-local OpenSpec skill files.

## What Changes

- Update `vite` and `overrides.vite` in `package.json` to `npm:@voidzero-dev/vite-plus-core@8.4.2000` and regenerate `bun.lock` via `bun install`.
- Update `scripts/generate-fallback-404.mjs` to format generated `public/404.html` using `vite-plus/config` (`loadUserConfig`) and `vite-plus/fmt` (`format`), and regenerate/format `public/404.html` so `vp fmt --check` and `vp check` pass.
- Refresh project-local OpenSpec skill files in `.agents/skills/` and `openspec/config.yaml` (`skillsScope: project`) via `openspec update` for `@fission-ai/openspec@2.3.0`, formatted with `vp fmt`.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a tooling and dependency maintenance change with zero product behavior or spec changes (`skip_specs: true`).

## Impact

- `package.json` and `bun.lock`
- `scripts/generate-fallback-404.mjs` and `public/404.html`
- `openspec/config.yaml` and `.agents/skills/openspec*`
