## REMOVED Requirements

### Requirement: Review ItemList structured data on the reviews page is removed

The `/reviews` page SHALL NOT emit `Review` (or `ItemList` of `Review`) JSON-LD. It SHALL keep emitting `BreadcrumbList` and the standard per-page SEO metadata.

#### Scenario: Search Console validates the reviews page

- **WHEN** Google re-crawls any locale variant of `/reviews`
- **THEN** no `Review`-snippet critical issues (missing `author`, missing `reviewRating`) are reported
