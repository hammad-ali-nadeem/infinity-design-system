
import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./HelperText.css";

export type HelperTextSize = "sm" | "md" | "lg";

export type HelperTextVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info";

export interface HelperTextProps
  extends HTMLAttributes<HTMLParagraphElement> {
  size?: HelperTextSize;
  variant?: HelperTextVariant;
  icon?: ReactNode;
}

export const HelperText = forwardRef<
  HTMLParagraphElement,
  HelperTextProps
>(function HelperText(
  {
    size = "sm",
    variant = "default",
    icon,
    className,
    children,
    ...props
  },
  ref,
) {
  const classes = [
    "ds-helper-text",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <p
      ref={ref}
      className={classes}
      data-size={size}
      data-variant={variant}
      {...props}
    >
      {icon ? (
        <span className="ds-helper-text__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}

      <span className="ds-helper-text__content">
        {children}
      </span>
    </p>
  );
});

HelperText.displayName = "HelperText";

export default HelperText;
