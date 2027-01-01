
import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./EmptyState.css";

export type EmptyStateSize = "sm" | "md" | "lg";

export type EmptyStateVariant =
  | "default"
  | "bordered"
  | "minimal";

export interface EmptyStateProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  image?: ReactNode;
  action?: ReactNode;
  secondaryAction?: ReactNode;
  size?: EmptyStateSize;
  variant?: EmptyStateVariant;
}

export const EmptyState = forwardRef<
  HTMLDivElement,
  EmptyStateProps
>(
  (
    {
      title,
      description,
      icon,
      image,
      action,
      secondaryAction,
      size = "md",
      variant = "default",
      className = "",
      ...props
    },
    ref
  ) => {
    const rootClasses = [
      "infinity-empty-state",
      `infinity-empty-state--${size}`,
      `infinity-empty-state--${variant}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={ref}
        className={rootClasses}
        role="status"
        {...props}
      >
        {(image || icon) && (
          <div className="infinity-empty-state__visual">
            {image ?? (
              <div className="infinity-empty-state__icon">
                {icon}
              </div>
            )}
          </div>
        )}

        <div className="infinity-empty-state__content">
          <h3 className="infinity-empty-state__title">
            {title}
          </h3>

          {description && (
            <div className="infinity-empty-state__description">
              {description}
            </div>
          )}
        </div>

        {(action || secondaryAction) && (
          <div className="infinity-empty-state__actions">
            {action}
            {secondaryAction}
          </div>
        )}
      </div>
    );
  }
);

EmptyState.displayName = "EmptyState";
