# Development workflow

Use OpenSpec for repository development. Before changing product code, configuration, or supporting documentation, inspect the active changes and existing specs with `openspec list --json` and `openspec list --specs`.

For each requested change, create or continue a spec-driven change. Complete its proposal, behavior spec deltas, design when needed, and implementation tasks before editing source. If implementation is requested, use the OpenSpec apply workflow, keep task checkboxes current, and verify the result. Archive completed changes so the main specs reflect implemented behavior.

Use `skip_specs: true` only for work with no product behavior change, such as pure refactors, formatting, or tooling maintenance. Do not invent product requirements for those changes. Keep the OpenSpec config on the `spec-driven` schema unless the user requests a different workflow.
