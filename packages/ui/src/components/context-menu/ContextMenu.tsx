
import {
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";

import {
  Menu,
  type MenuEntry,
  type MenuItem,
  type MenuSize,
  type MenuVariant,
} from "../menu";

import "./ContextMenu.css";

export interface ContextMenuPosition {
  x: number;
  y: number;
}

export interface ContextMenuProps
  extends Omit<
    HTMLAttributes<HTMLDivElement>,
    "children" | "onContextMenu" | "onKeyDown"
  > {
  children: ReactNode;
  items: MenuEntry[];
  disabled?: boolean;
  menuSize?: MenuSize;
  menuVariant?: MenuVariant;
  ariaLabel?: string;
  onItemSelect?: (item: MenuItem) => void;
}

export function ContextMenu({
  children,
  items,
  disabled = false,
  menuSize = "md",
  menuVariant = "default",
  ariaLabel = "Context menu",
  onItemSelect,
  className = "",
  ...props
}: ContextMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<ContextMenuPosition>({
    x: 0,
    y: 0,
  });

  const rootRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const generatedId = useId();
  const menuId = `${generatedId}-context-menu`;

  const openMenu = (x: number, y: number) => {
    if (disabled) {
      return;
    }

    setPosition({ x, y });
    setIsOpen(true);
  };

  const closeMenu = (restoreFocus = false) => {
    setIsOpen(false);

    if (restoreFocus) {
      targetRef.current?.focus();
    }
  };

  const handleContextMenu = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault();

    openMenu(event.clientX, event.clientY);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const isContextMenuKey =
      event.key === "ContextMenu" ||
      (event.shiftKey && event.key === "F10");

    if (!isContextMenuKey || disabled) {
      return;
    }

    event.preventDefault();

    const rect = targetRef.current?.getBoundingClientRect();

    if (!rect) {
      return;
    }

    openMenu(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2
    );
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const firstMenuItem =
      menuRef.current?.querySelector<HTMLButtonElement>(
        '[role="menuitem"]:not(:disabled)'
      );

    firstMenuItem?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const menuElement = menuRef.current;

    if (!menuElement) {
      return;
    }

    const rect = menuElement.getBoundingClientRect();

    const nextX = Math.max(
      8,
      Math.min(position.x, window.innerWidth - rect.width - 8)
    );

    const nextY = Math.max(
      8,
      Math.min(position.y, window.innerHeight - rect.height - 8)
    );

    if (nextX !== position.x || nextY !== position.y) {
      setPosition({ x: nextX, y: nextY });
    }
  }, [isOpen, position]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        closeMenu();
      }
    };

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    if (disabled) {
      setIsOpen(false);
    }
  }, [disabled]);

  const handleItemSelect = (item: MenuItem) => {
    onItemSelect?.(item);
    closeMenu(true);
  };

  return (
    <div
      {...props}
      ref={rootRef}
      className={[
        "ds-context-menu",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onContextMenu={handleContextMenu}
    >
      <div
        ref={targetRef}
        className="ds-context-menu__target"
        tabIndex={disabled ? undefined : 0}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onKeyDown={handleKeyDown}
      >
        {children}
      </div>

      {isOpen && (
        <div
          ref={menuRef}
          id={menuId}
          className="ds-context-menu__panel"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
          }}
        >
          <Menu
            items={items}
            size={menuSize}
            variant={menuVariant}
            ariaLabel={ariaLabel}
            onItemSelect={handleItemSelect}
          />
        </div>
      )}
    </div>
  );
}

export default ContextMenu;
