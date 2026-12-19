## Why

Search engines use `<lastmod>` to decide when to recrawl. The sitemap index and all 24 locale sitemaps (240 URLs) currently omit `<lastmod>`, so crawlers get no freshness signal for any page.

## What Changes

- Add `<lastmod>` to every `<sitemap>` entry in `/sitemap.xml` and every `<url>` entry in each `/sitemap-{locale}.xml`, using the build date (UTC, `YYYY-MM-DD`) as the deterministic source — documented in code and spec.
- Keep existing `<loc>` values and hreflang/`x-default` alternate logic unchanged.
- Verify (no behavior change expected): all 24 locale sitemap routes + index emit `application/xml`, localized manifests (`/manifest.json`, `/{locale}/manifest.json`) prerender with localized `start_url` and root-relative icons, `robots.txt` stays valid, and `llms.txt` remains discoverable.

## Capabilities

### Modified Capabilities

- `sitemap`: Sitemap entries carry a build-date modification timestamp as the freshness signal.
