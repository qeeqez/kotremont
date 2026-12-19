## ADDED Requirements

### Requirement: Mark SPA-rendered not-found views as non-indexable

SPA-rendered not-found views (unknown addresses and loader-triggered `notFound()`) SHALL render a localized title, a localized description, and a `noindex,nofollow` robots directive in the document head. Indexable pages SHALL NOT carry a `noindex` robots directive.

#### Scenario: SPA navigation reaches an unknown address

- **WHEN** the router renders the not-found view for an address that matches no page route
- **THEN** the document head contains a non-empty localized `<title>`, a localized description meta, and `<meta name="robots" content="noindex,nofollow">`

#### Scenario: A visitor opens an unknown service slug

- **WHEN** a visitor opens `/services/<unknown-slug>`
- **THEN** the loader throws `notFound()`, the not-found view renders, and the document head contains the same 404 title, description, and `noindex,nofollow` robots directive

#### Scenario: Indexable pages stay indexable

- **WHEN** a crawler reads the prerendered HTML of any indexable page
- **THEN** the document contains exactly one non-empty `<title>`, the page-specific description, and no `noindex` robots directive

### Requirement: Guarantee a default document title and description

The root route head SHALL provide a default title and description so that any route without its own head never emits an empty `<title>`.

#### Scenario: A route without head is rendered

- **WHEN** a route with no `head` export (e.g. the `/blog` redirect) is rendered
- **THEN** the document head still contains a non-empty `<title>` and a description meta from the root fallback
