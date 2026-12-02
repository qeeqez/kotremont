# site-markdown Specification

## Purpose

Provide accurate, fetchable Markdown representations of the site's canonical public content and a compact index that helps agents locate it.

## ADDED Requirements

### Requirement: Publish Markdown for canonical public pages

The production site SHALL publish static Markdown for each substantive canonical page, derived from its rendered main content and preserving headings, paragraphs, lists, and links without adding business claims.

#### Scenario: A client requests a page representation

- **WHEN** a client requests the Markdown URL for a canonical public page
- **THEN** the production static output contains the page's substantive rendered content as Markdown
- **AND** the Markdown includes a canonical page reference

#### Scenario: A page is a redirect or has no substantive content

- **WHEN** a route redirects or is not a canonical indexable content page
- **THEN** it is omitted from Markdown page output and the discovery indexes

### Requirement: Publish LLM discovery indexes

The production site SHALL publish a concise `/llms.txt` index and `/llms-full.txt` containing the page representations. The site SHALL publish additional locale-specific indexes when localized canonical pages exist.

#### Scenario: An agent starts from llms.txt

- **WHEN** an agent reads `/llms.txt`
- **THEN** it finds a short site summary and links to the Markdown representations of canonical pages
- **AND** no crawler directive or unsupported business promise is introduced

#### Scenario: An agent requests the combined content

- **WHEN** an agent reads `/llms-full.txt`
- **THEN** it can find the generated Markdown content of every page in the root locale

### Requirement: Advertise Markdown alternates

Each canonical HTML page SHALL advertise its Markdown representation through link metadata.

#### Scenario: A client inspects page metadata

- **WHEN** a client reads an HTML canonical public page
- **THEN** it can discover the corresponding Markdown alternate from link metadata
