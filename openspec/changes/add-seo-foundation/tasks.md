# Tasks

## 1. Search crawling

- [ ] 1.1 Add the sitemap directive to `robots.txt`, mark the placeholder blog `noindex`, and exclude it from the sitemap; verify the production XML omits `/blog` and robots.txt points to the generated sitemap.

## 2. Page metadata and structured data

- [ ] 2.1 Add shared route metadata for canonical URLs, unique titles/descriptions, Open Graph, and Twitter cards; verify rendered prerendered HTML contains the page-specific tags and absolute image URL.
- [ ] 2.2 Add truthful LocalBusiness and WebSite JSON-LD plus a 1200×630 social image; verify the rendered JSON-LD parses and the image has the declared dimensions.

## 3. Indexable page content and integration

- [ ] 3.1 Replace services/contact placeholders with existing factual site details and improve content image alt text; verify `vp check` and the production build pass and all indexable routes appear in the sitemap.
