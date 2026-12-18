## 1. Fix & Verification

- [x] 1.1 Replace `/*/og/*` with `/:locale/og/*` in `public/_headers`.
- [x] 1.2 Run `openspec validate "fix-og-headers-wildcard" --strict`, `vp check`, `vp test`, `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, `openspec validate --specs`, and `vpr build`.
- [x] 1.3 Archive `fix-og-headers-wildcard` after verification passes.
