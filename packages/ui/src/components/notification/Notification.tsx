
import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Notification.css";

export type NotificationVariant =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info";

export type NotificationSize = "sm" | "md" | "lg";

export interface NotificationProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  timestamp?: ReactNode;
  icon?: ReactNode;
  avatar?: ReactNode;
  variant?: NotificationVariant;
  size?: NotificationSize;
  unread?: boolean;
  dismissible?: boolean;
  onDismiss?: () => void;
  actions?: ReactNode;
  onClick?: () => void;
}

export const Notification = forwardRef<
  HTMLDivElement,
  NotificationProps
>(
  (
    {
      title,
      description,
      timestamp,
      icon,
      avatar,
      variant = "default",
      size = "md",
      unread = false,
      dismissible = false,
      onDismiss,
      actions,
      onClick,
      className = "",
      ...props
    },
    ref
  ) => {
    const rootClasses = [
      "infinity-notification",
      `infinity-notification--${variant}`,
      `infinity-notification--${size}`,
      unread && "infinity-notification--unread",
      onClick && "infinity-notification--interactive",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={ref}
        className={rootClasses}
        role={onClick ? "button" : "article"}
        tabIndex={onClick ? 0 : undefined}
        onClick={onClick}
        onKeyDown={(event) => {
          if (!onClick) return;

          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onClick();
          }
        }}
        {...props}
      >
        {(avatar || icon) && (
          <div className="infinity-notification__visual">
            {avatar ?? (
              <span className="infinity-notification__icon">
                {icon}
              </span>
            )}
          </div>
        )}

        <div className="infinity-notification__content">
          <div className="infinity-notification__header">
            <div className="infinity-notification__title">
              {title}
            </div>

            {unread && (
              <span
                className="infinity-notification__unread-dot"
                aria-label="Unread"
              />
            )}
          </div>

          {description && (
            <div className="infinity-notification__description">
              {description}
            </div>
          )}

          {timestamp && (
            <div className="infinity-notification__timestamp">
              {timestamp}
            </div>
          )}

          {actions && (
            <div
              className="infinity-notification__actions"
              onClick={(event) => event.stopPropagation()}
            >
              {actions}
            </div>
          )}
        </div>

        {dismissible && (
          <button
            type="button"
            className="infinity-notification__dismiss"
            aria-label="Dismiss notification"
            onClick={(event) => {
              event.stopPropagation();
              onDismiss?.();
            }}
          >
            ×
          </button>
        )}
      </div>
    );
  }
);

Notification.displayName = "Notification";
