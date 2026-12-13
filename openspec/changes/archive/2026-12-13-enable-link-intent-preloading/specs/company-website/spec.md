# Spec Delta

## ADDED Requirements

### Requirement: Preload internal navigation routes on user intent

Internal navigation links SHALL preload their destination route chunk and static loader data on user intent (hover, focus, or touch start) while keeping preloaded static route data fresh across repeated intents and subsequent clicks. Cross-locale switcher links in the footer SHALL remain full-document navigations so each locale loads its dedicated client translation bundle.

#### Scenario: Visitor hovers or focuses an internal navigation link

- **WHEN** a visitor hovers, focuses, or touches an internal navigation link in any supported locale
- **THEN** the client router preloads the destination route module and static loader data before navigation occurs
- **AND** repeating the hover or clicking the link within the preload freshness window reuses the preloaded match without re-running static loaders

#### Scenario: Visitor selects a different locale in the footer

- **WHEN** a visitor activates a locale link in the footer language switcher
- **THEN** the browser performs a full-document navigation rather than client-side route preloading or SPA transition
