# Design

## Context

The repository now has the OpenSpec CLI as a dev dependency, `openspec/config.yaml` selects the `spec-driven` schema, and project-scoped Codex OpenSpec skills are installed. There are no existing capability specs or root `AGENTS.md`. See proposal.md for the motivation and scope.

## Goals / Non-Goals

**Goals:**

- Make OpenSpec the default process for planning, implementing, and completing repository changes.
- Keep instructions concise and aligned with the installed OpenSpec skills and configured schema.
- Allow changes with no user-visible behavior impact to use `skip_specs: true` rather than inventing product requirements.

**Non-Goals:**

- Create baseline specs for existing product behavior in this tooling adoption.
- Change runtime behavior, package scripts, or CI workflows.

## Decisions

- Add a root `AGENTS.md` that directs future repository work through OpenSpec: inspect current specs and active changes, prepare proposal/spec/design/tasks before implementation, use the apply workflow to implement, verify, and archive completed changes.
- Keep `openspec/config.yaml` on the initialized `spec-driven` schema and commit the project-scoped Codex skills so the workflow is available to contributors using this repository.
- Mark this adoption change `skip_specs: true`: it changes contributor workflow and tooling but introduces no product behavior requirements.

Alternatives considered: relying only on installed OpenSpec skills would make the workflow available but not clearly mandatory; adding global OpenSpec configuration would affect unrelated projects on this machine.

## Risks / Trade-offs

- [The workflow adds planning overhead to small fixes] → Keep pure refactors and tooling changes concise and use `skip_specs: true` only when behavior does not change.
- [Instructions can drift from the CLI workflow] → Reference the installed OpenSpec skills and configured schema rather than duplicating artifact templates.

## Migration Plan

1. Add the repository-level OpenSpec rule to `AGENTS.md`.
2. Validate the initialized OpenSpec root and confirm the generated skills are present.
3. Archive this completed adoption change so its status is recorded.
