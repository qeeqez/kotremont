# Tasks

## 1. Align Vite+ Core Alias and Dependencies

- [x] 1.1 Rebase `dependabot/bun/dependencies-4d2daa9d9b` onto `origin/main`, update `vite` and `overrides.vite` in `package.json` to `npm:@voidzero-dev/vite-plus-core@8.4.2000`, and run `bun install` to update `bun.lock`.

## 2. Keep Static 404 Fallback Formatted with Oxfmt 0.82.0

- [x] 2.1 Update `scripts/generate-fallback-404.mjs` to format the generated HTML via `vite-plus/config` (`loadUserConfig`) and `vite-plus/fmt` (`format`), and regenerate `public/404.html`.

## 3. Refresh OpenSpec 2.3.0 Project Skills

- [x] 3.1 Run `openspec update` (keeping `skillsScope: project` in `openspec/config.yaml`) to update `.agents/skills/openspec*` for `@fission-ai/openspec@2.3.0`.
- [x] 3.2 Run `vp fmt --write` on modified files so formatting matches project rules.

## 4. Verification

- [x] 4.1 Run `bun x vp fmt --check`, `bun x vp lint`, `bun x vp check`, `bun run check:locales`, `bun run check:i18n`, `bun run check:i18n:coverage`, `bun x openspec validate --specs`, and `bun run build`.
- [x] 4.2 Verify `.cloudflare/output/v1/workers/default/assets` builds cleanly.
