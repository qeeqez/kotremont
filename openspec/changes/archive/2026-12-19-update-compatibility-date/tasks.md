# Tasks

## 1. Refresh Worker compatibility date

- [x] 1.1 Update `compatibilityDate` to `2026-12-19` in `cloudflare.config.ts` and the prerender Worker config in `vite.config.ts`.
- [x] 1.2 Verify `cf deploy --dry-run`, `vp check`, tests, locale/i18n checks, OpenSpec validation, and the production build pass.
