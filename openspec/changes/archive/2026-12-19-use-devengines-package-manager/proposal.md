# Proposal

## Why

Vite+ supports declaring the package manager through the standard `devEngines.packageManager` block with `onFail: "download"`.

## What Changes

- Replace the top-level `packageManager` field with `devEngines.packageManager` for Bun `1.5.0`.
- Update the README reference to the declaration location.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is tooling metadata maintenance with no application behavior change.

## Impact

`package.json` and `README.md`.
