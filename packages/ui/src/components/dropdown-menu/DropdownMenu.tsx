
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import {
  Menu,
  type MenuEntry,
  type MenuItem,
  type MenuSize,
  type MenuVariant,
} from "../menu";

import "./DropdownMenu.css";

export type DropdownMenuPlacement = "bottom" | "top";
export type DropdownMenuAlign = "start" | "end";

export interface DropdownMenuProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "onSelect"> {
  trigger: ReactNode;
  items: MenuEntry[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: DropdownMenuPlacement;
  align?: DropdownMenuAlign;
  menuSize?: MenuSize;
  menuVariant?: MenuVariant;
  closeOnSelect?: boolean;
  disabled?: boolean;
  triggerAriaLabel?: string;
  triggerClassName?: string;
  menuAriaLabel?: string;
  onItemSelect?: (item: MenuItem) => void;
}

export const DropdownMenu = forwardRef<HTMLDivElement, DropdownMenuProps>(
  (
    {
      trigger,
      items,
      open,
      defaultOpen = false,
      onOpenChange,
      placement = "bottom",
      align = "start",
      menuSize = "md",
      menuVariant = "bordered",
      closeOnSelect = true,
      disabled = false,
      triggerAriaLabel = "Open menu",
      triggerClassName = "",
      menuAriaLabel = "Dropdown menu",
      onItemSelect,
      className = "",
      ...props
    },
    ref
  ) => {
    const id = useId();

    const wrapperRef = useRef<HTMLDivElement | null>(null);
    const triggerRef = useRef<HTMLButtonElement | null>(null);

    const pendingFocus = useRef<"first" | "last">("first");

    const [internalOpen, setInternalOpen] = useState(defaultOpen);

    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;

    const updateOpen = useCallback(
      (nextOpen: boolean) => {
        if (!isControlled) {
          setInternalOpen(nextOpen);
        }

        onOpenChange?.(nextOpen);
      },
      [isControlled, onOpenChange]
    );

    const setWrapperRef = useCallback(
      (element: HTMLDivElement | null) => {
        wrapperRef.current = element;

        if (typeof ref === "function") {
          ref(element);
        } else if (ref) {
          (
            ref as {
              current: HTMLDivElement | null;
            }
          ).current = element;
        }
      },
      [ref]
    );

    const handleToggle = () => {
      if (disabled) {
        return;
      }

      pendingFocus.current = "first";
      updateOpen(!isOpen);
    };

    const handleTriggerKeyDown = (
      event: KeyboardEvent<HTMLButtonElement>
    ) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        pendingFocus.current = "first";
        updateOpen(true);
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        pendingFocus.current = "last";
        updateOpen(true);
      }
    };

    useEffect(() => {
      if (!isOpen) {
        return;
      }

      const menuItems =
        wrapperRef.current?.querySelectorAll<HTMLButtonElement>(
          '[role="menuitem"]:not(:disabled)'
        );

      if (!menuItems?.length) {
        return;
      }

      const target =
        pendingFocus.current === "last"
          ? menuItems[menuItems.length - 1]
          : menuItems[0];

      target.focus();
    }, [isOpen]);

    useEffect(() => {
      if (!isOpen) {
        return;
      }

      const handlePointerDown = (event: PointerEvent) => {
        const target = event.target;

        if (
          target instanceof Node &&
          !wrapperRef.current?.contains(target)
        ) {
          updateOpen(false);
        }
      };

      const handleEscape = (event: globalThis.KeyboardEvent) => {
        if (event.key === "Escape") {
          event.preventDefault();
          updateOpen(false);
          triggerRef.current?.focus();
        }
      };

      document.addEventListener("pointerdown", handlePointerDown);
      document.addEventListener("keydown", handleEscape);

      return () => {
        document.removeEventListener("pointerdown", handlePointerDown);
        document.removeEventListener("keydown", handleEscape);
      };
    }, [isOpen, updateOpen]);

    useEffect(() => {
      if (disabled && isOpen) {
        updateOpen(false);
      }
    }, [disabled, isOpen, updateOpen]);

    const handleItemSelect = (item: MenuItem) => {
      onItemSelect?.(item);

      if (closeOnSelect) {
        updateOpen(false);
        triggerRef.current?.focus();
      }
    };

    const rootClassName = [
      "infinity-dropdown-menu",
      `infinity-dropdown-menu--${placement}`,
      `infinity-dropdown-menu--${align}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={setWrapperRef}
        className={rootClassName}
        {...props}
      >
        <button
          ref={triggerRef}
          type="button"
          className={[
            "infinity-dropdown-menu__trigger",
            triggerClassName,
          ]
            .filter(Boolean)
            .join(" ")}
          aria-label={triggerAriaLabel}
          aria-haspopup="menu"
          aria-expanded={isOpen}
          aria-controls={id}
          disabled={disabled}
          onClick={handleToggle}
          onKeyDown={handleTriggerKeyDown}
        >
          {trigger}

          <span
            className={[
              "infinity-dropdown-menu__chevron",
              isOpen
                ? "infinity-dropdown-menu__chevron--open"
                : "",
            ]
              .filter(Boolean)
              .join(" ")}
            aria-hidden="true"
          >
            ▾
          </span>
        </button>

        {isOpen && (
          <div
            id={id}
            className="infinity-dropdown-menu__panel"
          >
            <Menu
              items={items}
              size={menuSize}
              variant={menuVariant}
              ariaLabel={menuAriaLabel}
              onItemSelect={handleItemSelect}
            />
          </div>
        )}
      </div>
    );
  }
);

DropdownMenu.displayName = "DropdownMenu";
