
import type {
  HTMLAttributes,
  ReactNode,
} from "react";

import "./ActivityFeed.css";

export type ActivityFeedSize = "sm" | "md" | "lg";

export type ActivityFeedStatus =
  | "default"
  | "success"
  | "warning"
  | "danger"
  | "info";

export interface ActivityFeedItem {
  id?: string | number;
  name?: ReactNode;
  description: ReactNode;
  timestamp?: ReactNode;
  avatar?: ReactNode;
  icon?: ReactNode;
  status?: ActivityFeedStatus;
  content?: ReactNode;
  href?: string;
  onClick?: () => void;
}

export interface ActivityFeedProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  items: ActivityFeedItem[];
  title?: ReactNode;
  subtitle?: ReactNode;
  size?: ActivityFeedSize;
  loading?: boolean;
  emptyText?: ReactNode;
  maxItems?: number;
  showHeader?: boolean;
  footer?: ReactNode;
  renderItem?: (
    item: ActivityFeedItem,
    index: number
  ) => ReactNode;
  itemKey?: (
    item: ActivityFeedItem,
    index: number
  ) => string | number;
}

export function ActivityFeed({
  items,
  title = "Recent Activity",
  subtitle,
  size = "md",
  loading = false,
  emptyText = "No recent activity.",
  maxItems,
  showHeader = true,
  footer,
  renderItem,
  itemKey,
  className,
  ...props
}: ActivityFeedProps) {
  const displayedItems =
    maxItems !== undefined
      ? items.slice(0, Math.max(0, maxItems))
      : items;

  const rootClasses = [
    "infinity-activity-feed",
    `infinity-activity-feed--${size}`,
    loading ? "infinity-activity-feed--loading" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={rootClasses}
      aria-busy={loading || undefined}
      {...props}
    >
      {showHeader && (
        <div className="infinity-activity-feed__header">
          <div className="infinity-activity-feed__heading">
            <div className="infinity-activity-feed__title">
              {title}
            </div>

            {subtitle !== undefined && (
              <div className="infinity-activity-feed__subtitle">
                {subtitle}
              </div>
            )}
          </div>
        </div>
      )}

      {loading ? (
        <div
          className="infinity-activity-feed__list"
          role="status"
          aria-label="Loading activities"
        >
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              className="infinity-activity-feed__item infinity-activity-feed__item--skeleton"
              key={index}
            >
              <span className="infinity-activity-feed__skeleton-avatar" />

              <div className="infinity-activity-feed__skeleton-body">
                <span className="infinity-activity-feed__skeleton-line infinity-activity-feed__skeleton-line--long" />
                <span className="infinity-activity-feed__skeleton-line infinity-activity-feed__skeleton-line--short" />
              </div>
            </div>
          ))}
        </div>
      ) : displayedItems.length === 0 ? (
        <div className="infinity-activity-feed__empty">
          {emptyText}
        </div>
      ) : (
        <div className="infinity-activity-feed__list">
          {displayedItems.map((item, index) => {
            const key = itemKey
              ? itemKey(item, index)
              : item.id ?? index;

            const status = item.status ?? "default";

            const content = renderItem ? (
              renderItem(item, index)
            ) : (
              <>
                <div className="infinity-activity-feed__item-header">
                  <div className="infinity-activity-feed__item-description">
                    {item.name !== undefined && (
                      <span className="infinity-activity-feed__name">
                        {item.name}
                      </span>
                    )}

                    <span>{item.description}</span>
                  </div>

                  {item.timestamp !== undefined && (
                    <span className="infinity-activity-feed__timestamp">
                      {item.timestamp}
                    </span>
                  )}
                </div>

                {item.content !== undefined && (
                  <div className="infinity-activity-feed__content">
                    {item.content}
                  </div>
                )}
              </>
            );

            const itemClasses = [
              "infinity-activity-feed__item",
              `infinity-activity-feed__item--${status}`,
              item.onClick || item.href
                ? "infinity-activity-feed__item--interactive"
                : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <div
                key={key}
                className={itemClasses}
              >
                <div className="infinity-activity-feed__visual">
                  {item.avatar !== undefined ? (
                    <div className="infinity-activity-feed__avatar">
                      {item.avatar}
                    </div>
                  ) : (
                    <div
                      className="infinity-activity-feed__icon"
                      aria-hidden="true"
                    >
                      {item.icon ?? "•"}
                    </div>
                  )}
                </div>

                {item.href ? (
                  <a
                    className="infinity-activity-feed__body"
                    href={item.href}
                  >
                    {content}
                  </a>
                ) : item.onClick ? (
                  <button
                    type="button"
                    className="infinity-activity-feed__body infinity-activity-feed__body--button"
                    onClick={item.onClick}
                  >
                    {content}
                  </button>
                ) : (
                  <div className="infinity-activity-feed__body">
                    {content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {!loading && footer !== undefined && (
        <div className="infinity-activity-feed__footer">
          {footer}
        </div>
      )}
    </div>
  );
}

export default ActivityFeed;
