# Proposal

## Why

The Ink and White values are repeated in generated documents and social cards. Similar controls also maintain parallel CSS rules. A branding change can easily miss one of these copies.

## What Changes

Share palette values and versioned brand URLs across renderers. Reuse common classes for actions, dialogs and repeated page elements. Verify consistency with the standalone assets.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. Existing appearance and interactions are preserved.

## Impact

The app stylesheet, document metadata, social card renderer, static error page generator and components share the same brand definitions. No new dependencies.
