# Spec Delta: site-markdown

## MODIFIED Requirements

### Requirement: Publish Markdown for canonical public pages

The production site SHALL publish static Markdown for each substantive canonical page with exactly one top-level H1 heading, derived from its rendered main content without adding business claims. Static Markdown and `llms*.txt` files SHALL be served with UTF-8 `Content-Type`, cache headers, and `X-Robots-Tag: noindex, follow`.

#### Scenario: A client requests a page representation

- **WHEN** a client requests the Markdown URL for a canonical public page
- **THEN** the production static output contains the page's substantive rendered content with a single `# ` H1 heading and a canonical page reference
- **AND** the response includes `Content-Type: text/markdown; charset=utf-8` and `X-Robots-Tag: noindex, follow`

#### Scenario: A page is a redirect or has no substantive content

- **WHEN** a route redirects or is not a canonical indexable content page
- **THEN** it is omitted from Markdown page output and the discovery indexes

#### Scenario: An agent fetches llms discovery files

- **WHEN** an AI agent requests `/llms.txt`, `/llms-full.txt`, or a locale variant
- **THEN** the response is HTTP 200 with `Content-Type: text/plain; charset=utf-8`, cache headers, and `X-Robots-Tag: noindex, follow`
