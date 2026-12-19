# Tasks

## 1. Custom Oxlint Plugin

- [ ] 1.1 Create `lint/seo-messages.js` using `definePlugin` / `defineRule` from `vite-plus/lint/plugins` implementing `seo/catalog-limits` (checks all 10 SEO title keys `<= 60` chars, per-locale title uniqueness, and all 10 SEO description keys `<= 160` chars across all configured locales in `project.inlang/settings.json` / `messages/*.json` when linting `src/lib/seo.ts`).
- [ ] 1.2 Register `./lint/seo-messages.js` in `vite.config.ts` (`lint.jsPlugins`) and enable `"seo/catalog-limits": "error"` in `lint.rules`.
- [ ] 1.3 Remove the duplicate SEO title/description/uniqueness checks from `scripts/check-locales.mjs`.
- [ ] 1.4 Add a `pre-commit` hook in `lefthook.yml` running `vp lint src/lib/seo.ts < /dev/null` on `glob: "messages/*.json"`.

## 2. Verification

- [ ] 2.1 Add a focused test in `lint/seo-messages.test.js` (or `src/lib/` if vitest includes `src/` — check `vitest.config.ts`) verifying overlong titles, duplicate titles, and overlong descriptions are reported and valid catalogs pass.
- [ ] 2.2 Run `vp check`, `vp test --run`, `vpr check:locales`, and `openspec validate add-seo-oxlint-plugin --strict`, plus verify `seo/catalog-limits` actually triggers a failure on a temporary bad fixture before restoring.
