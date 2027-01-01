
import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Card.css";

export type CardPadding = "sm" | "md" | "lg";

export type CardVariant =
  | "default"
  | "info"
  | "success"
  | "warning"
  | "danger";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: CardPadding;
  variant?: CardVariant;
  bordered?: boolean;
  hoverable?: boolean;
  header?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      padding = "md",
      variant = "default",
      bordered = true,
      hoverable = false,
      header,
      footer,
      children,
      className = "",
      ...rest
    },
    ref
  ) => {
    const classes = [
      "infinity-card",
      `infinity-card--${padding}`,
      `infinity-card--${variant}`,
      bordered ? "infinity-card--bordered" : "",
      hoverable ? "infinity-card--hoverable" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={ref} className={classes} {...rest}>
        {header && (
          <div className="infinity-card__header">
            {header}
          </div>
        )}

        <div className="infinity-card__body">
          {children}
        </div>

        {footer && (
          <div className="infinity-card__footer">
            {footer}
          </div>
        )}
      </div>
    );
  }
);

Card.displayName = "Card";
