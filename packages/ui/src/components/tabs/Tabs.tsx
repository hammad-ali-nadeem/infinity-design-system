
import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import "./Tabs.css";

export type TabsOrientation = "horizontal" | "vertical";

export type TabsVariant = "default" | "pills" | "underline";

export type TabsColor =
  | "default"
  | "info"
  | "success"
  | "danger";

export interface TabItem {
  value: string;
  label: ReactNode;
  content: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps extends HTMLAttributes<HTMLDivElement> {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: TabsOrientation;
  variant?: TabsVariant;
  color?: TabsColor;
  fullWidth?: boolean;
}

interface TabsContextValue {
  activeValue: string;
  setActiveValue: (value: string) => void;
  orientation: TabsOrientation;
  variant: TabsVariant;
  color: TabsColor;
  baseId: string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

export const Tabs = forwardRef<HTMLDivElement, TabsProps>(
  (
    {
      items,
      value,
      defaultValue,
      onValueChange,
      orientation = "horizontal",
      variant = "underline",
      color = "default",
      fullWidth = false,
      className = "",
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();

    const firstEnabledValue = items.find((item) => !item.disabled)?.value ?? "";

    const [internalValue, setInternalValue] = useState(
      defaultValue ?? firstEnabledValue
    );

    const isControlled = value !== undefined;
    const activeValue = isControlled ? value : internalValue;

    const setActiveValue = (nextValue: string) => {
      const item = items.find((entry) => entry.value === nextValue);

      if (!item || item.disabled) {
        return;
      }

      if (!isControlled) {
        setInternalValue(nextValue);
      }

      onValueChange?.(nextValue);
    };

    const classes = [
      "infinity-tabs",
      `infinity-tabs--${orientation}`,
      `infinity-tabs--${variant}`,
      `infinity-tabs--${color}`,
      fullWidth ? "infinity-tabs--full-width" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <TabsContext.Provider
        value={{
          activeValue,
          setActiveValue,
          orientation,
          variant,
          color,
          baseId: `infinity-tabs-${generatedId}`,
        }}
      >
        <div
          ref={ref}
          className={classes}
          {...rest}
        >
          <div
            className="infinity-tabs__list"
            role="tablist"
            aria-orientation={orientation}
          >
            {items.map((item) => (
              <TabButton
                key={item.value}
                item={item}
              />
            ))}
          </div>

          {items.map((item) => (
            <TabPanel
              key={item.value}
              item={item}
            />
          ))}
        </div>
      </TabsContext.Provider>
    );
  }
);

Tabs.displayName = "Tabs";

interface TabButtonProps {
  item: TabItem;
}

function TabButton({ item }: TabButtonProps) {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("TabButton must be used inside Tabs.");
  }

  const isActive = context.activeValue === item.value;
  const tabId = `${context.baseId}-tab-${item.value}`;
  const panelId = `${context.baseId}-panel-${item.value}`;

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const buttons = Array.from(
      event.currentTarget
        .closest('[role="tablist"]')
        ?.querySelectorAll<HTMLButtonElement>(
          '[role="tab"]:not(:disabled)'
        ) ?? []
    );

    const currentIndex = buttons.indexOf(event.currentTarget);

    let nextIndex = currentIndex;

    if (
      context.orientation === "horizontal" &&
      event.key === "ArrowRight"
    ) {
      nextIndex = (currentIndex + 1) % buttons.length;
    } else if (
      context.orientation === "horizontal" &&
      event.key === "ArrowLeft"
    ) {
      nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    } else if (
      context.orientation === "vertical" &&
      event.key === "ArrowDown"
    ) {
      nextIndex = (currentIndex + 1) % buttons.length;
    } else if (
      context.orientation === "vertical" &&
      event.key === "ArrowUp"
    ) {
      nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = buttons.length - 1;
    } else {
      return;
    }

    event.preventDefault();

    const nextButton = buttons[nextIndex];

    if (nextButton) {
      nextButton.focus();
      nextButton.click();
    }
  };

  return (
    <button
      id={tabId}
      type="button"
      role="tab"
      className={[
        "infinity-tabs__trigger",
        isActive ? "infinity-tabs__trigger--active" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-selected={isActive}
      aria-controls={panelId}
      tabIndex={isActive ? 0 : -1}
      disabled={item.disabled}
      onClick={() => context.setActiveValue(item.value)}
      onKeyDown={handleKeyDown}
    >
      {item.icon && (
        <span className="infinity-tabs__icon" aria-hidden="true">
          {item.icon}
        </span>
      )}

      <span>{item.label}</span>
    </button>
  );
}

interface TabPanelProps {
  item: TabItem;
}

function TabPanel({ item }: TabPanelProps) {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("TabPanel must be used inside Tabs.");
  }

  const isActive = context.activeValue === item.value;
  const tabId = `${context.baseId}-tab-${item.value}`;
  const panelId = `${context.baseId}-panel-${item.value}`;

  return (
    <div
      id={panelId}
      role="tabpanel"
      aria-labelledby={tabId}
      tabIndex={0}
      hidden={!isActive}
      className="infinity-tabs__panel"
    >
      {item.content}
    </div>
  );
}
