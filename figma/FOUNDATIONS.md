# Infinity Design — Figma Foundations

## File and page structure
Create one Figma library file named **Infinity Design System** with these pages:

1. `00 — Cover & Guidelines`
2. `01 — Foundations`
3. `02 — Icons`
4. `03 — Actions`
5. `04 — Forms`
6. `05 — Data Display`
7. `06 — Navigation`
8. `07 — Feedback`
9. `08 — Layout`
10. `09 — Advanced`
11. `10 — Templates`

## Variables
Create collections:
- `Primitive`: raw palette values.
- `Semantic`: light and dark modes.
- `Spacing`: spacing scale.
- `Radius`: corner radii.
- `Typography`: font sizes and weights where supported.
- `Elevation`: shadow/elevation values.

Use modes `Light` and `Dark` in the Semantic collection. Keep primitive values independent from themes.

## Naming convention
Use slash-separated names:
- `color/primitive/blue/600`
- `color/semantic/text`
- `space/4`
- `radius/md`
- `typography/size/lg`

## Component conventions
- Component names: `Button`, `Input`, `Card`, etc.
- Variants use explicit properties such as `Variant=Primary`, `Size=MD`, `State=Default`.
- Use Auto Layout for all components where practical.
- Define default, hover, focus, active, disabled, loading and error states where relevant.
- Keep component anatomy and layer names consistent with React component anatomy.

## Visual direction
Start with a neutral, accessible base. Visual styles are theme presets, not separate component implementations:
- Modern
- Enterprise
- Material-inspired
- Classic

## Accessibility
Use contrast-checked semantic colors. Do not communicate status through color alone. Include focus states and adequate touch targets.

## Synchronization
The JSON token source in `tokens/src/tokens.json` is canonical for Milestone 1. Mirror its names and values in Figma Variables. Later milestones may automate synchronization through Tokens Studio or the Figma API.
