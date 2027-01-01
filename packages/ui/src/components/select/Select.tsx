
import {
  forwardRef,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import "./Select.css";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export type SelectSize = "sm" | "md" | "lg";

export type SelectValue = string | string[];

export interface SelectProps {
  /** Available choices. */
  options: SelectOption[];

  /** Visible field label. */
  label?: string;

  /** Placeholder shown when nothing is selected. */
  placeholder?: string;

  /** Supporting text below the field. */
  helperText?: string;

  /** Validation error displayed below the field. */
  errorMessage?: string;

  /** Controlled selected value. */
  value?: SelectValue;

  /** Initial value for uncontrolled usage. */
  defaultValue?: SelectValue;

  /** Called whenever the selection changes. */
  onValueChange?: (value: SelectValue) => void;

  /** Enables selection of multiple options. */
  multiple?: boolean;

  /** Enables filtering options with a search field. */
  searchable?: boolean;

  /** Displays a clear-selection control. */
  clearable?: boolean;

  /** Displays a loading message instead of options. */
  loading?: boolean;

  /** Disables the entire component. */
  disabled?: boolean;

  /** Makes selection mandatory in the form UI. */
  required?: boolean;

  /** Controls the field dimensions. */
  size?: SelectSize;

  /** Width behaviour. */
  fullWidth?: boolean;

  /** Accessible field identifier. */
  id?: string;

  /** HTML form field name. */
  name?: string;

  /** Additional CSS class. */
  className?: string;

  /** Message displayed when no options match. */
  emptyMessage?: string;

  /** Accessible label for the search field. */
  searchPlaceholder?: string;
}

export const Select = forwardRef<HTMLButtonElement, SelectProps>(
  function Select(
    {
      options,
      label,
      placeholder = "Select an option",
      helperText,
      errorMessage,
      value,
      defaultValue,
      onValueChange,
      multiple = false,
      searchable = false,
      clearable = false,
      loading = false,
      disabled = false,
      required = false,
      size = "md",
      fullWidth = true,
      id,
      name,
      className,
      emptyMessage = "No options found.",
      searchPlaceholder = "Search options...",
    },
    forwardedRef
  ) {
    const generatedId = useId();
    const selectId = id ?? `infinity-select-${generatedId}`;
    const labelId = `${selectId}-label`;
    const helperId = `${selectId}-helper`;
    const errorId = `${selectId}-error`;
    const listboxId = `${selectId}-listbox`;
    const searchId = `${selectId}-search`;

    const rootRef = useRef<HTMLDivElement>(null);
    const listboxRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);

    const [internalValue, setInternalValue] = useState<SelectValue>(
      defaultValue ?? (multiple ? [] : "")
    );

    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);

    const selectedValue = value !== undefined ? value : internalValue;

    const selectedValues = Array.isArray(selectedValue)
      ? selectedValue
      : selectedValue
        ? [selectedValue]
        : [];

    const filteredOptions = useMemo(() => {
      const query = search.trim().toLowerCase();

      if (!query) return options;

      return options.filter((option) =>
        option.label.toLowerCase().includes(query)
      );
    }, [options, search]);

    const enabledOptions = filteredOptions.filter(
      (option) => !option.disabled
    );

    const hasError = Boolean(errorMessage);

    const describedBy = [
      helperText && !hasError ? helperId : undefined,
      hasError ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    const selectedLabels = selectedValues
      .map((selected) =>
        options.find((option) => option.value === selected)?.label
      )
      .filter((item): item is string => Boolean(item));

    function updateValue(nextValue: SelectValue) {
      if (value === undefined) {
        setInternalValue(nextValue);
      }

      onValueChange?.(nextValue);
    }

    function closeDropdown() {
      setOpen(false);
      setSearch("");
    }

    function openDropdown() {
      if (disabled || loading) return;

      setOpen(true);

      const selectedIndex = filteredOptions.findIndex(
        (option) =>
          selectedValues.includes(option.value) && !option.disabled
      );

      setActiveIndex(selectedIndex >= 0 ? selectedIndex : 0);
    }

    function selectOption(option: SelectOption) {
      if (option.disabled) return;

      if (multiple) {
        const nextValues = selectedValues.includes(option.value)
          ? selectedValues.filter((item) => item !== option.value)
          : [...selectedValues, option.value];

        updateValue(nextValues);
      } else {
        updateValue(option.value);
        closeDropdown();
      }
    }

    function clearSelection() {
      updateValue(multiple ? [] : "");
      setSearch("");
    }

    function handleListboxKeyDown(
      event: KeyboardEvent<HTMLDivElement>
    ) {
      if (event.key === "ArrowDown") {
        event.preventDefault();

        setActiveIndex((current) =>
          enabledOptions.length
            ? (current + 1) % enabledOptions.length
            : 0
        );
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();

        setActiveIndex((current) =>
          enabledOptions.length
            ? (current - 1 + enabledOptions.length) %
              enabledOptions.length
            : 0
        );
      }

      if (event.key === "Home") {
        event.preventDefault();
        setActiveIndex(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        setActiveIndex(Math.max(0, enabledOptions.length - 1));
      }

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();

        const option = enabledOptions[activeIndex];

        if (option) selectOption(option);
      }

      if (event.key === "Escape") {
        event.preventDefault();
        closeDropdown();
      }
    }

    useEffect(() => {
      if (!open) return;

      if (searchable) {
        searchRef.current?.focus();
      } else {
        listboxRef.current?.focus();
      }
    }, [open, searchable]);

    useEffect(() => {
      function handleOutsidePointer(event: PointerEvent) {
        if (
          rootRef.current &&
          !rootRef.current.contains(event.target as Node)
        ) {
          closeDropdown();
        }
      }

      document.addEventListener("pointerdown", handleOutsidePointer);

      return () => {
        document.removeEventListener(
          "pointerdown",
          handleOutsidePointer
        );
      };
    }, []);

    useEffect(() => {
      if (activeIndex >= enabledOptions.length) {
        setActiveIndex(0);
      }
    }, [activeIndex, enabledOptions.length]);

    const classes = [
      "infinity-select",
      `infinity-select--${size}`,
      fullWidth ? "infinity-select--full-width" : "",
      hasError ? "infinity-select--error" : "",
      disabled ? "infinity-select--disabled" : "",
      open ? "infinity-select--open" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className="infinity-select-field" ref={rootRef}>
        {label && (
          <label
            className="infinity-select-label"
            id={labelId}
            htmlFor={selectId}
          >
            {label}
            {required && (
              <span className="infinity-select-required" aria-hidden="true">
                {" "}*
              </span>
            )}
          </label>
        )}

        <div className="infinity-select-control">
          <button
            ref={forwardedRef}
            id={selectId}
            type="button"
            className={classes}
            disabled={disabled || loading}
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={listboxId}
            aria-labelledby={label ? labelId : undefined}
            aria-label={!label ? placeholder : undefined}
            aria-describedby={describedBy}
            aria-invalid={hasError || undefined}
            aria-required={required || undefined}
            onClick={() => {
              if (open) {
                closeDropdown();
              } else {
                openDropdown();
              }
            }}
            onKeyDown={(event) => {
              if (
                event.key === "ArrowDown" ||
                event.key === "Enter" ||
                event.key === " "
              ) {
                event.preventDefault();
                openDropdown();
              }

              if (event.key === "Escape") {
                closeDropdown();
              }
            }}
          >
            <span
              className={
                selectedLabels.length
                  ? "infinity-select-value"
                  : "infinity-select-placeholder"
              }
            >
              {selectedLabels.length
                ? multiple
                  ? `${selectedLabels.length} selected`
                  : selectedLabels[0]
                : placeholder}
            </span>

            <span className="infinity-select-chevron" aria-hidden="true">
              {open ? "▴" : "▾"}
            </span>
          </button>

          {clearable && selectedValues.length > 0 && !disabled && (
            <button
              type="button"
              className="infinity-select-clear"
              aria-label="Clear selection"
              onClick={clearSelection}
            >
              ×
            </button>
          )}
        </div>

        {open && (
          <div className="infinity-select-dropdown">
            {searchable && (
              <div className="infinity-select-search-wrapper">
                <input
                  ref={searchRef}
                  id={searchId}
                  type="search"
                  className="infinity-select-search"
                  placeholder={searchPlaceholder}
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setActiveIndex(0);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "ArrowDown") {
                      event.preventDefault();
                      listboxRef.current?.focus();
                    }

                    if (event.key === "Escape") {
                      closeDropdown();
                    }
                  }}
                  aria-label={searchPlaceholder}
                />
              </div>
            )}

            {loading ? (
              <div className="infinity-select-message" role="status">
                Loading options...
              </div>
            ) : filteredOptions.length === 0 ? (
              <div className="infinity-select-message">
                {emptyMessage}
              </div>
            ) : (
              <div
                ref={listboxRef}
                id={listboxId}
                className="infinity-select-options"
                role="listbox"
                tabIndex={0}
                aria-labelledby={label ? labelId : undefined}
                aria-multiselectable={multiple || undefined}
                aria-activedescendant={
                  enabledOptions[activeIndex]
                    ? `${selectId}-option-${enabledOptions[activeIndex].value}`
                    : undefined
                }
                onKeyDown={handleListboxKeyDown}
              >
                {filteredOptions.map((option) => {
                  const selected = selectedValues.includes(option.value);

                  const optionIndex = enabledOptions.findIndex(
                    (item) => item.value === option.value
                  );

                  return (
                    <div
                      key={option.value}
                      id={`${selectId}-option-${option.value}`}
                      className={[
                        "infinity-select-option",
                        selected ? "infinity-select-option--selected" : "",
                        option.disabled
                          ? "infinity-select-option--disabled"
                          : "",
                        optionIndex === activeIndex
                          ? "infinity-select-option--active"
                          : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      role="option"
                      aria-selected={selected}
                      aria-disabled={option.disabled || undefined}
                      onMouseEnter={() => {
                        if (!option.disabled && optionIndex >= 0) {
                          setActiveIndex(optionIndex);
                        }
                      }}
                      onClick={() => selectOption(option)}
                    >
                      <span>{option.label}</span>

                      {selected && (
                        <span
                          className="infinity-select-option-check"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {hasError ? (
          <p
            className="infinity-select-message infinity-select-message--error"
            id={errorId}
            role="alert"
          >
            {errorMessage}
          </p>
        ) : helperText ? (
          <p
            className="infinity-select-message"
            id={helperId}
          >
            {helperText}
          </p>
        ) : null}

        {name && (
          <input
            type="hidden"
            name={name}
            value={
              multiple
                ? selectedValues.join(",")
                : selectedValues[0] ?? ""
            }
          />
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
