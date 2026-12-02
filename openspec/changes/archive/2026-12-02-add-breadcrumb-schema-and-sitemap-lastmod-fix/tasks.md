# Tasks

## 1. Sitemap freshness metadata

- [x] 1.1 Configure sitemap generation to omit unavailable/unreliable modification timestamps and verify the option against the installed plugin configuration.
- [x] 1.2 Build the production site and verify sitemap URLs remain present while entries omit `<lastmod>`.

## 2. Breadcrumb structured data

- [x] 2.1 Add BreadcrumbList JSON-LD to the shared inner-page breadcrumb component, matching its displayed hierarchy and verify generated route documents include canonical item URLs.
- [x] 2.2 Validate the change artifacts and run the relevant project checks for the sitemap and route rendering.
