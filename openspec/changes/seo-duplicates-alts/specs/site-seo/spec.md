## ADDED Requirements

### Requirement: Serve crawler-facing markdown duplicates as non-indexable

The static deployment SHALL serve `X-Robots-Tag: noindex` for every generated markdown twin (`*.md`), `llms.txt`, and `llms-full.txt` at every depth they are generated, while keeping them fetchable (HTTP 200). Indexable HTML pages SHALL NOT match any `noindex` header rule, and no URL SHALL match more than one `Cache-Control` rule.

#### Scenario: A crawler requests a markdown twin

- **WHEN** a crawler requests any generated `*.md` twin (e.g. `/about.md`, `/tr/services.md`, `/tr/services/interior.md`)
- **THEN** the response carries `X-Robots-Tag: noindex` and remains fetchable

#### Scenario: A consumer fetches the llms indexes

- **WHEN** a client requests `/llms.txt`, `/llms-full.txt`, or their per-locale variants
- **THEN** the response is fetchable and carries `X-Robots-Tag: noindex`

#### Scenario: Indexable pages stay indexable

- **WHEN** a crawler requests any canonical HTML page
- **THEN** the response carries no `X-Robots-Tag: noindex` header
