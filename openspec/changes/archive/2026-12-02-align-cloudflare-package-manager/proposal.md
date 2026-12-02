## Why

The existing Bun-only devEngines declaration causes npm to exit before running the production build script. Cloudflare recognises the standard packageManager field when selecting a Bun version.

## What Changes

- Pin Bun with the standard package metadata and keep the shared build command callable by the deployment runner.

## Impact

Dependency tooling metadata.
