
import type {
  HTMLAttributes,
  ReactNode,
} from "react";

import "./DashboardToolbar.css";

export type DashboardToolbarSize = "sm" | "md" | "lg";

export interface DashboardToolbarProps
  extends HTMLAttributes<HTMLDivElement> {
  start?: ReactNode;
  center?: ReactNode;
  end?: ReactNode;
  search?: ReactNode;
  filters?: ReactNode;
  actions?: ReactNode;
  size?: DashboardToolbarSize;
  sticky?: boolean;
  bordered?: boolean;
  wrap?: boolean;
  separator?: boolean;
  ariaLabel?: string;
}

export function DashboardToolbar({
  start,
  center,
  end,
  search,
  filters,
  actions,
  size = "md",
  sticky = false,
  bordered = true,
  wrap = true,
  separator = false,
  ariaLabel = "Dashboard toolbar",
  className,
  ...props
}: DashboardToolbarProps) {
  const rootClasses = [
    "infinity-dashboard-toolbar",
    `infinity-dashboard-toolbar--${size}`,
    sticky ? "infinity-dashboard-toolbar--sticky" : "",
    bordered ? "infinity-dashboard-toolbar--bordered" : "",
    wrap ? "infinity-dashboard-toolbar--wrap" : "",
    separator ? "infinity-dashboard-toolbar--separator" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const hasPrimaryContent =
    start !== undefined ||
    center !== undefined ||
    end !== undefined;

  const hasSecondaryContent =
    search !== undefined ||
    filters !== undefined ||
    actions !== undefined;

  return (
    <div
      {...props}
      role="toolbar"
      aria-label={ariaLabel}
      className={rootClasses}
    >
      {hasPrimaryContent && (
        <div className="infinity-dashboard-toolbar__main">
          {start !== undefined && (
            <div className="infinity-dashboard-toolbar__start">
              {start}
            </div>
          )}

          {center !== undefined && (
            <div className="infinity-dashboard-toolbar__center">
              {center}
            </div>
          )}

          {end !== undefined && (
            <div className="infinity-dashboard-toolbar__end">
              {end}
            </div>
          )}
        </div>
      )}

      {hasSecondaryContent && (
        <div className="infinity-dashboard-toolbar__secondary">
          {search !== undefined && (
            <div className="infinity-dashboard-toolbar__search">
              {search}
            </div>
          )}

          {filters !== undefined && (
            <div className="infinity-dashboard-toolbar__filters">
              {filters}
            </div>
          )}

          {actions !== undefined && (
            <div className="infinity-dashboard-toolbar__actions">
              {actions}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default DashboardToolbar;
