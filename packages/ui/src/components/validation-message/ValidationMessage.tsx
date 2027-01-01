
import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./ValidationMessage.css";

export type ValidationMessageVariant =
  | "error"
  | "success"
  | "warning"
  | "info";

export type ValidationMessageSize = "sm" | "md" | "lg";

export interface ValidationMessageProps
  extends HTMLAttributes<HTMLParagraphElement> {
  variant?: ValidationMessageVariant;
  size?: ValidationMessageSize;
  icon?: ReactNode;
}

export const ValidationMessage = forwardRef<
  HTMLParagraphElement,
  ValidationMessageProps
>(function ValidationMessage(
  {
    variant = "error",
    size = "sm",
    icon,
    className,
    children,
    ...props
  },
  ref,
) {
  const classes = [
    "ds-validation-message",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <p
      ref={ref}
      className={classes}
      data-variant={variant}
      data-size={size}
      role={variant === "error" ? "alert" : "status"}
      {...props}
    >
      {icon ? (
        <span
          className="ds-validation-message__icon"
          aria-hidden="true"
        >
          {icon}
        </span>
      ) : null}

      <span className="ds-validation-message__content">
        {children}
      </span>
    </p>
  );
});

ValidationMessage.displayName = "ValidationMessage";

export default ValidationMessage;
