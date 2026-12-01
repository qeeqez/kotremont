# Proposal

## Why

The Vite aliases for `clsx` and `tailwind-merge` redirect all imports of those package names to `cn`, including imports inside third-party dependencies. This breaks dependencies that expect the original package exports at build time.

## What Changes

- Remove the `clsx` and `tailwind-merge` aliases from Vite's resolve configuration.
- Verify formatting, lint/type checks, and the production build.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a build configuration fix with no intended application behavior change.

## Impact

Only `vite.config.ts` is changed.
