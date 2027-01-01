# @infinity/icons

The custom icon-font package for the Infinity design system.

## Install

```bash
pnpm add @infinity/icons
```

## Import the font stylesheet once

```tsx
import "@infinity/icons/style.css";
```

## Use icons

```tsx
import { InfinityIcon } from "@infinity/icons";

<InfinityIcon name="infinity-home" />
<InfinityIcon name="infinity-user-alt" size="lg" />
<InfinityIcon name="infinity-settings" size={28} color="#2563eb" />
<InfinityIcon name="infinity-search" label="Search" />
```

Decorative icons are hidden from assistive technology by default. Provide `label` for meaningful icons.

## Browse the catalogue

```tsx
import { iconNames, iconMap } from "@infinity/icons";
```

`iconNames` contains all public names. `iconMap` maps each public name to its font codepoint.

## Naming convention

The first generated glyph uses the base icon name (for example, `infinity-home`). The second variant uses `-alt` (for example, `infinity-home-alt`). Existing meaningful numbers within an icon name are preserved, such as `infinity-building-2`.

## Font assets

The package includes WOFF2, WOFF and TTF. WOFF2 is preferred by browsers; the other formats are fallbacks.
