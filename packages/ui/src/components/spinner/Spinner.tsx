
import {
  forwardRef,
  type HTMLAttributes,
} from "react";

import "./Spinner.css";

export type SpinnerSize = "sm" | "md" | "lg" | "xl";
export type SpinnerVariant = "primary" | "current" | "white";

export interface SpinnerProps
  extends HTMLAttributes<HTMLSpanElement> {
  size?: SpinnerSize;
  variant?: SpinnerVariant;
  label?: string;
  thickness?: number;
}

export const Spinner = forwardRef<HTMLSpanElement, SpinnerProps>(
  (
    {
      size = "md",
      variant = "primary",
      label = "Loading",
      thickness = 3,
      className = "",
      ...rest
    },
    ref
  ) => {
    const classes = [
      "infinity-spinner",
      `infinity-spinner--${size}`,
      `infinity-spinner--${variant}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <span
        {...rest}
        ref={ref}
        className={classes}
        role="status"
        aria-label={label}
      >
        <svg
          className="infinity-spinner__svg"
          viewBox="0 0 50 50"
          aria-hidden="true"
          focusable="false"
        >
          <circle
            className="infinity-spinner__track"
            cx="25"
            cy="25"
            r="20"
            fill="none"
            strokeWidth={thickness}
          />

          <circle
            className="infinity-spinner__indicator"
            cx="25"
            cy="25"
            r="20"
            fill="none"
            strokeWidth={thickness}
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }
);

Spinner.displayName = "Spinner";
