
import {
  forwardRef,
  type ButtonHTMLAttributes,
  type ReactNode,
} from "react";

import "./IconButton.css";

export type IconButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";

export type IconButtonSize = "sm" | "md" | "lg" | "xl";

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  loading?: boolean;
  tooltip?: string;
}

export const IconButton = forwardRef<
  HTMLButtonElement,
  IconButtonProps
>(
  (
    {
      icon,
      label,
      variant = "ghost",
      size = "md",
      loading = false,
      tooltip,
      disabled,
      className = "",
      type = "button",
      ...rest
    },
    ref
  ) => {
    const classes = [
      "infinity-icon-button",
      `infinity-icon-button--${variant}`,
      `infinity-icon-button--${size}`,
      loading ? "infinity-icon-button--loading" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <button
        {...rest}
        ref={ref}
        type={type}
        className={classes}
        disabled={disabled || loading}
        aria-label={label}
        aria-busy={loading || undefined}
        title={tooltip || label}
      >
        {loading ? (
          <span
            className="infinity-icon-button__spinner"
            aria-hidden="true"
          />
        ) : (
          <span
            className="infinity-icon-button__icon"
            aria-hidden="true"
          >
            {icon}
          </span>
        )}
      </button>
    );
  }
);

IconButton.displayName = "IconButton";
