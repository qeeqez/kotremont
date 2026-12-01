# Design

## Context

The existing TanStack Start plugin is configured to prerender and crawl links. The site is served from `kotremont.com`, and Wrangler publishes `dist/client` as its assets directory.

## Goals / Non-Goals

**Goals:**

- Generate the sitemap as part of the existing TanStack Start prerender build.
- Keep sitemap route discovery in the same pipeline that discovers prerendered routes.

**Non-Goals:**

- Add sitemap metadata beyond TanStack Start's built-in route-derived output.
- Change which routes are prerendered or the site's canonical host.

## Decisions

- Configure the `sitemap` option on `tanstackStart` with `enabled: true` and `host: "https://kotremont.com"`. TanStack Start writes its sitemap into the client output, which Wrangler already serves as static assets.
- Retain existing prerender and crawl settings so the native sitemap uses the same discovered route set.
- Remove `vite-plugin-sitemap` because it is unused and duplicates sitemap functionality already provided by TanStack Start.

## Risks / Trade-offs

- [A route may not be discovered by prerender crawling] → The sitemap follows the existing prerender route discovery behavior; verify its generated entries after a production build.

## Migration Plan

Remove the unused package, enable native sitemap generation, build the site, and inspect `dist/client/sitemap.xml` for expected absolute URLs. Rollback by reverting the configuration and dependency changes together.
