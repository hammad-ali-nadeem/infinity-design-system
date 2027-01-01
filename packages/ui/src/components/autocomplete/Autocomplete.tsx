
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

import "./Autocomplete.css";

export type AutocompleteSize = "sm" | "md" | "lg";

export interface AutocompleteOption {
  label: string;
  value: string;
  disabled?: boolean;
  description?: string;
}

export interface AutocompleteProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "value" | "defaultValue" | "onChange" | "onSelect" | "size"
  > {
  options: AutocompleteOption[];

  value?: string;
  defaultValue?: string;

  onValueChange?: (value: string) => void;
  onSelect?: (option: AutocompleteOption) => void;

  size?: AutocompleteSize;
  loading?: boolean;
  clearable?: boolean;
  filterOptions?: (
    options: AutocompleteOption[],
    query: string,
  ) => AutocompleteOption[];

  emptyMessage?: string;
  loadingMessage?: string;
  dropdownClassName?: string;
}

export const Autocomplete = forwardRef<
  HTMLInputElement,
  AutocompleteProps
>(function Autocomplete(
  {
    options,
    value,
    defaultValue = "",
    onValueChange,
    onSelect,
    size = "md",
    loading = false,
    clearable = true,
    filterOptions,
    emptyMessage = "No results found",
    loadingMessage = "Loading...",
    dropdownClassName,
    placeholder = "Search...",
    disabled = false,
    className,
    id,
    onBlur,
    onFocus,
    onKeyDown,
    ...inputProps
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const listboxId = `${inputId}-listbox`;

  const isControlled = value !== undefined;

  const [internalValue, setInternalValue] = useState(
    defaultValue,
  );

  const selectedValue = isControlled
    ? value ?? ""
    : internalValue;

  const selectedOption = options.find(
    (option) => option.value === selectedValue,
  );

  const [query, setQuery] = useState(
    selectedOption?.label ?? selectedValue,
  );

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const rootRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const option = options.find(
      (item) => item.value === selectedValue,
    );

    setQuery(option?.label ?? selectedValue);
  }, [selectedValue, options]);

  const filteredOptions = useMemo(() => {
    if (filterOptions) {
      return filterOptions(options, query);
    }

    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return options;

    return options.filter((option) => {
      return (
        option.label.toLowerCase().includes(normalizedQuery) ||
        option.value.toLowerCase().includes(normalizedQuery) ||
        option.description?.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [options, query, filterOptions]);

  const enabledOptions = useMemo(
    () =>
      filteredOptions
        .map((option, index) => ({ option, index }))
        .filter(({ option }) => !option.disabled),
    [filteredOptions],
  );

  const setValue = (nextValue: string) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  };

  const selectOption = (option: AutocompleteOption) => {
    if (option.disabled) return;

    setQuery(option.label);
    setValue(option.value);
    setIsOpen(false);
    setActiveIndex(-1);
    onSelect?.(option);
  };

  const clearValue = () => {
    setQuery("");
    setValue("");
    setIsOpen(false);
    setActiveIndex(-1);
  };

  const moveActiveOption = (direction: 1 | -1) => {
    if (enabledOptions.length === 0) return;

    const currentPosition = enabledOptions.findIndex(
      ({ index }) => index === activeIndex,
    );

    const nextPosition =
      currentPosition === -1
        ? direction === 1
          ? 0
          : enabledOptions.length - 1
        : (
            currentPosition +
            direction +
            enabledOptions.length
          ) % enabledOptions.length;

    const nextIndex = enabledOptions[nextPosition].index;

    setActiveIndex(nextIndex);

    optionRefs.current[nextIndex]?.scrollIntoView({
      block: "nearest",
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
        setIsOpen(true);
        moveActiveOption(1);
        break;

      case "ArrowUp":
        event.preventDefault();
        setIsOpen(true);
        moveActiveOption(-1);
        break;

      case "Enter":
        if (isOpen && activeIndex >= 0) {
          event.preventDefault();

          const option = filteredOptions[activeIndex];

          if (option) {
            selectOption(option);
          }
        }
        break;

      case "Escape":
        setIsOpen(false);
        setActiveIndex(-1);
        break;

      case "Tab":
        setIsOpen(false);
        setActiveIndex(-1);
        break;

      default:
        break;
    }
  };

  const handleInputChange = (
    nextValue: string,
  ) => {
    setQuery(nextValue);
    setIsOpen(true);
    setActiveIndex(-1);

    if (nextValue === "") {
      setValue("");
    }
  };

  const handleBlur = (
    event: React.FocusEvent<HTMLInputElement>,
  ) => {
    onBlur?.(event);

    // Allow an option click to finish before closing.
    requestAnimationFrame(() => {
      if (
        !rootRef.current?.contains(document.activeElement)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);

        const option = options.find(
          (item) => item.value === selectedValue,
        );

        setQuery(option?.label ?? selectedValue);
      }
    });
  };

  const classes = [
    "ds-autocomplete",
    `ds-autocomplete--${size}`,
    disabled && "ds-autocomplete--disabled",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const dropdownClasses = [
    "ds-autocomplete__dropdown",
    dropdownClassName,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={rootRef}
      className={classes}
    >
      <div className="ds-autocomplete__control">
        <input
          {...inputProps}
          ref={ref}
          id={inputId}
          type="text"
          className="ds-autocomplete__input"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-activedescendant={
            isOpen && activeIndex >= 0
              ? `${listboxId}-option-${activeIndex}`
              : undefined
          }
          autoComplete="off"
          placeholder={placeholder}
          disabled={disabled}
          value={query}
          onChange={(event) =>
            handleInputChange(event.target.value)
          }
          onFocus={(event) => {
            onFocus?.(event);
            setIsOpen(true);
          }}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
        />

        {clearable && query && !disabled && (
          <button
            type="button"
            className="ds-autocomplete__clear"
            aria-label="Clear selection"
            onMouseDown={(event) => event.preventDefault()}
            onClick={clearValue}
          >
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path
                d="M5 5L15 15M15 5L5 15"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}

        <span className="ds-autocomplete__indicator" aria-hidden="true">
          <svg viewBox="0 0 20 20">
            <path
              d="M5 7.5L10 12.5L15 7.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      {isOpen && !disabled && (
        <div className={dropdownClasses}>
          <div
            id={listboxId}
            className="ds-autocomplete__list"
            role="listbox"
            aria-label="Suggestions"
          >
            {loading ? (
              <div className="ds-autocomplete__message">
                {loadingMessage}
              </div>
            ) : filteredOptions.length === 0 ? (
              <div className="ds-autocomplete__message">
                {emptyMessage}
              </div>
            ) : (
              filteredOptions.map((option, index) => {
                const isSelected =
                  option.value === selectedValue;

                const isActive = index === activeIndex;

                return (
                  <button
                    key={option.value}
                    ref={(element) => {
                      optionRefs.current[index] = element;
                    }}
                    id={`${listboxId}-option-${index}`}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    disabled={option.disabled}
                    className={[
                      "ds-autocomplete__option",
                      isSelected &&
                        "ds-autocomplete__option--selected",
                      isActive &&
                        "ds-autocomplete__option--active",
                      option.disabled &&
                        "ds-autocomplete__option--disabled",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    onMouseDown={(event) =>
                      event.preventDefault()
                    }
                    onMouseEnter={() => {
                      if (!option.disabled) {
                        setActiveIndex(index);
                      }
                    }}
                    onClick={() => selectOption(option)}
                  >
                    <span className="ds-autocomplete__option-content">
                      <span className="ds-autocomplete__option-label">
                        {option.label}
                      </span>

                      {option.description && (
                        <span className="ds-autocomplete__option-description">
                          {option.description}
                        </span>
                      )}
                    </span>

                    {isSelected && (
                      <svg
                        className="ds-autocomplete__check"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 10.5L8 14.5L16 5.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
});

Autocomplete.displayName = "Autocomplete";

export default Autocomplete;
