# Proposal

## Why

Development has no repository-level agreement for recording intended behavior before implementation. OpenSpec is installed and initialized; making its spec-driven workflow explicit will keep plans reviewable and make future changes traceable to durable specifications.

## What Changes

- Make the `spec-driven` OpenSpec schema the required path for repository changes.
- Add repository instructions requiring a change plan before implementation and archive after completion.
- Keep OpenSpec's Codex skills and project configuration available in the repository.

## Capabilities

### New Capabilities

None. This change affects contributor workflow and tooling, not product behavior.

### Modified Capabilities

None.

## Impact

- `package.json` and `bun.lock` include the OpenSpec CLI as a development dependency.
- `openspec/config.yaml` and `.agents/skills/` configure OpenSpec for the repository and Codex.
- A root `AGENTS.md` establishes the repository's spec-driven development rule.
- OpenSpec change artifacts document this adoption.
