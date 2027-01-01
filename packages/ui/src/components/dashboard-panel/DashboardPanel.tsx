
import {
  useId,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./DashboardPanel.css";

export type DashboardPanelSize = "sm" | "md" | "lg";
export type DashboardPanelVariant = "default" | "subtle" | "outlined";

export interface DashboardPanelProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  title?: ReactNode;
  subtitle?: ReactNode;
  description?: ReactNode;
  header?: ReactNode;
  actions?: ReactNode;
  extra?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;

  size?: DashboardPanelSize;
  variant?: DashboardPanelVariant;

  bordered?: boolean;
  elevated?: boolean;
  fullHeight?: boolean;

  loading?: boolean;
  loadingContent?: ReactNode;

  empty?: boolean;
  emptyText?: ReactNode;
  emptyContent?: ReactNode;

  collapsible?: boolean;
  defaultCollapsed?: boolean;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;

  showHeader?: boolean;
}

export function DashboardPanel({
  title,
  subtitle,
  description,
  header,
  actions,
  extra,
  footer,
  children,

  size = "md",
  variant = "default",

  bordered = true,
  elevated = false,
  fullHeight = false,

  loading = false,
  loadingContent,

  empty = false,
  emptyText = "No data available.",
  emptyContent,

  collapsible = false,
  defaultCollapsed = false,
  collapsed,
  onCollapsedChange,

  showHeader = true,

  className,
  ...props
}: DashboardPanelProps) {
  const generatedId = useId();
  const contentId = `infinity-dashboard-panel-${generatedId}`;

  const [internalCollapsed, setInternalCollapsed] =
    useState(defaultCollapsed);

  const isControlled = collapsed !== undefined;
  const isCollapsed = isControlled ? collapsed : internalCollapsed;

  const hasHeading =
    title !== undefined ||
    subtitle !== undefined ||
    description !== undefined;

  const hasHeader =
    header !== undefined ||
    hasHeading ||
    actions !== undefined ||
    extra !== undefined;

  const shouldShowHeader = showHeader && hasHeader;

  const handleToggle = () => {
    const nextCollapsed = !isCollapsed;

    if (!isControlled) {
      setInternalCollapsed(nextCollapsed);
    }

    onCollapsedChange?.(nextCollapsed);
  };

  const rootClasses = [
    "infinity-dashboard-panel",
    `infinity-dashboard-panel--${size}`,
    `infinity-dashboard-panel--${variant}`,
    bordered ? "infinity-dashboard-panel--bordered" : "",
    elevated ? "infinity-dashboard-panel--elevated" : "",
    fullHeight ? "infinity-dashboard-panel--full-height" : "",
    isCollapsed ? "infinity-dashboard-panel--collapsed" : "",
    loading ? "infinity-dashboard-panel--loading" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = loading
    ? loadingContent ?? (
        <div
          className="infinity-dashboard-panel__loading"
          role="status"
          aria-label="Loading panel content"
        >
          <span className="infinity-dashboard-panel__skeleton infinity-dashboard-panel__skeleton--wide" />
          <span className="infinity-dashboard-panel__skeleton infinity-dashboard-panel__skeleton--medium" />
          <span className="infinity-dashboard-panel__skeleton infinity-dashboard-panel__skeleton--short" />
        </div>
      )
    : empty
      ? emptyContent ?? (
          <div className="infinity-dashboard-panel__empty">
            <span className="infinity-dashboard-panel__empty-text">
              {emptyText}
            </span>
          </div>
        )
      : children;

  return (
    <div
      {...props}
      className={rootClasses}
    >
      {shouldShowHeader && (
        <div className="infinity-dashboard-panel__header">
          {header !== undefined ? (
            <div className="infinity-dashboard-panel__custom-header">
              {header}
            </div>
          ) : (
            <div className="infinity-dashboard-panel__heading">
              {hasHeading && (
                <div className="infinity-dashboard-panel__heading-content">
                  {title !== undefined && (
                    <h2 className="infinity-dashboard-panel__title">
                      {title}
                    </h2>
                  )}

                  {subtitle !== undefined && (
                    <div className="infinity-dashboard-panel__subtitle">
                      {subtitle}
                    </div>
                  )}

                  {description !== undefined && (
                    <div className="infinity-dashboard-panel__description">
                      {description}
                    </div>
                  )}
                </div>
              )}

              {(actions !== undefined || extra !== undefined || collapsible) && (
                <div className="infinity-dashboard-panel__header-actions">
                  {extra !== undefined && (
                    <div className="infinity-dashboard-panel__extra">
                      {extra}
                    </div>
                  )}

                  {actions !== undefined && (
                    <div className="infinity-dashboard-panel__actions">
                      {actions}
                    </div>
                  )}

                  {collapsible && (
                    <button
                      type="button"
                      className="infinity-dashboard-panel__collapse-button"
                      onClick={handleToggle}
                      aria-expanded={!isCollapsed}
                      aria-controls={contentId}
                      aria-label={
                        isCollapsed ? "Expand panel" : "Collapse panel"
                      }
                    >
                      <span
                        className="infinity-dashboard-panel__collapse-icon"
                        aria-hidden="true"
                      >
                        {isCollapsed ? "+" : "−"}
                      </span>
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {header !== undefined && collapsible && (
            <button
              type="button"
              className="infinity-dashboard-panel__collapse-button"
              onClick={handleToggle}
              aria-expanded={!isCollapsed}
              aria-controls={contentId}
              aria-label={
                isCollapsed ? "Expand panel" : "Collapse panel"
              }
            >
              <span
                className="infinity-dashboard-panel__collapse-icon"
                aria-hidden="true"
              >
                {isCollapsed ? "+" : "−"}
              </span>
            </button>
          )}
        </div>
      )}

      <div
        id={contentId}
        className="infinity-dashboard-panel__body"
        hidden={isCollapsed}
      >
        {content !== undefined && content !== null && (
          <div className="infinity-dashboard-panel__content">
            {content}
          </div>
        )}

        {footer !== undefined && (
          <div className="infinity-dashboard-panel__footer">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardPanel;
