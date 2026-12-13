# Tasks

## 1. Reuse Public Logo

- [ ] 1.1 Update `BrandLink` in `src/components/layout/Header.tsx` to render `<img src="/logo.svg" width="48" height="36" fetchPriority="low" alt="" />`, remove `src/assets/logo.svg`, and remove `.brand-mark svg` from `src/index.css`.
- [ ] 1.2 Run `vp check`, `check:locales`, `check:i18n`, `check:i18n:coverage`, `openspec validate --specs`, and `bun run build`, verifying `/logo.svg` has no `<link rel="preload" as="image">` in built `index.html` and `src/assets/logo.svg` is absent from `index-*.js`.
