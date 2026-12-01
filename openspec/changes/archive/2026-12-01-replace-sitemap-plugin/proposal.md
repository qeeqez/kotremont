# Proposal

## Why

The project declares `vite-plugin-sitemap` but does not use it, while TanStack Start already supports sitemap generation as part of its prerender pipeline. Using the framework's native sitemap support removes an unnecessary dependency and keeps route discovery aligned with prerendered routes.

## What Changes

- Enable TanStack Start's built-in sitemap generation for the production site.
- Use `https://kotremont.com` as the sitemap host and generate `/sitemap.xml` during the existing prerender build.
- Remove the unused `vite-plugin-sitemap` dependency.

## Capabilities

### New Capabilities

- `sitemap`: Publish a sitemap of discovered prerendered site routes using absolute canonical URLs.

### Modified Capabilities

None.

## Impact

The sitemap behavior is configured in `vite.config.ts`; `package.json` and the Bun lockfile lose `vite-plugin-sitemap`. Production builds will emit `dist/client/sitemap.xml` for Wrangler's static asset directory.
