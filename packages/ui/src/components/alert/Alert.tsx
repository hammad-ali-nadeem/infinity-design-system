
import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Alert.css";

export type AlertVariant =
  | "info"
  | "success"
  | "warning"
  | "danger";

export type AlertSize = "sm" | "md" | "lg";

export interface AlertProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  variant?: AlertVariant;
  size?: AlertSize;
  title?: ReactNode;
  children?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
  dismissible?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      variant = "info",
      size = "md",
      title,
      children,
      icon,
      action,
      dismissible = false,
      open,
      defaultOpen = true,
      onOpenChange,
      className = "",
      ...rest
    },
    ref
  ) => {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);

    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;

    const handleDismiss = () => {
      if (!isControlled) {
        setInternalOpen(false);
      }

      onOpenChange?.(false);
    };

    if (!isOpen) {
      return null;
    }

    const classes = [
      "infinity-alert",
      `infinity-alert--${variant}`,
      `infinity-alert--${size}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        {...rest}
        ref={ref}
        className={classes}
        role={variant === "danger" ? "alert" : "status"}
        aria-live={variant === "danger" ? "assertive" : "polite"}
      >
        {icon && (
          <div className="infinity-alert__icon" aria-hidden="true">
            {icon}
          </div>
        )}

        <div className="infinity-alert__content">
          {title && (
            <div className="infinity-alert__title">
              {title}
            </div>
          )}

          {children && (
            <div className="infinity-alert__description">
              {children}
            </div>
          )}

          {action && (
            <div className="infinity-alert__action">
              {action}
            </div>
          )}
        </div>

        {dismissible && (
          <button
            type="button"
            className="infinity-alert__dismiss"
            aria-label="Dismiss alert"
            onClick={handleDismiss}
          >
            <span aria-hidden="true">×</span>
          </button>
        )}
      </div>
    );
  }
);

Alert.displayName = "Alert";
