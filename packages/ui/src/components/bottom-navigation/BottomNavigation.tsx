
import {
  forwardRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./BottomNavigation.css";

export type BottomNavigationPosition = "static" | "fixed";

export type BottomNavigationVariant =
  | "default"
  | "bordered"
  | "elevated";

export interface BottomNavigationItem {
  id: string;
  label: string;
  icon?: ReactNode;
  href?: string;
  badge?: ReactNode;
  disabled?: boolean;
}

export interface BottomNavigationProps
  extends Omit<HTMLAttributes<HTMLElement>, "onSelect"> {
  items: BottomNavigationItem[];
  activeItemId?: string;
  defaultActiveItemId?: string;
  onItemSelect?: (item: BottomNavigationItem) => void;
  position?: BottomNavigationPosition;
  variant?: BottomNavigationVariant;
  ariaLabel?: string;
}

export const BottomNavigation = forwardRef<
  HTMLElement,
  BottomNavigationProps
>(
  (
    {
      items,
      activeItemId,
      defaultActiveItemId,
      onItemSelect,
      position = "static",
      variant = "default",
      ariaLabel = "Bottom navigation",
      className = "",
      ...props
    },
    ref
  ) => {
    const [internalActiveItemId, setInternalActiveItemId] = useState<
      string | undefined
    >(
      defaultActiveItemId ??
        items.find((item) => !item.disabled)?.id
    );

    const isControlled = activeItemId !== undefined;

    const currentActiveItemId = isControlled
      ? activeItemId
      : internalActiveItemId;

    const handleItemSelect = (item: BottomNavigationItem) => {
      if (item.disabled) return;

      if (!isControlled) {
        setInternalActiveItemId(item.id);
      }

      onItemSelect?.(item);
    };

    const rootClasses = [
      "infinity-bottom-navigation",
      `infinity-bottom-navigation--${position}`,
      `infinity-bottom-navigation--${variant}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <nav
        ref={ref}
        className={rootClasses}
        aria-label={ariaLabel}
        {...props}
      >
        <div className="infinity-bottom-navigation__list">
          {items.map((item) => {
            const isActive = currentActiveItemId === item.id;

            const itemClasses = [
              "infinity-bottom-navigation__item",
              isActive && "infinity-bottom-navigation__item--active",
              item.disabled &&
                "infinity-bottom-navigation__item--disabled",
            ]
              .filter(Boolean)
              .join(" ");

            const content = (
              <>
                {item.icon && (
                  <span className="infinity-bottom-navigation__icon">
                    {item.icon}
                  </span>
                )}

                <span className="infinity-bottom-navigation__label">
                  {item.label}
                </span>

                {item.badge !== undefined && item.badge !== null && (
                  <span className="infinity-bottom-navigation__badge">
                    {item.badge}
                  </span>
                )}
              </>
            );

            if (item.href) {
              return (
                <a
                  key={item.id}
                  href={item.disabled ? undefined : item.href}
                  className={itemClasses}
                  aria-current={isActive ? "page" : undefined}
                  aria-disabled={item.disabled || undefined}
                  tabIndex={item.disabled ? -1 : undefined}
                  onClick={(event) => {
                    if (item.disabled) {
                      event.preventDefault();
                      return;
                    }

                    handleItemSelect(item);
                  }}
                >
                  {content}
                </a>
              );
            }

            return (
              <button
                key={item.id}
                type="button"
                className={itemClasses}
                disabled={item.disabled}
                aria-current={isActive ? "page" : undefined}
                aria-pressed={isActive}
                onClick={() => handleItemSelect(item)}
              >
                {content}
              </button>
            );
          })}
        </div>
      </nav>
    );
  }
);

BottomNavigation.displayName = "BottomNavigation";
