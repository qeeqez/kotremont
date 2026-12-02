# Design

## Context

TanStack Start prerenders canonical public routes during the Vite build. The generated HTML already contains the rendered page body and page-specific canonical metadata. A post-build script can use this output as the source of truth and avoid maintaining a second hand-authored content copy.

The canonical content set is read from the production-generated sitemap, which already reflects the indexable public routes and excludes redirects and non-page resources. `/blog` redirects to `/` and is not a separate content page.

## Decisions

- Run a Node post-build generator from the package build script. Do not alter runtime routing.
- Read canonical page URLs from generated sitemap files, including sitemap indexes, map each URL to its prerendered HTML document, extract `<main id="main">`, and convert rendered semantic elements into Markdown. The converter handles the tags used in this site's content and decodes HTML entities.
- Write adjacent `.md` files alongside static output and add `link rel=alternate` metadata to each canonical HTML document.
- Group rendered pages by their `<html lang>` value. Generate the root discovery files for the base language and localized index/full files under each locale path, using each prerendered homepage description for its summary.
- Exclude breadcrumb navigation, buttons, images as prose, hidden gallery/dialog content, `noscript`, `aria-hidden` content, framework state, script/style content, and redirect routes. Preserve meaningful service navigation and actual text including FAQ answers that exist in rendered HTML.

## Risks and mitigations

- Build output route layout may change. Resolve expected files from generated sitemap URLs and fail the build if a canonical page is missing.
- A limited HTML-to-Markdown converter could lose semantics. Cover the semantic tags used by the rendered pages and verify generated output against source pages during production build review.
- Build output may contain embedded serialized data. Restrict extraction to the main element and remove scripts/styles before conversion.
