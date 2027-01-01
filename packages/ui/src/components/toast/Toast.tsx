
import {
  forwardRef,
  useEffect,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Toast.css";

export type ToastVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info";

export type ToastPosition =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "top-center"
  | "bottom-center";

export interface ToastProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  description?: ReactNode;
  variant?: ToastVariant;
  duration?: number;
  dismissible?: boolean;
  onClose?: () => void;
  action?: ReactNode;
  icon?: ReactNode;
}

const variantIcons: Record<ToastVariant, ReactNode> = {
  default: "●",
  success: "✓",
  warning: "!",
  danger: "×",
  info: "i",
};

export const Toast = forwardRef<HTMLDivElement, ToastProps>(
  (
    {
      title,
      description,
      variant = "default",
      duration = 5000,
      dismissible = true,
      onClose,
      action,
      icon,
      className = "",
      children,
      ...props
    },
    ref
  ) => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
      if (duration <= 0 || !onClose) return;

      const timeoutId = window.setTimeout(() => {
        setVisible(false);
        onClose();
      }, duration);

      return () => window.clearTimeout(timeoutId);
    }, [duration, onClose]);

    if (!visible) return null;

    const rootClasses = [
      "infinity-toast",
      `infinity-toast--${variant}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const handleClose = () => {
      setVisible(false);
      onClose?.();
    };

    return (
      <div
        ref={ref}
        className={rootClasses}
        role={variant === "danger" || variant === "warning" ? "alert" : "status"}
        aria-live={
          variant === "danger" || variant === "warning"
            ? "assertive"
            : "polite"
        }
        {...props}
      >
        <span className="infinity-toast__icon" aria-hidden="true">
          {icon ?? variantIcons[variant]}
        </span>

        <div className="infinity-toast__content">
          {title && (
            <div className="infinity-toast__title">{title}</div>
          )}

          {(description || children) && (
            <div className="infinity-toast__description">
              {description ?? children}
            </div>
          )}

          {action && (
            <div className="infinity-toast__action">
              {action}
            </div>
          )}
        </div>

        {dismissible && (
          <button
            type="button"
            className="infinity-toast__close"
            aria-label="Dismiss notification"
            onClick={handleClose}
          >
            ×
          </button>
        )}
      </div>
    );
  }
);

Toast.displayName = "Toast";
