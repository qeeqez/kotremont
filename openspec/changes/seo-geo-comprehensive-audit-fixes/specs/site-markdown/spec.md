# Spec Delta

## MODIFIED Requirements

### Requirement: Publish LLM discovery indexes

The production site SHALL publish a concise `/llms.txt` index and `/llms-full.txt` containing the page representations, plus locale-specific indexes for localized canonical pages. The root `/llms.txt` SHALL separate canonical root-locale pages from a dedicated languages section and include a concise factual business and service-area summary.

#### Scenario: An agent starts from llms.txt

- **WHEN** an agent reads `/llms.txt`
- **THEN** it finds a short site summary grounded in verified business facts (name, Antalya/Konyaaltı address, phone/WhatsApp, Russian/English/Turkish-speaking craftsmen, warranty up to 24 months)
- **AND** root-locale canonical page Markdown links are listed under the primary section while localized `llms.txt` links are grouped under a separate `## Languages` section
- **AND** no crawler directive or unsupported business promise is introduced

#### Scenario: An agent requests the combined content

- **WHEN** an agent reads `/llms-full.txt`
- **THEN** it can find the generated Markdown content of every page in the root locale
