# Proposal

## Why

Enable React Compiler through the project's Vite Plus React plugin so eligible components can receive compiler optimizations. The compiler requires the optional `oxc-transform-react` peer dependency at a version supported by the installed plugin.

## What Changes

- Enable the React compiler with `react({compiler: true})`.
- Add the newest `oxc-transform-react` version within the plugin's supported peer range.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. This is a build tooling change with no intentional product behavior change.

## Impact

Affected files are `vite.config.ts`, `package.json`, and `bun.lock`.
