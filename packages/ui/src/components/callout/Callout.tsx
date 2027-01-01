
import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Callout.css";

export type CalloutVariant =
  | "default"
  | "info"
  | "success"
  | "warning"
  | "danger";

export type CalloutSize = "sm" | "md" | "lg";

export interface CalloutProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  variant?: CalloutVariant;
  size?: CalloutSize;
  dismissible?: boolean;
  onDismiss?: () => void;
  actions?: ReactNode;
  children?: ReactNode;
}

const variantIcons: Record<CalloutVariant, ReactNode> = {
  default: "●",
  info: "ⓘ",
  success: "✓",
  warning: "!",
  danger: "×",
};

export const Callout = forwardRef<HTMLDivElement, CalloutProps>(
  (
    {
      title,
      description,
      icon,
      variant = "default",
      size = "md",
      dismissible = false,
      onDismiss,
      actions,
      children,
      className = "",
      ...props
    },
    ref
  ) => {
    const [visible, setVisible] = useState(true);

    const rootClasses = [
      "infinity-callout",
      `infinity-callout--${variant}`,
      `infinity-callout--${size}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const handleDismiss = () => {
      setVisible(false);
      onDismiss?.();
    };

    if (!visible) return null;

    return (
      <div
        ref={ref}
        className={rootClasses}
        role={
          variant === "danger" || variant === "warning"
            ? "alert"
            : "note"
        }
        {...props}
      >
        <div className="infinity-callout__icon" aria-hidden="true">
          {icon ?? variantIcons[variant]}
        </div>

        <div className="infinity-callout__content">
          {title && (
            <div className="infinity-callout__title">
              {title}
            </div>
          )}

          {(description || children) && (
            <div className="infinity-callout__description">
              {description ?? children}
            </div>
          )}

          {actions && (
            <div className="infinity-callout__actions">
              {actions}
            </div>
          )}
        </div>

        {dismissible && (
          <button
            type="button"
            className="infinity-callout__dismiss"
            aria-label="Dismiss callout"
            onClick={handleDismiss}
          >
            ×
          </button>
        )}
      </div>
    );
  }
);

Callout.displayName = "Callout";
