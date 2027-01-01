import type { CSSProperties, HTMLAttributes } from "react";

import { iconMap, type IconName } from "./icon-map";

export type InfinityIconSize = "xs" | "sm" | "md" | "lg" | "xl";

export interface InfinityIconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Public icon name. Use iconNames for the complete generated catalogue. */
  name: IconName;
  /** Preset size or a custom CSS font-size value in pixels or another CSS unit. */
  size?: InfinityIconSize | number | string;
  /** Icon color. Defaults to currentColor. */
  color?: string;
  /** Accessible name for meaningful icons. Omit for decorative icons. */
  label?: string;
}

const sizeMap: Record<InfinityIconSize, string> = {
  xs: "12px",
  sm: "16px",
  md: "20px",
  lg: "24px",
  xl: "32px",
};

export function InfinityIcon({
  name,
  size = "md",
  color = "currentColor",
  label,
  className,
  style,
  ...props
}: InfinityIconProps) {
  const codePoint = iconMap[name];
  const fontSize = typeof size === "number" ? `${size}px` : sizeMap[size as InfinityIconSize] ?? size;

  const iconStyle: CSSProperties = {
    ...style,
    fontSize,
    color,
  };

  const classes = ["infinity-icon", className].filter(Boolean).join(" ");

  return (
    <span
      {...props}
      className={classes}
      style={iconStyle}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {String.fromCodePoint(codePoint)}
    </span>
  );
}

export default InfinityIcon;
