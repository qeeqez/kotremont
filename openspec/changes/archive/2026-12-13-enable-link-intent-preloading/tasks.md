# Tasks

## 1. Router Intent Preloading

- [x] 1.1 Configure `defaultPreload: "intent"` and `defaultPreloadStaleTime: 30_000` in `src/router.tsx`, verify `rewrite` (`deLocalizeUrl` / `localizeUrl`) compatibility and that `Footer.tsx` language-switcher links remain plain `<a href=...>` tags, and verify the client build includes `defaultPreload:"intent"`.
- [x] 1.2 Run `bun x vp fmt --write`, `bun x vp lint`, `bun run check:locales`, `bun run check:i18n`, `bun run check:i18n:coverage`, `openspec validate --specs`, and `bun run build` and confirm all checks pass.

## Workflow follow-up

- Sync `company-website` spec delta and archive `enable-link-intent-preloading`.
