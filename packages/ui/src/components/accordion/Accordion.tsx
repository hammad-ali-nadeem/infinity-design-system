
import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Accordion.css";

export type AccordionMode = "single" | "multiple";

export interface AccordionItemData {
  value: string;
  title: ReactNode;
  content: ReactNode;
  disabled?: boolean;
}
export type AccordionVariant =
  | "default"
  | "filled"
  | "separated";

export type AccordionColor =
  | "default"
  | "info"
  | "success"
  | "warning"
  | "danger";

export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  items: AccordionItemData[];
  mode?: AccordionMode;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  collapsible?: boolean;
  variant?: AccordionVariant;
  color?: AccordionColor;
}

interface AccordionContextValue {
  openValues: string[];
  toggleItem: (value: string) => void;
  collapsible: boolean;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(
  (
    {
      items,
      mode = "single",
      value,
      defaultValue,
      onValueChange,
      collapsible = true,
      variant = "default",
      color = "default",
      className = "",
      ...rest
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState<string | string[]>(
      defaultValue ?? (mode === "single" ? "" : [])
    );

    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const openValues = Array.isArray(currentValue)
      ? currentValue
      : currentValue
        ? [currentValue]
        : [];

    const toggleItem = (itemValue: string) => {
      let nextValue: string | string[];

      if (mode === "single") {
        const currentlyOpen = openValues.includes(itemValue);

        if (currentlyOpen && !collapsible) {
          return;
        }

        nextValue = currentlyOpen ? "" : itemValue;
      } else {
        const currentlyOpen = openValues.includes(itemValue);

        if (currentlyOpen) {
          nextValue = openValues.filter((item) => item !== itemValue);
        } else {
          nextValue = [...openValues, itemValue];
        }
      }

      if (!isControlled) {
        setInternalValue(nextValue);
      }

      onValueChange?.(nextValue);
    };

    const classes = [
    "infinity-accordion",
    `infinity-accordion--${mode}`,
    `infinity-accordion--${variant}`,
    `infinity-accordion--${color}`,
    className,
    ]
    .filter(Boolean)
    .join(" ");

    return (
      <AccordionContext.Provider
        value={{ openValues, toggleItem, collapsible }}
      >
        <div ref={ref} className={classes} {...rest}>
          {items.map((item) => (
            <AccordionItem
              key={item.value}
              item={item}
            />
          ))}
        </div>
      </AccordionContext.Provider>
    );
  }
);

Accordion.displayName = "Accordion";

interface AccordionItemProps {
  item: AccordionItemData;
}

function AccordionItem({ item }: AccordionItemProps) {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error("AccordionItem must be used inside Accordion.");
  }

  const generatedId = useId();
  const contentId = `infinity-accordion-content-${generatedId}`;
  const triggerId = `infinity-accordion-trigger-${generatedId}`;

  const isOpen = context.openValues.includes(item.value);

  const handleToggle = () => {
    if (!item.disabled) {
      context.toggleItem(item.value);
    }
  };

  return (
    <div
      className={[
        "infinity-accordion__item",
        isOpen ? "infinity-accordion__item--open" : "",
        item.disabled ? "infinity-accordion__item--disabled" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <h3 className="infinity-accordion__heading">
        <button
          id={triggerId}
          type="button"
          className="infinity-accordion__trigger"
          aria-expanded={isOpen}
          aria-controls={contentId}
          disabled={item.disabled}
          onClick={handleToggle}
        >
          <span className="infinity-accordion__title">
            {item.title}
          </span>

          <span
            className="infinity-accordion__chevron"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </span>
        </button>
      </h3>

      {isOpen && (
        <div
          id={contentId}
          role="region"
          aria-labelledby={triggerId}
          className="infinity-accordion__content"
        >
          <div className="infinity-accordion__content-inner">
            {item.content}
          </div>
        </div>
      )}
    </div>
  );
}

export interface AccordionTriggerProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}
