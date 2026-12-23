# Milestone 1 — Acceptance Criteria

## Repository
- [ ] pnpm workspace installs successfully.
- [ ] Root scripts are documented.
- [ ] TypeScript strict mode is enabled.
- [ ] Generated and source files are separated.
- [ ] Git ignores build outputs and secrets.

## Design tokens
- [ ] Canonical JSON token source exists.
- [ ] Primitive and semantic colors are separate.
- [ ] Light and dark semantic modes exist.
- [ ] Spacing, typography, radius, border, shadow, breakpoint, motion and z-index scales exist.
- [ ] Token references resolve without cycles.
- [ ] CSS generation is deterministic.
- [ ] `pnpm tokens:check` detects stale generated CSS.

## Figma foundations
- [ ] Figma page structure is documented.
- [ ] Variable collections and modes are documented.
- [ ] Naming convention is documented.
- [ ] Component variant conventions are documented.
- [ ] Figma values match canonical token values.

## Product architecture
- [ ] Product boundaries are documented.
- [ ] Builder simple and advanced modes share one page schema.
- [ ] External-only backend strategy is documented.
- [ ] Export/self-host publishing strategy is documented.
- [ ] Security and accessibility requirements are documented.

## Milestone exit
Milestone 1 is complete when repository setup works locally, token CSS generates and validates, and Figma foundations are created and reconciled against the token source. Figma file creation and visual verification require access to the user's Figma workspace and are not performed by this starter archive.
