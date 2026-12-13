# Proposal

## Why

`AGENTS.md` currently documents only the OpenSpec workflow and lacks the Vite+ (`vp`, `vpr`, `vpx`) agent instructions template that Vite+ projects include (with `<!--VITE PLUS START-->` / `<!--VITE PLUS END-->` markers for automatic updates). Additionally, `package.json` scripts invoke `node scripts/...` directly instead of `vpx` and `vpr`.

## What Changes

- Update `AGENTS.md` to preserve the OpenSpec `# Development workflow` section (plus repository validation commands) and append the Vite+ agent instructions section (`<!--VITE PLUS START-->` ... `<!--VITE PLUS END-->` matching `node_modules/vite-plus/AGENTS.md`).
- Replace `node scripts/...` invocations in `package.json` with `vpx` and `vpr` (`"build": "vpr generate:sitemap-dates && vp build"`, and `vpx scripts/...` for script entrypoints).
- Update `README.md` script descriptions to reflect `vpr` / `vpx` usage in `package.json`.

## Capabilities

### New Capabilities

### Modified Capabilities

## Impact

- `AGENTS.md`
- `package.json`
- `README.md`
