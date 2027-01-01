
import type {
  CSSProperties,
  HTMLAttributes,
  ReactNode,
} from "react";

import "./DescriptionList.css";

export type DescriptionListLayout = "horizontal" | "vertical";
export type DescriptionListSize = "sm" | "md" | "lg";
export type DescriptionListVariant = "default" | "bordered" | "card";

export interface DescriptionItem {
  id?: string | number;
  label: ReactNode;
  value: ReactNode;
  description?: ReactNode;
  span?: number;
}

export interface DescriptionListProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  items: DescriptionItem[];
  layout?: DescriptionListLayout;
  size?: DescriptionListSize;
  variant?: DescriptionListVariant;
  columns?: 1 | 2 | 3 | 4;
  bordered?: boolean;
  colon?: boolean;
  labelWidth?: string | number;
  emptyText?: ReactNode;
  renderItem?: (item: DescriptionItem, index: number) => ReactNode;
  itemKey?: (item: DescriptionItem, index: number) => string | number;
}

export function DescriptionList({
  items,
  layout = "horizontal",
  size = "md",
  variant = "default",
  columns = 1,
  bordered = false,
  colon = false,
  labelWidth,
  emptyText = "No information available",
  renderItem,
  itemKey,
  className,
  style,
  ...props
}: DescriptionListProps) {
  const rootClasses = [
    "infinity-description-list",
    `infinity-description-list--${layout}`,
    `infinity-description-list--${size}`,
    `infinity-description-list--${variant}`,
    `infinity-description-list--columns-${columns}`,
    bordered ? "infinity-description-list--bordered" : "",
    colon ? "infinity-description-list--colon" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const rootStyle: CSSProperties = {
    ...style,
    ...(labelWidth !== undefined
      ? {
          "--infinity-description-label-width":
            typeof labelWidth === "number"
              ? `${labelWidth}px`
              : labelWidth,
        }
      : {}),
  } as CSSProperties;

  return (
    <div
      className={rootClasses}
      style={rootStyle}
      {...props}
    >
      {items.length === 0 ? (
        <div className="infinity-description-list__empty">
          {emptyText}
        </div>
      ) : (
        items.map((item, index) => {
          const key = itemKey
            ? itemKey(item, index)
            : item.id ?? index;

          return (
            <div
              key={key}
              className="infinity-description-list__item"
              style={
                item.span
                  ? {
                      gridColumn: `span ${Math.min(
                        columns,
                        Math.max(1, item.span),
                      )}`,
                    }
                  : undefined
              }
            >
              {renderItem ? (
                renderItem(item, index)
              ) : (
                <>
                  <div className="infinity-description-list__label">
                    {item.label}
                    {colon ? ":" : ""}
                  </div>

                  <div className="infinity-description-list__value">
                    {item.value}
                    {item.description !== undefined && (
                      <div className="infinity-description-list__description">
                        {item.description}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}

export default DescriptionList;
