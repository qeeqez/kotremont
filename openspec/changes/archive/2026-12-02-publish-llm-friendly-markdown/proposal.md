# Proposal

## Why

The site currently exposes its public information through rendered HTML only. Crawlers and language model clients benefit from clean, directly fetchable Markdown that faithfully represents the content visitors see.

## What Changes

- Publish `.md` versions of each canonical indexable page from the production prerendered page content.
- Publish root `llms.txt` as a compact directory and `llms-full.txt` containing the available page Markdown.
- Link HTML pages to their Markdown alternate and to the discovery file.
- Include only canonical pages with substantive content; exclude the `/blog` redirect.

## Capabilities

### New Capabilities

- `site-markdown`: Static Markdown page representations and discovery indexes for public canonical content.

### Modified Capabilities

None.

## Impact

Adds a post-build generator and package build hook. Generated artifacts are static files in the production output; no runtime endpoint or crawler policy changes are required.
