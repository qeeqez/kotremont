# Proposal

## Why

Cloudflare Workers Builds now detects Bun from the top-level `packageManager` field, making the Vite+ `devEngines.packageManager` duplicate unnecessary. Workers Builds also defaults to Node.js 24, while the project runs on Node.js 26.

## What Changes

- Remove `devEngines` from `package.json` and keep `packageManager: "bun@1.5.0"`.
- Add `.node-version` with `26` so Vite+ and Cloudflare Workers Builds resolve the latest Node.js 26 release.
- Update the README toolchain and prerequisite notes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is tooling metadata maintenance with no application behavior change.

## Impact

`package.json`, `.node-version`, and `README.md`.
