
import {
  forwardRef,
  useState,
  type KeyboardEvent,
} from "react";

import {
  Input,
  type InputProps,
} from "../input";

import "./SearchInput.css";

export interface SearchInputProps
  extends Omit<
    InputProps,
    "type" | "leadingContent" | "trailingContent"
  > {
  loading?: boolean;
  clearable?: boolean;
  onSearch?: (value: string) => void;
  onClear?: () => void;
}

export const SearchInput = forwardRef<
  HTMLInputElement,
  SearchInputProps
>(function SearchInput(
  {
    value,
    defaultValue = "",
    onChange,
    onKeyDown,
    onSearch,
    onClear,
    loading = false,
    clearable = true,
    disabled = false,
    className,
    ...props
  },
  ref,
) {
  const isControlled = value !== undefined;

  const [internalValue, setInternalValue] = useState(
    String(defaultValue),
  );

  const currentValue = isControlled
    ? String(value)
    : internalValue;

  const handleChange: InputProps["onChange"] = (event) => {
    if (!isControlled) {
      setInternalValue(event.target.value);
    }

    onChange?.(event);
  };

  const handleClear = () => {
    if (disabled || loading) return;

    if (!isControlled) {
      setInternalValue("");
    }

    if (onChange) {
      const event = {
        target: { value: "" },
        currentTarget: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>;

      onChange(event);
    }

    onClear?.();
  };

  const handleKeyDown = (
    event: KeyboardEvent<HTMLInputElement>,
  ) => {
    onKeyDown?.(event);

    if (
      event.key === "Enter" &&
      !event.defaultPrevented &&
      !disabled &&
      !loading
    ) {
      onSearch?.(currentValue);
    }
  };

  const trailingContent = loading ? (
    <span
      className="ds-search-input__spinner"
      role="status"
      aria-label="Searching"
    />
  ) : clearable && currentValue.length > 0 ? (
    <button
      type="button"
      className="ds-search-input__clear"
      onClick={handleClear}
      disabled={disabled}
      aria-label="Clear search"
      tabIndex={-1}
    >
      <svg
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M4 4L12 12M12 4L4 12"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </button>
  ) : undefined;

  return (
    <div className={["ds-search-input", className].filter(Boolean).join(" ")}>
      <Input
        {...props}
        ref={ref}
        type="search"
        value={value}
        defaultValue={isControlled ? undefined : defaultValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        leadingContent={
          <svg
            viewBox="0 0 20 20"
            width="18"
            height="18"
            fill="none"
            aria-hidden="true"
          >
            <circle
              cx="8.8"
              cy="8.8"
              r="5.8"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M13.2 13.2L17 17"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        }
        trailingContent={trailingContent}
      />
    </div>
  );
});

SearchInput.displayName = "SearchInput";

export default SearchInput;
