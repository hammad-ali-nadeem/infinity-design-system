
import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Badge.css";

export type BadgeVariant =
  | "neutral"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info";

export type BadgeSize = "sm" | "md" | "lg";

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  pill?: boolean;
  dot?: boolean;
  children: ReactNode;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = "neutral",
      size = "md",
      pill = false,
      dot = false,
      children,
      className = "",
      ...rest
    },
    ref
  ) => {
    const classes = [
      "infinity-badge",
      `infinity-badge--${variant}`,
      `infinity-badge--${size}`,
      pill ? "infinity-badge--pill" : "",
      dot ? "infinity-badge--with-dot" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <span
        {...rest}
        ref={ref}
        className={classes}
      >
        {dot && (
          <span
            className="infinity-badge__dot"
            aria-hidden="true"
          />
        )}

        <span className="infinity-badge__content">
          {children}
        </span>
      </span>
    );
  }
);

Badge.displayName = "Badge";
