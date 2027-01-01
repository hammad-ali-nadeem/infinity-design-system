
import type { HTMLAttributes, ReactNode } from "react";

import "./Timeline.css";

export type TimelineOrientation = "vertical" | "horizontal";
export type TimelineMode = "left" | "right" | "alternate";
export type TimelineSize = "sm" | "md" | "lg";

export type TimelineStatus =
  | "default"
  | "pending"
  | "processing"
  | "success"
  | "warning"
  | "error";

export interface TimelineItemData {
  id?: string | number;
  title?: ReactNode;
  description?: ReactNode;
  timestamp?: ReactNode;
  icon?: ReactNode;
  content?: ReactNode;
  status?: TimelineStatus;
}

export interface TimelineProps
  extends Omit<HTMLAttributes<HTMLOListElement>, "children"> {
  items: TimelineItemData[];
  orientation?: TimelineOrientation;
  mode?: TimelineMode;
  size?: TimelineSize;
  showConnector?: boolean;
  reverse?: boolean;
  pending?: boolean;
  pendingText?: ReactNode;
  renderItem?: (item: TimelineItemData, index: number) => ReactNode;
  itemKey?: (item: TimelineItemData, index: number) => string | number;
}

export function Timeline({
  items,
  orientation = "vertical",
  mode = "left",
  size = "md",
  showConnector = true,
  reverse = false,
  pending = false,
  pendingText = "In progress...",
  renderItem,
  itemKey,
  className,
  ...props
}: TimelineProps) {
  const displayedItems = reverse ? [...items].reverse() : items;

  const rootClasses = [
    "infinity-timeline",
    `infinity-timeline--${orientation}`,
    `infinity-timeline--${mode}`,
    `infinity-timeline--${size}`,
    showConnector ? "infinity-timeline--connected" : "",
    pending ? "infinity-timeline--pending" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <ol className={rootClasses} {...props}>
      {displayedItems.map((item, index) => {
        const key = itemKey
          ? itemKey(item, index)
          : item.id ?? index;

        const status = item.status ?? "default";

        return (
          <li
            key={key}
            className={[
              "infinity-timeline__item",
              `infinity-timeline__item--${status}`,
            ].join(" ")}
            aria-current={status === "processing" ? "step" : undefined}
          >
            <div className="infinity-timeline__rail" aria-hidden="true">
              <span className="infinity-timeline__dot">
                {item.icon !== undefined ? (
                  <span className="infinity-timeline__icon">
                    {item.icon}
                  </span>
                ) : null}
              </span>

              {index < displayedItems.length - 1 && (
                <span className="infinity-timeline__connector" />
              )}
            </div>

            <div className="infinity-timeline__content">
              {renderItem ? (
                renderItem(item, index)
              ) : (
                <>
                  {(item.title !== undefined ||
                    item.timestamp !== undefined) && (
                    <div className="infinity-timeline__header">
                      {item.title !== undefined && (
                        <div className="infinity-timeline__title">
                          {item.title}
                        </div>
                      )}

                      {item.timestamp !== undefined && (
                        <div className="infinity-timeline__timestamp">
                          {item.timestamp}
                        </div>
                      )}
                    </div>
                  )}

                  {item.description !== undefined && (
                    <div className="infinity-timeline__description">
                      {item.description}
                    </div>
                  )}

                  {item.content !== undefined && (
                    <div className="infinity-timeline__body">
                      {item.content}
                    </div>
                  )}
                </>
              )}
            </div>
          </li>
        );
      })}

      {pending && (
        <li className="infinity-timeline__item infinity-timeline__item--pending">
          <div className="infinity-timeline__rail" aria-hidden="true">
            <span className="infinity-timeline__dot" />
          </div>

          <div className="infinity-timeline__content">
            {pendingText}
          </div>
        </li>
      )}
    </ol>
  );
}

export default Timeline;
