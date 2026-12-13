## Context

Cloudflare Workers Static Assets with `not_found_handling: "404-page"` serves exactly one file (`/404.html`) for every unmatched path, with status 404, regardless of locale prefix. No Worker runs in production, so per-locale selection can only happen in the browser.

## Decisions

- **Locale source: URL path, not browser language.** Matches the router (`strategy: ["url", "baseLocale"]`); `/zh/x` → zh, `/x` → ru. Rejected: keeping `navigator.language` as a fallback — it is the bug being fixed and would make unprefixed (Russian) URLs flip language.
- **Bake all locales into the file; swap text client-side.** The generator reads each `messages/{locale}.json` (`fallback404_*` keys) and embeds them as JSON in the inline script. Rejected: 24 static files — the edge serves only one fallback. Cost is ~24 × 6 short strings (a few KB).
- **Russian stays the markup default.** Crawlers/no-JS see the same noindex Russian page as before; the page remains `noindex` and absent from the sitemap.
- **Direction.** Set `dir="rtl"` for `ar` and `fa` so the localized text renders correctly; the generator derives RTL locales from a small constant list.
- **Link construction.** Prefix `/{locale}` only for non-base locales (`/zh/services`), keeping base-locale links unprefixed (`/services`).
