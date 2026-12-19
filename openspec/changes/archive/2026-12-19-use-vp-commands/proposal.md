# Proposal

## Why

Vite+ supplies the project CLI (`vp`, `vpr`, `vpx`), and Cloudflare Workers Builds includes the global `vp` CLI while the Cloudflare `cf` tooling detects Vite+ projects. Scripts, hooks, and documentation can use Vite+ commands consistently instead of `bun run`, while Bun remains the underlying package manager for install and the lockfile.

## What Changes

- Replace `bun run` invocations in hooks, scripts comments, and README examples with `vpr`/`vp` commands.
- Update the `deploy` script to build fully and deploy prebuilt output via `vp exec cf deploy --prebuilt`.
- Document Cloudflare Workers Builds commands (`vp run build` and `vp exec cf deploy --prebuilt`).

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is tooling and documentation maintenance with no application behavior change.

## Impact

`README.md`, `lefthook.yml`, `package.json`, and `scripts/check-locales.mjs`.
