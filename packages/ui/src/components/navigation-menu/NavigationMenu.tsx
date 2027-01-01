
import {
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./NavigationMenu.css";

export type NavigationMenuOrientation = "horizontal" | "vertical";

export type NavigationMenuVariant =
  | "default"
  | "underline"
  | "pills";

export interface NavigationMenuItem {
  id: string;
  label: ReactNode;
  href?: string;
  icon?: ReactNode;
  disabled?: boolean;
  active?: boolean;
  onSelect?: () => void;
  children?: NavigationMenuItem[];
}

export interface NavigationMenuProps
  extends Omit<HTMLAttributes<HTMLElement>, "onSelect"> {
  items: NavigationMenuItem[];
  orientation?: NavigationMenuOrientation;
  variant?: NavigationMenuVariant;
  ariaLabel?: string;
  activeItemId?: string;
  onItemSelect?: (item: NavigationMenuItem) => void;
}

export function NavigationMenu({
  items,
  orientation = "horizontal",
  variant = "default",
  ariaLabel = "Main navigation",
  activeItemId,
  onItemSelect,
  className = "",
  ...props
}: NavigationMenuProps) {
  const [openMenuIds, setOpenMenuIds] = useState<string[]>([]);
  const navigationRef = useRef<HTMLElement | null>(null);
  const generatedId = useId();

  useEffect(() => {
    if (openMenuIds.length === 0) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navigationRef.current?.contains(event.target)
      ) {
        setOpenMenuIds([]);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenMenuIds([]);

        const lastOpenId = openMenuIds[openMenuIds.length - 1];

        const triggers =
          navigationRef.current?.querySelectorAll<HTMLButtonElement>(
            "[data-navigation-trigger]"
          );

        const trigger = Array.from(triggers ?? []).find(
          (element) => element.dataset.navigationTrigger === lastOpenId
        );

        trigger?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openMenuIds]);

  const toggleMenu = (itemId: string, level: number) => {
    setOpenMenuIds((current) => {
      const isAlreadyOpen = current[level] === itemId;

      if (isAlreadyOpen) {
        return current.slice(0, level);
      }

      return [...current.slice(0, level), itemId];
    });
  };

  const handleItemSelect = (item: NavigationMenuItem) => {
    if (item.disabled) {
      return;
    }

    item.onSelect?.();
    onItemSelect?.(item);
    setOpenMenuIds([]);
  };

  const renderItems = (
    navigationItems: NavigationMenuItem[],
    level = 0
  ): ReactNode =>
    navigationItems.map((item) => {
      const hasChildren = Boolean(item.children?.length);
      const isOpen = openMenuIds[level] === item.id;
      const isActive = item.active || activeItemId === item.id;
      const submenuId = `${generatedId}-${item.id}`;

      if (hasChildren) {
        return (
          <li
            className={[
              "ds-navigation-menu__item",
              "ds-navigation-menu__item--has-children",
              isOpen ? "ds-navigation-menu__item--open" : "",
              isActive ? "ds-navigation-menu__item--active" : "",
            ]
              .filter(Boolean)
              .join(" ")}
            key={item.id}
          >
            <button
              type="button"
              className="ds-navigation-menu__trigger"
              disabled={item.disabled}
              aria-expanded={isOpen}
              aria-controls={submenuId}
              data-navigation-trigger={item.id}
              onClick={() => toggleMenu(item.id, level)}
            >
              {item.icon && (
                <span className="ds-navigation-menu__icon">
                  {item.icon}
                </span>
              )}

              <span className="ds-navigation-menu__label">
                {item.label}
              </span>

              <svg
                className="ds-navigation-menu__chevron"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="m5 7.5 5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {isOpen && (
              <ul
                id={submenuId}
                className={[
                  "ds-navigation-menu__submenu",
                  level > 0
                    ? "ds-navigation-menu__submenu--nested"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {renderItems(item.children ?? [], level + 1)}
              </ul>
            )}
          </li>
        );
      }

      return (
        <li
          className={[
            "ds-navigation-menu__item",
            isActive ? "ds-navigation-menu__item--active" : "",
            item.disabled ? "ds-navigation-menu__item--disabled" : "",
          ]
            .filter(Boolean)
            .join(" ")}
          key={item.id}
        >
          {item.href && !item.disabled ? (
            <a
              className="ds-navigation-menu__link"
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onClick={() => handleItemSelect(item)}
            >
              {item.icon && (
                <span className="ds-navigation-menu__icon">
                  {item.icon}
                </span>
              )}

              <span className="ds-navigation-menu__label">
                {item.label}
              </span>
            </a>
          ) : (
            <button
              type="button"
              className="ds-navigation-menu__link"
              disabled={item.disabled}
              aria-current={isActive ? "page" : undefined}
              onClick={() => handleItemSelect(item)}
            >
              {item.icon && (
                <span className="ds-navigation-menu__icon">
                  {item.icon}
                </span>
              )}

              <span className="ds-navigation-menu__label">
                {item.label}
              </span>
            </button>
          )}
        </li>
      );
    });

  return (
    <nav
      {...props}
      ref={navigationRef}
      aria-label={ariaLabel}
      className={[
        "ds-navigation-menu",
        `ds-navigation-menu--${orientation}`,
        `ds-navigation-menu--${variant}`,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <ul className="ds-navigation-menu__list">
        {renderItems(items)}
      </ul>
    </nav>
  );
}

export default NavigationMenu;
