# Design

## Context

TanStack Start's sitemap plugin is enabled in the Vite configuration. `PageIntro` is the shared renderer for inner-page breadcrumbs and supports an optional services parent. The root route already emits business JSON-LD.

## Goals / Non-Goals

**Goals:** Ensure generated sitemap metadata does not mistake build time for page edit time, and emit breadcrumb structured data from the same hierarchy shown to visitors.

**Non-Goals:** Assign editorial timestamps, change route indexing, alter breadcrumb appearance, or change business structured data.

## Decisions

- Omit sitemap `lastmod` by setting the plugin's last-modified feature off, rather than deriving per-page dates from source files. Source timestamps are not maintained as editorial page dates and would still be unreliable.
- Build a `BreadcrumbList` in `PageIntro` from its current title and parent. Use the fixed canonical origin and route constants so the JSON-LD hierarchy mirrors the visible links. Keep this data adjacent to the breadcrumb rendering to avoid drift.

## Risks / Trade-offs

- [The sitemap plugin option may be version-specific] → Check the installed TanStack Start plugin type or generated output and validate the production build.
- [Route links and schema could drift if hard-coded independently] → Construct both from the same parent/title props and canonical origin.
