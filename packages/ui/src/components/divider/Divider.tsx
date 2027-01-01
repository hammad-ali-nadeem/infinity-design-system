
import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Divider.css";

export type DividerOrientation = "horizontal" | "vertical";
export type DividerVariant = "solid" | "dashed" | "dotted";
export type DividerSpacing = "none" | "sm" | "md" | "lg";

export interface DividerProps
  extends HTMLAttributes<HTMLDivElement> {
  orientation?: DividerOrientation;
  variant?: DividerVariant;
  spacing?: DividerSpacing;
  children?: ReactNode;
  decorative?: boolean;
}

export const Divider = forwardRef<HTMLDivElement, DividerProps>(
  (
    {
      orientation = "horizontal",
      variant = "solid",
      spacing = "md",
      children,
      decorative = false,
      className = "",
      ...rest
    },
    ref
  ) => {
    const classes = [
      "infinity-divider",
      `infinity-divider--${orientation}`,
      `infinity-divider--${variant}`,
      `infinity-divider--spacing-${spacing}`,
      children && orientation === "horizontal"
        ? "infinity-divider--with-content"
        : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        {...rest}
        ref={ref}
        className={classes}
        role={decorative ? "presentation" : "separator"}
        aria-orientation={
          decorative ? undefined : orientation
        }
        style={
          {
            ...rest.style,
          } as CSSProperties
        }
      >
        {children && orientation === "horizontal" && (
          <span className="infinity-divider__content">
            {children}
          </span>
        )}
      </div>
    );
  }
);

Divider.displayName = "Divider";
