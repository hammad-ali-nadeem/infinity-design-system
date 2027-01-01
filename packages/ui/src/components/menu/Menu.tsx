
import {
  forwardRef,
  useRef,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import "./Menu.css";

export type MenuSize = "sm" | "md" | "lg";
export type MenuVariant = "default" | "bordered" | "compact";

export interface MenuItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  description?: ReactNode;
  shortcut?: string;
  disabled?: boolean;
  danger?: boolean;
  onSelect?: () => void;
}

export interface MenuSeparator {
  type: "separator";
  id: string;
}

export type MenuEntry = MenuItem | MenuSeparator;

export interface MenuProps extends HTMLAttributes<HTMLDivElement> {
  items: MenuEntry[];
  size?: MenuSize;
  variant?: MenuVariant;
  color?: "default" | "primary";
  ariaLabel?: string;
  onItemSelect?: (item: MenuItem) => void;
}

function isSeparator(item: MenuEntry): item is MenuSeparator {
  return "type" in item && item.type === "separator";
}

export const Menu = forwardRef<HTMLDivElement, MenuProps>(
  (
    {
      items,
      size = "md",
      variant = "default",
      color = "default",
      ariaLabel = "Menu",
      onItemSelect,
      className = "",
      ...props
    },
    ref
  ) => {
    const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

    const enabledIndexes = items.reduce<number[]>((indexes, item, index) => {
      if (!isSeparator(item) && !item.disabled) {
        indexes.push(index);
      }

      return indexes;
    }, []);

    const handleSelect = (item: MenuItem) => {
      if (item.disabled) {
        return;
      }

      item.onSelect?.();
      onItemSelect?.(item);
    };

    const focusItem = (index: number) => {
      itemRefs.current[index]?.focus();
    };

    const handleKeyDown = (
      event: KeyboardEvent<HTMLButtonElement>,
      currentIndex: number
    ) => {
      if (enabledIndexes.length === 0) {
        return;
      }

      const currentPosition = enabledIndexes.indexOf(currentIndex);
      let nextPosition = currentPosition;

      switch (event.key) {
        case "ArrowDown":
          nextPosition = (currentPosition + 1) % enabledIndexes.length;
          break;

        case "ArrowUp":
          nextPosition =
            (currentPosition - 1 + enabledIndexes.length) %
            enabledIndexes.length;
          break;

        case "Home":
          nextPosition = 0;
          break;

        case "End":
          nextPosition = enabledIndexes.length - 1;
          break;

        default:
          return;
      }

      event.preventDefault();
      focusItem(enabledIndexes[nextPosition]);
    };

    const rootClassName = [
      "infinity-menu",
      `infinity-menu--${size}`,
      `infinity-menu--${variant}`,
      `infinity-menu--${color}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={ref}
        className={rootClassName}
        {...props}
      >
        <div
          className="infinity-menu__list"
          role="menu"
          aria-label={ariaLabel}
        >
          {items.map((item, index) => {
            if (isSeparator(item)) {
              return (
                <div
                  key={item.id}
                  className="infinity-menu__separator"
                  role="separator"
                />
              );
            }

            return (
              <button
                key={item.id}
                ref={(element) => {
                  itemRefs.current[index] = element;
                }}
                type="button"
                role="menuitem"
                className={[
                  "infinity-menu__item",
                  item.danger ? "infinity-menu__item--danger" : "",
                  item.disabled ? "infinity-menu__item--disabled" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                disabled={item.disabled}
                tabIndex={enabledIndexes[0] === index ? 0 : -1}
                onClick={() => handleSelect(item)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {item.icon && (
                  <span className="infinity-menu__icon" aria-hidden="true">
                    {item.icon}
                  </span>
                )}

                <span className="infinity-menu__content">
                  <span className="infinity-menu__label">
                    {item.label}
                  </span>

                  {item.description && (
                    <span className="infinity-menu__description">
                      {item.description}
                    </span>
                  )}
                </span>

                {item.shortcut && (
                  <span className="infinity-menu__shortcut">
                    {item.shortcut}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
);

Menu.displayName = "Menu";
