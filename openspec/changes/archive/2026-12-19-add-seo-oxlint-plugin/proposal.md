# Proposal

## Why

The SEO title length (`<= 60`), per-locale title uniqueness, and meta description length (`<= 160`) checks currently live inside `scripts/check-locales.mjs`, so running `vp lint` or `vp check` alone does not catch SEO metadata regressions. Moving those checks into a custom Vite+ Oxlint JS plugin makes them native lint rules without maintaining a separate script for metadata limits.

## What Changes

- Add a custom Oxlint JS plugin at `lint/seo-messages.js` using `definePlugin` / `defineRule` from `vite-plus/lint/plugins` with rule `seo/catalog-limits` that validates all 24 `messages/*.json` catalogs:
  - all 10 SEO title keys are `<= 60` characters,
  - all 10 SEO title keys are unique within each locale,
  - all 10 SEO meta description keys are `<= 160` characters.
- Register `./lint/seo-messages.js` under `lint.jsPlugins` and enable `"seo/catalog-limits": "error"` in `vite.config.ts`.
- Remove the duplicate SEO title/description checks from `scripts/check-locales.mjs` (leaving its structural locale-parity guards intact).
- Add a `pre-commit` entry in `lefthook.yml` for `glob: "messages/*.json"` running `vp lint src/lib/seo.ts` so catalog-only commits also trigger the Oxlint rule immediately.
- Add a unit test verifying the plugin rule catches overlong titles, duplicate titles, and overlong descriptions via `RuleTester` (or direct test).

## Capabilities

No product behavior changes (`skip_specs: true`). Tooling/linting change only.

## Impact

- Affected files: `lint/seo-messages.js`, `lint/seo-messages.test.ts` (or `.js`), `vite.config.ts`, `scripts/check-locales.mjs`, `lefthook.yml`.
- Because Oxlint does not lint `.json` files directly, `seo/catalog-limits` runs against the single anchor file `src/lib/seo.ts` (reading `project.inlang/settings.json` and `messages/*.json` from disk) and reports errors through `vp lint` / `vp check`.
