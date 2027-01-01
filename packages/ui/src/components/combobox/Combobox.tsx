
import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type InputHTMLAttributes,
  type KeyboardEvent,
} from "react";

import "./Combobox.css";

export type ComboboxSize = "sm" | "md" | "lg";

export interface ComboboxOption {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
}

export interface ComboboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  | "value"
  | "defaultValue"
  | "onChange"
  | "onSelect"
  | "size"
  | "multiple"
> {
  options: ComboboxOption[];
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  onSelect?: (option: ComboboxOption) => void;
  multiple?: boolean;
  size?: ComboboxSize;
  loading?: boolean;
  clearable?: boolean;
  searchable?: boolean;
  placeholder?: string;
  emptyMessage?: string;
  loadingMessage?: string;
  selectAllLabel?: string;
  clearAllLabel?: string;
  filterOptions?: (
    options: ComboboxOption[],
    query: string,
  ) => ComboboxOption[];
  dropdownClassName?: string;
}

export const Combobox = forwardRef<
  HTMLInputElement,
  ComboboxProps
>(function Combobox(
  {
    options,
    value,
    defaultValue,
    onValueChange,
    onSelect,
    multiple = false,
    size = "md",
    loading = false,
    clearable = true,
    searchable = true,
    placeholder = "Select an option...",
    emptyMessage = "No options found.",
    loadingMessage = "Loading...",
    selectAllLabel = "Select all",
    clearAllLabel = "Clear all",
    filterOptions,
    dropdownClassName,
    disabled,
    className,
    id,
    onFocus,
    onBlur,
    onKeyDown,
    ...inputProps
  },
  forwardedRef,
) {
  const generatedId = useId();
  const inputId = id ?? `infinity-combobox-${generatedId}`;
  const listboxId = `${inputId}-listbox`;

  const rootRef = useRef<HTMLDivElement>(null);

  // Explicitly nullable mutable ref.
  const internalInputRef = useRef<HTMLInputElement | null>(null);

  const [internalValue, setInternalValue] = useState<
    string | string[]
  >(defaultValue ?? (multiple ? [] : ""));

  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const selectedValue = value !== undefined ? value : internalValue;

  const selectedValues = useMemo(() => {
    if (Array.isArray(selectedValue)) {
      return selectedValue;
    }

    return selectedValue ? [selectedValue] : [];
  }, [selectedValue]);

  const selectedOptions = useMemo(
    () =>
      options.filter((option) =>
        selectedValues.includes(option.value),
      ),
    [options, selectedValues],
  );

  const filteredOptions = useMemo(() => {
    const availableOptions = filterOptions
      ? filterOptions(options, query)
      : options.filter((option) => {
          const searchText = query.toLowerCase();

          return (
            option.label.toLowerCase().includes(searchText) ||
            option.description?.toLowerCase().includes(searchText)
          );
        });

    return availableOptions;
  }, [options, query, filterOptions]);

  const enabledOptions = filteredOptions.filter(
    (option) => !option.disabled,
  );

  const setSelectedValue = (nextValue: string | string[]) => {
    if (value === undefined) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  };

  const isSelected = (optionValue: string) =>
    selectedValues.includes(optionValue);

  const selectOption = (option: ComboboxOption) => {
    if (option.disabled || disabled) return;

    if (multiple) {
      const nextValues = isSelected(option.value)
        ? selectedValues.filter(
            (item) => item !== option.value,
          )
        : [...selectedValues, option.value];

      setSelectedValue(nextValues);
      setQuery("");
    } else {
      setSelectedValue(option.value);
      setQuery("");
      setOpen(false);
    }

    onSelect?.(option);
    setActiveIndex(-1);
  };

  const removeOption = (optionValue: string) => {
    if (disabled) return;

    if (multiple) {
      setSelectedValue(
        selectedValues.filter((item) => item !== optionValue),
      );
    } else {
      setSelectedValue("");
    }
  };

  const clearSelection = () => {
    if (disabled) return;

    setSelectedValue(multiple ? [] : "");
    setQuery("");
    setActiveIndex(-1);
  };

  const selectAll = () => {
    if (disabled || !multiple) return;

    const availableValues = enabledOptions.map(
      (option) => option.value,
    );

    const nextValues = Array.from(
      new Set([...selectedValues, ...availableValues]),
    );

    setSelectedValue(nextValues);
  };

  const moveActiveOption = (direction: number) => {
    if (enabledOptions.length === 0) return;

    setActiveIndex((current) => {
      if (current === -1) {
        return direction > 0
          ? 0
          : enabledOptions.length - 1;
      }

      return (
        (current + direction + enabledOptions.length) %
        enabledOptions.length
      );
    });
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    onKeyDown?.(event);

    if (event.defaultPrevented) return;

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setOpen(true);
        moveActiveOption(1);
        break;

      case "ArrowUp":
        event.preventDefault();
        setOpen(true);
        moveActiveOption(-1);
        break;

      case "Enter":
        if (open && activeIndex >= 0) {
          event.preventDefault();

          const activeOption = enabledOptions[activeIndex];

          if (activeOption) {
            selectOption(activeOption);
          }
        } else {
          setOpen(true);
        }
        break;

      case "Escape":
        setOpen(false);
        setActiveIndex(-1);
        break;

      case "Backspace":
        if (multiple && !query && selectedValues.length > 0) {
          removeOption(selectedValues[selectedValues.length - 1]);
        }
        break;

      case "Tab":
        setOpen(false);
        break;
    }
  };

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick,
      );
    };
  }, [open]);

  useEffect(() => {
    if (activeIndex < 0) return;

    const activeOption = enabledOptions[activeIndex];

    if (!activeOption) return;

    const optionElement = document.getElementById(
      `${listboxId}-${activeOption.value}`,
    );

    optionElement?.scrollIntoView?.({
      block: "nearest",
    });
  }, [activeIndex, enabledOptions, listboxId]);

  const activeOptionId =
    activeIndex >= 0 && enabledOptions[activeIndex]
      ? `${listboxId}-${enabledOptions[activeIndex].value}`
      : undefined;

  const selectedLabel = selectedOptions
    .map((option) => option.label)
    .join(", ");

  const rootClassName = [
    "infinity-combobox",
    `infinity-combobox--${size}`,
    multiple ? "infinity-combobox--multiple" : "",
    open ? "infinity-combobox--open" : "",
    disabled ? "infinity-combobox--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={rootRef} className={rootClassName}>
      <div
        className="infinity-combobox__control"
        onClick={() => {
          if (disabled) return;

          setOpen(true);
          internalInputRef.current?.focus();
        }}
      >
        {multiple &&
          selectedOptions.map((option) => (
            <span
              key={option.value}
              className="infinity-combobox__tag"
            >
              <span>{option.label}</span>

              <button
                type="button"
                className="infinity-combobox__tag-remove"
                aria-label={`Remove ${option.label}`}
                disabled={disabled}
                onClick={(event) => {
                  event.stopPropagation();
                  removeOption(option.value);
                }}
              >
                ×
              </button>
            </span>
          ))}

        <input
          {...inputProps}
          ref={(element) => {
            internalInputRef.current = element;

            if (typeof forwardedRef === "function") {
              forwardedRef(element);
            } else if (forwardedRef) {
              forwardedRef.current = element;
            }
          }}
          id={inputId}
          className="infinity-combobox__input"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-activedescendant={activeOptionId}
          aria-haspopup="listbox"
          autoComplete="off"
          disabled={disabled}
          readOnly={!searchable}
          placeholder={
            multiple
              ? selectedOptions.length === 0
                ? placeholder
                : ""
              : query || selectedLabel
                ? ""
                : placeholder
          }
          value={
                multiple
                    ? searchable
                    ? query
                    : ""
                    : searchable && open
                    ? query
                    : selectedLabel
                }
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={(event) => {
            setOpen(true);
            onFocus?.(event);
          }}
          onBlur={onBlur}
          onKeyDown={handleKeyDown}
        />

        {clearable && selectedValues.length > 0 && !disabled && (
          <button
            type="button"
            className="infinity-combobox__clear"
            aria-label="Clear selection"
            onClick={(event) => {
              event.stopPropagation();
              clearSelection();
              internalInputRef.current?.focus();
            }}
          >
            ×
          </button>
        )}

        <span className="infinity-combobox__arrow" aria-hidden="true">
          <svg
            viewBox="0 0 16 16"
            width="16"
            height="16"
            fill="none"
          >
            <path
              d="m4 6 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      {open && !disabled && (
        <div
          className={[
            "infinity-combobox__dropdown",
            dropdownClassName ?? "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {multiple && enabledOptions.length > 0 && (
            <div className="infinity-combobox__actions">
              <button type="button" onClick={selectAll}>
                {selectAllLabel}
              </button>

              <button
                type="button"
                onClick={clearSelection}
                disabled={selectedValues.length === 0}
              >
                {clearAllLabel}
              </button>
            </div>
          )}

          {loading ? (
            <div
              className="infinity-combobox__message"
              role="status"
            >
              {loadingMessage}
            </div>
          ) : filteredOptions.length === 0 ? (
            <div className="infinity-combobox__message">
              {emptyMessage}
            </div>
          ) : (
            <ul
              id={listboxId}
              className="infinity-combobox__options"
              role="listbox"
              aria-multiselectable={multiple}
            >
              {filteredOptions.map((option) => {
                const optionIndex = enabledOptions.findIndex(
                  (item) => item.value === option.value,
                );

                const selected = isSelected(option.value);

                return (
                  <li
                    key={option.value}
                    id={`${listboxId}-${option.value}`}
                    role="option"
                    aria-selected={selected}
                    aria-disabled={option.disabled || undefined}
                    className={[
                      "infinity-combobox__option",
                      selected
                        ? "infinity-combobox__option--selected"
                        : "",
                      option.disabled
                        ? "infinity-combobox__option--disabled"
                        : "",
                      optionIndex === activeIndex
                        ? "infinity-combobox__option--active"
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onMouseEnter={() => {
                      if (!option.disabled) {
                        setActiveIndex(optionIndex);
                      }
                    }}
                    onMouseDown={(event) => {
                      event.preventDefault();
                    }}
                    onClick={() => selectOption(option)}
                  >
                    <span className="infinity-combobox__option-content">
                      <span className="infinity-combobox__option-label">
                        {option.label}
                      </span>

                      {option.description && (
                        <span className="infinity-combobox__option-description">
                          {option.description}
                        </span>
                      )}
                    </span>

                    {selected && (
                      <span
                        className="infinity-combobox__check"
                        aria-hidden="true"
                      >
                        ✓
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
});

Combobox.displayName = "Combobox";

export default Combobox;
