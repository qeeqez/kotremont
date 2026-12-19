# Tasks

## 1. Decouple static service imports

- [x] 1.1 Replace `sitemap.ts`'s `getServices()` call with `serviceSlugs` from `@/config/identifiers`.
- [x] 1.2 Add `title` to `ServiceSummary` and use `getServiceSummaries()` in `og/pages.ts`.
- [x] 1.3 Verify `vp build` no longer emits `[INEFFECTIVE_DYNAMIC_IMPORT]` for `src/config/services.ts`, and run `vp check`, `vp test`, locale/i18n checks, and `openspec validate --specs`.
