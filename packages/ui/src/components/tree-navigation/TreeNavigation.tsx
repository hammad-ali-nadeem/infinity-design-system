
import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./TreeNavigation.css";

export interface TreeNavigationItem {
  id: string;
  label: string;
  icon?: ReactNode;
  href?: string;
  badge?: ReactNode;
  disabled?: boolean;
  children?: TreeNavigationItem[];
}

export interface TreeNavigationProps
  extends Omit<HTMLAttributes<HTMLElement>, "onSelect"> {
  items: TreeNavigationItem[];
  activeItemId?: string;
  expandedIds?: string[];
  defaultExpandedIds?: string[];
  onItemSelect?: (item: TreeNavigationItem) => void;
  onExpandedChange?: (expandedIds: string[]) => void;
  ariaLabel?: string;
  indent?: number;
}

export const TreeNavigation = forwardRef<
  HTMLElement,
  TreeNavigationProps
>(
  (
    {
      items,
      activeItemId,
      expandedIds,
      defaultExpandedIds = [],
      onItemSelect,
      onExpandedChange,
      ariaLabel = "Tree navigation",
      indent = 16,
      className = "",
      ...props
    },
    ref
  ) => {
    const [internalExpandedIds, setInternalExpandedIds] =
      useState<string[]>(defaultExpandedIds);

    const isControlled = expandedIds !== undefined;
    const currentExpandedIds = isControlled
      ? expandedIds
      : internalExpandedIds;

    const updateExpandedIds = (nextIds: string[]) => {
      if (!isControlled) {
        setInternalExpandedIds(nextIds);
      }

      onExpandedChange?.(nextIds);
    };

    const toggleExpanded = (itemId: string) => {
      const isExpanded = currentExpandedIds.includes(itemId);

      const nextIds = isExpanded
        ? currentExpandedIds.filter((id) => id !== itemId)
        : [...currentExpandedIds, itemId];

      updateExpandedIds(nextIds);
    };

    const handleSelect = (item: TreeNavigationItem) => {
      if (item.disabled) return;

      onItemSelect?.(item);
    };

    const rootClasses = [
      "infinity-tree-navigation",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const renderItems = (
      treeItems: TreeNavigationItem[],
      level = 0
    ): ReactNode => (
      <ul
        className="infinity-tree-navigation__list"
        role={level === 0 ? "list" : "group"}
      >
        {treeItems.map((item) => {
          const hasChildren = Boolean(item.children?.length);
          const isExpanded = currentExpandedIds.includes(item.id);
          const isActive = activeItemId === item.id;

          const itemClasses = [
            "infinity-tree-navigation__item",
            isActive && "infinity-tree-navigation__item--active",
            item.disabled &&
              "infinity-tree-navigation__item--disabled",
          ]
            .filter(Boolean)
            .join(" ");

          const contentClasses = [
            "infinity-tree-navigation__content",
            isActive &&
              "infinity-tree-navigation__content--active",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <li
              key={item.id}
              className={itemClasses}
              style={{
                "--tree-level": level,
                "--tree-indent": `${indent}px`,
              } as React.CSSProperties}
            >
              <div className="infinity-tree-navigation__row">
                {hasChildren ? (
                  <button
                    type="button"
                    className="infinity-tree-navigation__toggle"
                    aria-label={`${isExpanded ? "Collapse" : "Expand"} ${item.label}`}
                    aria-expanded={isExpanded}
                    disabled={item.disabled}
                    onClick={() => toggleExpanded(item.id)}
                  >
                    <span
                      className={[
                        "infinity-tree-navigation__chevron",
                        isExpanded &&
                          "infinity-tree-navigation__chevron--expanded",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      aria-hidden="true"
                    >
                      ›
                    </span>
                  </button>
                ) : (
                  <span className="infinity-tree-navigation__toggle-placeholder" />
                )}

                {item.href ? (
                  <a
                    href={item.disabled ? undefined : item.href}
                    className={contentClasses}
                    aria-current={isActive ? "page" : undefined}
                    aria-disabled={item.disabled || undefined}
                    tabIndex={item.disabled ? -1 : undefined}
                    onClick={(event) => {
                      if (item.disabled) {
                        event.preventDefault();
                        return;
                      }

                      handleSelect(item);
                    }}
                  >
                    {item.icon && (
                      <span className="infinity-tree-navigation__icon">
                        {item.icon}
                      </span>
                    )}

                    <span className="infinity-tree-navigation__label">
                      {item.label}
                    </span>

                    {item.badge !== undefined &&
                      item.badge !== null && (
                        <span className="infinity-tree-navigation__badge">
                          {item.badge}
                        </span>
                      )}
                  </a>
                ) : (
                  <button
                    type="button"
                    className={contentClasses}
                    disabled={item.disabled}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => handleSelect(item)}
                  >
                    {item.icon && (
                      <span className="infinity-tree-navigation__icon">
                        {item.icon}
                      </span>
                    )}

                    <span className="infinity-tree-navigation__label">
                      {item.label}
                    </span>

                    {item.badge !== undefined &&
                      item.badge !== null && (
                        <span className="infinity-tree-navigation__badge">
                          {item.badge}
                        </span>
                      )}
                  </button>
                )}
              </div>

              {hasChildren && isExpanded && (
                <div className="infinity-tree-navigation__children">
                  {renderItems(item.children!, level + 1)}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    );

    return (
      <nav
        ref={ref}
        className={rootClasses}
        aria-label={ariaLabel}
        {...props}
      >
        {renderItems(items)}
      </nav>
    );
  }
);

TreeNavigation.displayName = "TreeNavigation";
