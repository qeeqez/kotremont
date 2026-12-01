## ADDED Requirements

### Requirement: Identify the site when saved to a device

The website SHALL publish a Russian-language web app manifest with a stable root identity and recognizable branded icons, including an icon suitable for platform masking.

#### Scenario: A browser reads the manifest

- **WHEN** a browser loads the manifest linked by the site
- **THEN** it can resolve the root launch URL, declared icon files, and shortcuts to the service catalog and contacts
