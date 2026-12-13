## 1. Generator

- [x] 1.1 Update `scripts/generate-fallback-404.mjs` to read `fallback404_*` from every locale catalog and embed them in the inline script; detect locale from the first path segment (supported non-default locales only), never `navigator.language`.
- [x] 1.2 Apply the locale on load: `document.title`, `<html lang dir>` (RTL for `ar`/`fa`), heading, text, nav `aria-label`, link labels, and `/{locale}`-prefixed link hrefs; leave the base locale unprefixed.
- [x] 1.3 Refresh the header comment (no longer Russian-only) and run `bun run generate:fallback-404`.

## 2. Verification

- [x] 2.1 Execute the inline script against sample paths (`/zh/x`, `/x`, `/ar/x`, `/en/services/y`) and confirm title, text, `lang`/`dir`, and hrefs.
- [x] 2.2 `bun run check:i18n:coverage` passes (389 keys). `bun run build` was not run: dependencies are not installed in this worktree, and the build copies `public/404.html` verbatim.
