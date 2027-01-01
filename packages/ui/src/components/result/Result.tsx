
import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Result.css";

export type ResultStatus =
  | "success"
  | "error"
  | "warning"
  | "info"
  | "403"
  | "404"
  | "500";

export type ResultSize = "sm" | "md" | "lg";

export interface ResultProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  status?: ResultStatus;
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  extra?: ReactNode;
  size?: ResultSize;
}

const statusIcons: Record<ResultStatus, ReactNode> = {
  success: "✓",
  error: "×",
  warning: "!",
  info: "i",
  "403": "403",
  "404": "404",
  "500": "500",
};

export const Result = forwardRef<HTMLDivElement, ResultProps>(
  (
    {
      status = "info",
      title,
      description,
      icon,
      extra,
      size = "md",
      className = "",
      ...props
    },
    ref
  ) => {
    const rootClasses = [
      "infinity-result",
      `infinity-result--${status}`,
      `infinity-result--${size}`,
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
        <div className="infinity-result__icon" aria-hidden="true">
          {icon ?? statusIcons[status]}
        </div>

        <div className="infinity-result__content">
          <h2 className="infinity-result__title">
            {title}
          </h2>

          {description && (
            <div className="infinity-result__description">
              {description}
            </div>
          )}
        </div>

        {extra && (
          <div className="infinity-result__extra">
            {extra}
          </div>
        )}
      </div>
    );
  }
);

Result.displayName = "Result";
