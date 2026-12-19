# Proposal

## Why

`bun outdated` reports newer releases for the project's direct dependencies and dev tooling.

## What Changes

- Update all outdated direct dependencies to their latest versions in `package.json` and `bun.lock`.
- Keep the Vite+ core override aligned with the updated `vite-plus` version.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is dependency maintenance with no intended application behavior change.

## Impact

`package.json` and `bun.lock`.
