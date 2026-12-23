# Infinity Solution — Milestone 1 Starter

This repository is the initial foundation for Infinity Design and Infinity UI.

## Requirements
- Node.js 20.19+ or 22.12+
- pnpm 9+

## Setup
```bash
corepack enable
corepack prepare pnpm@9.15.5 --activate
pnpm install
pnpm tokens:build
```

## Milestone 1 scope
- Monorepo foundation
- Canonical design tokens
- Generated CSS custom properties
- Figma foundations specification
- Initial neutral theme contract

## Important
The `tokens/source/tokens.json` file is the canonical token source for this milestone.
Figma Variables should mirror these tokens. Do not independently invent token values in Figma.
