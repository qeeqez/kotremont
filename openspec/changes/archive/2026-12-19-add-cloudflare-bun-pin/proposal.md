# Proposal

## Why

Cloudflare Workers Builds selects the Bun version from top-level `packageManager` in `package.json`; without it, builds fall back to the image default Bun `1.4.4` instead of `1.5.0`.

## What Changes

- Keep the Vite+ `devEngines.packageManager` declaration for Bun `1.5.0`.
- Add the Cloudflare-recognized top-level `packageManager` pin for Bun `1.5.0`.
- Document both declarations in the README.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is tooling metadata maintenance with no application behavior change.

## Impact

`package.json` and `README.md`.
