
import {
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import "./List.css";

export type ListSize = "sm" | "md" | "lg";
export type ListVariant = "default" | "bordered" | "card";

export interface ListItemData {
  id?: string | number;
  title?: ReactNode;
  description?: ReactNode;
  content?: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  meta?: ReactNode;
  disabled?: boolean;
}

export interface ListProps
  extends Omit<HTMLAttributes<HTMLUListElement>, "onClick"> {
  items: ListItemData[];
  ordered?: boolean;
  size?: ListSize;
  variant?: ListVariant;
  divided?: boolean;
  hoverable?: boolean;
  loading?: boolean;
  loadingCount?: number;
  emptyText?: ReactNode;
  itemKey?: (item: ListItemData, index: number) => string | number;
  renderItem?: (item: ListItemData, index: number) => ReactNode;
  onItemClick?: (item: ListItemData, index: number) => void;
}

export function List({
  items,
  ordered = false,
  size = "md",
  variant = "default",
  divided = true,
  hoverable = false,
  loading = false,
  loadingCount = 3,
  emptyText = "No items to display",
  itemKey,
  renderItem,
  onItemClick,
  className,
  ...props
}: ListProps) {
  const rootClasses = [
    "infinity-list",
    `infinity-list--${size}`,
    `infinity-list--${variant}`,
    divided ? "infinity-list--divided" : "",
    hoverable || onItemClick ? "infinity-list--hoverable" : "",
    loading ? "infinity-list--loading" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const ListElement = ordered ? "ol" : "ul";

  const handleItemKeyDown = (
    event: KeyboardEvent<HTMLLIElement>,
    item: ListItemData,
    index: number,
  ) => {
    if (!onItemClick || item.disabled) return;

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onItemClick(item, index);
    }
  };

  return (
    <ListElement className={rootClasses} {...props}>
      {loading ? (
        Array.from(
          { length: Math.max(1, Math.floor(loadingCount)) },
          (_, index) => (
            <li
              key={`loading-${index}`}
              className="infinity-list__item infinity-list__item--skeleton"
              aria-hidden="true"
            >
              <span className="infinity-list__skeleton-leading" />

              <div className="infinity-list__skeleton-content">
                <span className="infinity-list__skeleton-title" />
                <span className="infinity-list__skeleton-description" />
              </div>

              <span className="infinity-list__skeleton-trailing" />
            </li>
          ),
        )
      ) : items.length === 0 ? (
        <li className="infinity-list__empty">
          {emptyText}
        </li>
      ) : (
        items.map((item, index) => {
          const key = itemKey
            ? itemKey(item, index)
            : item.id ?? index;

          const clickable = Boolean(onItemClick) && !item.disabled;

          return (
            <li
              key={key}
              className={[
                "infinity-list__item",
                item.disabled ? "infinity-list__item--disabled" : "",
                clickable ? "infinity-list__item--clickable" : "",
              ]
                .filter(Boolean)
                .join(" ")}
              role={clickable ? "button" : undefined}
              tabIndex={clickable ? 0 : undefined}
              aria-disabled={item.disabled || undefined}
              onClick={
                clickable
                  ? () => onItemClick?.(item, index)
                  : undefined
              }
              onKeyDown={
                clickable
                  ? (event) =>
                      handleItemKeyDown(event, item, index)
                  : undefined
              }
            >
              {renderItem ? (
                renderItem(item, index)
              ) : (
                <>
                  {item.leading && (
                    <div className="infinity-list__leading">
                      {item.leading}
                    </div>
                  )}

                  <div className="infinity-list__content">
                    {item.title !== undefined && (
                      <div className="infinity-list__title">
                        {item.title}
                      </div>
                    )}

                    {item.description !== undefined && (
                      <div className="infinity-list__description">
                        {item.description}
                      </div>
                    )}

                    {item.content !== undefined && (
                      <div className="infinity-list__body">
                        {item.content}
                      </div>
                    )}

                    {item.meta !== undefined && (
                      <div className="infinity-list__meta">
                        {item.meta}
                      </div>
                    )}
                  </div>

                  {item.trailing !== undefined && (
                    <div className="infinity-list__trailing">
                      {item.trailing}
                    </div>
                  )}
                </>
              )}
            </li>
          );
        })
      )}
    </ListElement>
  );
}

export default List;
