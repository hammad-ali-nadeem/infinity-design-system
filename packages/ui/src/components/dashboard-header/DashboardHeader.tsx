
import type {
  HTMLAttributes,
  ReactNode,
} from "react";

import "./DashboardHeader.css";

export type DashboardHeaderSize = "sm" | "md" | "lg";

export interface DashboardHeaderProps
  extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  title: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  breadcrumbs?: ReactNode;
  backButton?: ReactNode;
  backLabel?: ReactNode;
  onBack?: () => void;
  badge?: ReactNode;
  metadata?: ReactNode;
  actions?: ReactNode;
  extra?: ReactNode;
  size?: DashboardHeaderSize;
  bordered?: boolean;
  align?: "start" | "center";
}

export function DashboardHeader({
  title,
  subtitle,
  description,
  breadcrumbs,
  backButton,
  backLabel = "Back",
  onBack,
  badge,
  metadata,
  actions,
  extra,
  size = "md",
  bordered = false,
  align = "start",
  className,
  ...props
}: DashboardHeaderProps) {
  const rootClasses = [
    "infinity-dashboard-header",
    `infinity-dashboard-header--${size}`,
    `infinity-dashboard-header--${align}`,
    bordered ? "infinity-dashboard-header--bordered" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const showBackButton =
    backButton !== undefined || onBack !== undefined;

  return (
    <header
      {...props}
      className={rootClasses}
    >
      {breadcrumbs !== undefined && (
        <div className="infinity-dashboard-header__breadcrumbs">
          {breadcrumbs}
        </div>
      )}

      <div className="infinity-dashboard-header__main">
        <div className="infinity-dashboard-header__content">
          {showBackButton && (
            <div className="infinity-dashboard-header__back">
              {backButton !== undefined ? (
                backButton
              ) : (
                <button
                  type="button"
                  className="infinity-dashboard-header__back-button"
                  onClick={onBack}
                  aria-label={
                    typeof backLabel === "string"
                      ? backLabel
                      : "Go back"
                  }
                >
                  <span aria-hidden="true">←</span>
                  <span>{backLabel}</span>
                </button>
              )}
            </div>
          )}

          <div className="infinity-dashboard-header__heading">
            <div className="infinity-dashboard-header__title-row">
              <h1 className="infinity-dashboard-header__title">
                {title}
              </h1>

              {badge !== undefined && (
                <div className="infinity-dashboard-header__badge">
                  {badge}
                </div>
              )}
            </div>

            {subtitle !== undefined && (
              <div className="infinity-dashboard-header__subtitle">
                {subtitle}
              </div>
            )}

            {description !== undefined && (
              <div className="infinity-dashboard-header__description">
                {description}
              </div>
            )}

            {metadata !== undefined && (
              <div className="infinity-dashboard-header__metadata">
                {metadata}
              </div>
            )}
          </div>
        </div>

        {actions !== undefined && (
          <div className="infinity-dashboard-header__actions">
            {actions}
          </div>
        )}
      </div>

      {extra !== undefined && (
        <div className="infinity-dashboard-header__extra">
          {extra}
        </div>
      )}
    </header>
  );
}

export default DashboardHeader;
