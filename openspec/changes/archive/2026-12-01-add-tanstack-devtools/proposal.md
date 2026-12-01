# Proposal

## Why

The Vite config should load TanStack's developer tools during development, and the app currently has no integrated router inspection panel. Pinning the compatible TanStack package versions also makes the toolchain reproducible.

## What Changes

- Add the TanStack Devtools Vite plugin as the first lazily loaded Vite plugin.
- Mount the TanStack React Devtools shell with the Router devtools panel in the root route; the Vite plugin removes devtools from production builds.
- Pin the TanStack Router, Start, React Devtools, Router Devtools, and Devtools Vite plugin versions to current compatible releases.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a development tooling change with no product behavior change.

## Impact

Affected files are `vite.config.ts`, `src/routes/__root.tsx`, `package.json`, and `bun.lock`.
