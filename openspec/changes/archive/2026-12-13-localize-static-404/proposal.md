## Why

In production no Worker code runs: unknown addresses are served the single static edge fallback `public/404.html` (Cloudflare `not_found_handling: 404-page`). That page is Russian-only and its inline script prefixes the nav links using `navigator.language`, not the requested URL. A visitor on `/zh/nonexistent` (or the unprefixed Russian default) whose browser language is English therefore sees a Russian 404 and "Все услуги" sends them to `/en/services` — a different language from the one they were browsing.

The URL is the sole source of truth for locale everywhere else on the site (`strategy: ["url", "baseLocale"]`; Russian is unprefixed, every other locale has a `/{locale}/` prefix).

## What Changes

- The static fallback derives its locale from the first path segment: a supported non-default locale prefix (`/zh/nonexistent` → `zh`) selects that locale; anything else is the base locale (`ru`). `navigator.language` is no longer consulted.
- `scripts/generate-fallback-404.mjs` bakes the `fallback404_*` strings of every locale into the page. An inline script applies the detected locale: document title, `lang`/`dir` (RTL for `ar`/`fa`), heading, text, nav label, and nav links (`/zh/services`, `/zh/contact`). Russian remains the no-JS/server-rendered default, so the file is still valid without scripting.
- `public/404.html` is regenerated.

## Capabilities

### Modified Capabilities

- `site-seo`: the static not-found fallback is localized from the requested URL's locale prefix instead of being Russian-only with browser-language link prefixing.

## Out of Scope

- New catalog keys (reuses the existing `fallback404_*` keys, present in all 24 locales).
- Serving per-locale 404 files from the edge (not possible with a single Cloudflare `404-page` fallback).
- The SPA-rendered `NotFound` view, which already localizes through the router's locale rewrite.
