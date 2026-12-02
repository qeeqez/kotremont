# Spec Delta

## ADDED Requirements

### Requirement: Publish structured breadcrumb navigation on inner pages

Each indexable inner page with a visible breadcrumb trail SHALL expose a matching `BreadcrumbList` in JSON-LD, with ordered positions, labels, and canonical absolute URLs for each breadcrumb item.

#### Scenario: A crawler reads an inner page

- **WHEN** a crawler reads an indexable inner page that displays breadcrumbs
- **THEN** it finds a `BreadcrumbList` JSON-LD matching the visible breadcrumb hierarchy and ending with the current page
