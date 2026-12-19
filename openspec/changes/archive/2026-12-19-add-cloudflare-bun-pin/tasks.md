# Tasks

## 1. Add Cloudflare-compatible Bun pin

- [x] 1.1 Keep `devEngines.packageManager` and add top-level `packageManager: "bun@1.5.0"` so Cloudflare Workers Builds detects Bun `1.5.0`; update the README.
- [x] 1.2 Verify `vp env doctor`, `vp check`, tests, locale/i18n checks, OpenSpec validation, and the production build pass.
