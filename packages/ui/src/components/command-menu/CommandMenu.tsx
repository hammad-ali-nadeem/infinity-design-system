
import {
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import {
  Menu,
  type MenuEntry,
  type MenuItem,
  type MenuSize,
  type MenuVariant,
} from "../menu";

import "./CommandMenu.css";

export interface CommandMenuItem extends MenuItem {
  keywords?: string[];
  searchText?: string;
}

export interface CommandMenuSeparator {
  type: "separator";
  id: string;
}

export type CommandMenuEntry =
  | CommandMenuItem
  | CommandMenuSeparator;

export interface CommandMenuProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  items: CommandMenuEntry[];
  trigger?: ReactNode;
  placeholder?: string;
  emptyMessage?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onItemSelect?: (item: CommandMenuItem) => void;
  menuSize?: MenuSize;
  menuVariant?: MenuVariant;
  ariaLabel?: string;
  closeOnSelect?: boolean;
  shortcut?: boolean;
  disabled?: boolean;
}

function isSeparator(
  item: CommandMenuEntry
): item is CommandMenuSeparator {
  return "type" in item && item.type === "separator";
}

function getSearchText(item: CommandMenuItem): string {
  const label =
    typeof item.label === "string" ? item.label : "";

  const description =
    typeof item.description === "string"
      ? item.description
      : "";

  return [
    label,
    description,
    item.searchText ?? "",
    ...(item.keywords ?? []),
  ]
    .join(" ")
    .toLowerCase();
}

function filterCommandItems(
  items: CommandMenuEntry[],
  query: string
): MenuEntry[] {
  if (!query.trim()) {
    return items as MenuEntry[];
  }

  const groups: CommandMenuItem[][] = [];
  let currentGroup: CommandMenuItem[] = [];

  items.forEach((item) => {
    if (isSeparator(item)) {
      if (currentGroup.length > 0) {
        groups.push(currentGroup);
      }

      currentGroup = [];
      return;
    }

    if (getSearchText(item).includes(query.trim().toLowerCase())) {
      currentGroup.push(item);
    }
  });

  if (currentGroup.length > 0) {
    groups.push(currentGroup);
  }

  const result: MenuEntry[] = [];

  groups.forEach((group, index) => {
    if (index > 0) {
      result.push({
        type: "separator",
        id: `filtered-separator-${index}`,
      });
    }

    result.push(...group);
  });

  return result;
}

export function CommandMenu({
  items,
  trigger = "Search commands...",
  placeholder = "Type a command or search...",
  emptyMessage = "No commands found.",
  open,
  defaultOpen = false,
  onOpenChange,
  onItemSelect,
  menuSize = "md",
  menuVariant = "default",
  ariaLabel = "Command menu",
  closeOnSelect = true,
  shortcut = true,
  disabled = false,
  className = "",
  ...props
}: CommandMenuProps) {
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [search, setSearch] = useState("");

  const inputRef = useRef<HTMLInputElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const generatedId = useId();

  const isControlled = open !== undefined;
  const isOpen = isControlled ? open : internalOpen;

  const filteredItems = filterCommandItems(items, search);

  const updateOpen = (nextOpen: boolean) => {
    if (disabled && nextOpen) {
      return;
    }

    if (!isControlled) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);

    if (!nextOpen) {
      setSearch("");
    }
  };

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const frame = requestAnimationFrame(() => {
      inputRef.current?.focus();
    });

    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  useEffect(() => {
    if (!shortcut || disabled) {
      return;
    }

    const handleShortcut = (event: KeyboardEvent) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        updateOpen(!isOpen);
      }
    };

    document.addEventListener("keydown", handleShortcut);

    return () => {
      document.removeEventListener("keydown", handleShortcut);
    };
  }, [shortcut, disabled, isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !panelRef.current?.contains(event.target)
      ) {
        updateOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        updateOpen(false);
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
    if (disabled && isOpen) {
      updateOpen(false);
    }
  }, [disabled, isOpen]);

  const handleItemSelect = (item: MenuItem) => {
    const command = items.find(
      (entry): entry is CommandMenuItem =>
        !isSeparator(entry) && entry.id === item.id
    );

    if (!command) {
      return;
    }

    onItemSelect?.(command);

    if (closeOnSelect) {
      updateOpen(false);
    }
  };

  return (
    <div
      {...props}
      className={[
        "ds-command-menu",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <button
        type="button"
        className="ds-command-menu__trigger"
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={`${generatedId}-dialog`}
        onClick={() => updateOpen(!isOpen)}
      >
        <span>{trigger}</span>

        {shortcut && (
          <kbd className="ds-command-menu__shortcut">
            Ctrl K
          </kbd>
        )}
      </button>

      {isOpen && (
        <div className="ds-command-menu__overlay">
          <div
            ref={panelRef}
            id={`${generatedId}-dialog`}
            className="ds-command-menu__dialog"
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel}
          >
            <div className="ds-command-menu__search">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="m16 16 4 4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>

              <input
                ref={inputRef}
                type="search"
                value={search}
                placeholder={placeholder}
                aria-label="Search commands"
                onChange={(event) => setSearch(event.target.value)}
              />

              <kbd>ESC</kbd>
            </div>

            <div className="ds-command-menu__results">
              {filteredItems.length > 0 ? (
                <Menu
                  items={filteredItems}
                  size={menuSize}
                  variant={menuVariant}
                  ariaLabel={ariaLabel}
                  onItemSelect={handleItemSelect}
                />
              ) : (
                <div className="ds-command-menu__empty">
                  {emptyMessage}
                </div>
              )}
            </div>

            <div className="ds-command-menu__footer">
              <span><kbd>↑</kbd> <kbd>↓</kbd> Navigate</span>
              <span><kbd>Enter</kbd> Select</span>
              <span><kbd>Esc</kbd> Close</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CommandMenu;
