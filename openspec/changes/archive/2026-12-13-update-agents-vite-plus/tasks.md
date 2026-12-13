# Tasks

## 1. Update AGENTS.md & package.json for Vite+

- [x] 1.1 Update `AGENTS.md` with repository validation commands and the Vite+ (`vp`, `vpr`, `vpx`) section wrapped in `<!--VITE PLUS START-->` / `<!--VITE PLUS END-->` markers.
- [x] 1.2 Update `package.json` scripts to use `vpr` (`build`) and `vpx` (`check:i18n:coverage`, `check:locales`, `generate:fallback-404`, `generate:og-images`, `generate:sitemap-dates`).
- [x] 1.3 Update the `package.json` scripts table in `README.md` to match the updated `vpr`/`vpx` commands.
- [x] 1.4 Verify `vp check`, `vpr check:locales`, `vpr check:i18n`, `vpr check:i18n:coverage`, `openspec validate --specs`, and `vpr build` all succeed.
