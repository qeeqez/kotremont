# Spec Delta

## ADDED Requirements

### Requirement: Publish VideoObject and CollectionPage structured data for projects

Each published `/projects/{slug}` video page SHALL emit valid `VideoObject` JSON-LD matching visible page content and public media URLs, and `/projects` SHALL emit `CollectionPage` + `ItemList` JSON-LD referencing published projects.

#### Scenario: Crawler reads a project video page

- **WHEN** a crawler inspects the server-rendered HTML of `/projects/{slug}` for a video project
- **THEN** it finds valid `VideoObject` JSON-LD with `name`, `description`, `thumbnailUrl`, `uploadDate`, `duration`, and public `contentUrl` or `embedUrl`
- **AND** `BreadcrumbList` JSON-LD matches the visible breadcrumb trail (`Home → Projects → {Project}`)

#### Scenario: Crawler reads the projects index

- **WHEN** a crawler inspects `/projects`
- **THEN** it finds `CollectionPage` JSON-LD with an `ItemList` linking each published `/projects/{slug}` URL and matching `inLanguage`
