
import {
  forwardRef,
  useId,
  useState,
  type HTMLAttributes,
} from "react";

import "./CheckboxGroup.css";

export type CheckboxGroupSize = "sm" | "md" | "lg";

export type CheckboxGroupOption = {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
};

export type CheckboxGroupProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  "onChange"
> & {
  options: CheckboxGroupOption[];
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;

  label?: string;
  description?: string;
  error?: string;
  required?: boolean;

  orientation?: "horizontal" | "vertical";
  size?: CheckboxGroupSize;

  disabled?: boolean;
  readOnly?: boolean;

  minSelected?: number;
  maxSelected?: number;
};

export const CheckboxGroup = forwardRef<
  HTMLDivElement,
  CheckboxGroupProps
>(
  (
    {
      options,
      value,
      defaultValue = [],
      onValueChange,
      label,
      description,
      error,
      required = false,
      orientation = "vertical",
      size = "md",
      disabled = false,
      readOnly = false,
      minSelected,
      maxSelected,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const groupId = id ?? generatedId;

    const [internalValue, setInternalValue] =
      useState<string[]>(defaultValue);

    const isControlled = value !== undefined;
    const selectedValues = isControlled ? value : internalValue;

    const descriptionId = `${groupId}-description`;
    const errorId = `${groupId}-error`;

    const updateValue = (nextValue: string[]) => {
      if (!isControlled) {
        setInternalValue(nextValue);
      }

      onValueChange?.(nextValue);
    };

    const handleToggle = (option: CheckboxGroupOption) => {
      if (disabled || readOnly || option.disabled) {
        return;
      }

      const isSelected = selectedValues.includes(option.value);

      if (isSelected) {
        if (
          minSelected !== undefined &&
          selectedValues.length <= minSelected
        ) {
          return;
        }

        updateValue(
          selectedValues.filter(
            (item) => item !== option.value
          )
        );

        return;
      }

      if (
        maxSelected !== undefined &&
        selectedValues.length >= maxSelected
      ) {
        return;
      }

      updateValue([...selectedValues, option.value]);
    };

    const describedBy = [
      description ? descriptionId : undefined,
      error ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    const rootClassName = [
      "infinity-checkbox-group",
      `infinity-checkbox-group--${orientation}`,
      `infinity-checkbox-group--${size}`,
      disabled ? "infinity-checkbox-group--disabled" : "",
      readOnly ? "infinity-checkbox-group--readonly" : "",
      error ? "infinity-checkbox-group--error" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        ref={ref}
        id={groupId}
        className={rootClassName}
        role="group"
        aria-disabled={disabled || undefined}
        aria-required={required || undefined}
        aria-invalid={!!error || undefined}
        aria-describedby={describedBy}
        {...props}
      >
        {label && (
          <div className="infinity-checkbox-group__header">
            <span className="infinity-checkbox-group__label">
              {label}
              {required && (
                <span
                  className="infinity-checkbox-group__required"
                  aria-hidden="true"
                >
                  {" "}*
                </span>
              )}
            </span>
          </div>
        )}

        {description && (
          <div
            id={descriptionId}
            className="infinity-checkbox-group__description"
          >
            {description}
          </div>
        )}

        <div className="infinity-checkbox-group__options">
          {options.map((option, index) => {
            const checked = selectedValues.includes(option.value);
            const optionDisabled = disabled || option.disabled;

            const optionId = `${groupId}-option-${index}`;
            const optionDescriptionId = `${optionId}-description`;

            return (
              <label
                key={option.value}
                htmlFor={optionId}
                className={[
                  "infinity-checkbox-group__option",
                  optionDisabled
                    ? "infinity-checkbox-group__option--disabled"
                    : "",
                  checked
                    ? "infinity-checkbox-group__option--checked"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <input
                  id={optionId}
                  type="checkbox"
                  className="infinity-checkbox-group__input"
                  checked={checked}
                  disabled={optionDisabled || readOnly}
                  readOnly={readOnly}
                  onChange={() => handleToggle(option)}
                  aria-describedby={
                    option.description
                      ? optionDescriptionId
                      : undefined
                  }
                />

                <span className="infinity-checkbox-group__control">
                  {checked && (
                    <svg
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      className="infinity-checkbox-group__check"
                    >
                      <path
                        d="M3.5 8.2 6.5 11.1 12.5 4.9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>

                <span className="infinity-checkbox-group__content">
                  <span className="infinity-checkbox-group__option-label">
                    {option.label}
                  </span>

                  {option.description && (
                    <span
                      id={optionDescriptionId}
                      className="infinity-checkbox-group__option-description"
                    >
                      {option.description}
                    </span>
                  )}
                </span>
              </label>
            );
          })}
        </div>

        {error && (
          <div
            id={errorId}
            className="infinity-checkbox-group__error"
            role="alert"
          >
            {error}
          </div>
        )}
      </div>
    );
  }
);

CheckboxGroup.displayName = "CheckboxGroup";
