
import {
  forwardRef,
  type AnchorHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Breadcrumbs.css";

export type BreadcrumbsVariant = "default" | "pills" | "minimal";

export type BreadcrumbsColor =
  | "default"
  | "primary"
  | "success"
  | "danger";

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
}

export interface BreadcrumbsProps
  extends HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  separator?: ReactNode;
  variant?: BreadcrumbsVariant;
  color?: BreadcrumbsColor;
  size?: "sm" | "md" | "lg";
  maxItems?: number;
  homeIcon?: ReactNode;
}

export const Breadcrumbs = forwardRef<HTMLElement, BreadcrumbsProps>(
  (
    {
      items,
      separator = "/",
      variant = "default",
      color = "default",
      size = "md",
      maxItems,
      homeIcon,
      className = "",
      ...rest
    },
    ref
  ) => {
    const visibleItems =
      maxItems && maxItems >= 2 && items.length > maxItems
        ? [
            items[0],
            null,
            ...items.slice(-(maxItems - 1)),
          ]
        : items;

    const classes = [
      "infinity-breadcrumbs",
      `infinity-breadcrumbs--${variant}`,
      `infinity-breadcrumbs--${color}`,
      `infinity-breadcrumbs--${size}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <nav
        ref={ref}
        aria-label="Breadcrumb"
        className={classes}
        {...rest}
      >
        <ol className="infinity-breadcrumbs__list">
          {visibleItems.map((item, index) => {
            const isLast = index === visibleItems.length - 1;

            if (item === null) {
              return (
                <li
                  key="ellipsis"
                  className="infinity-breadcrumbs__item"
                  aria-hidden="true"
                >
                  <span className="infinity-breadcrumbs__ellipsis">
                    ...
                  </span>
                </li>
              );
            }

            const isFirst = index === 0;
            const content =
              isFirst && homeIcon ? (
                <span className="infinity-breadcrumbs__home">
                  {homeIcon}
                  <span>{item.label}</span>
                </span>
              ) : (
                item.label
              );

            return (
              <li
                key={`${index}-${String(item.label)}`}
                className="infinity-breadcrumbs__item"
              >
                {isLast ? (
                  <span
                    className="infinity-breadcrumbs__current"
                    aria-current="page"
                  >
                    {content}
                  </span>
                ) : item.disabled ? (
                  <span className="infinity-breadcrumbs__disabled">
                    {content}
                  </span>
                ) : item.href ? (
                  <a
                    href={item.href}
                    className="infinity-breadcrumbs__link"
                    onClick={item.onClick}
                  >
                    {content}
                  </a>
                ) : (
                  <button
                    type="button"
                    className="infinity-breadcrumbs__button"
                    onClick={item.onClick}
                    disabled={!item.onClick}
                  >
                    {content}
                  </button>
                )}

                {!isLast && (
                  <span
                    className="infinity-breadcrumbs__separator"
                    aria-hidden="true"
                  >
                    {separator}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    );
  }
);

Breadcrumbs.displayName = "Breadcrumbs";
