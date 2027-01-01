
import {
  forwardRef,
  useId,
  useState,
  type FieldsetHTMLAttributes,
} from "react";

import "./RadioGroup.css";

export type RadioGroupSize = "sm" | "md" | "lg";
export type RadioGroupOrientation = "vertical" | "horizontal";

export interface RadioOption {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps
  extends Omit<
    FieldsetHTMLAttributes<HTMLFieldSetElement>,
    "onChange" | "value" | "defaultValue" | "size"
  > {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  label?: string;
  description?: string;
  helperText?: string;
  required?: boolean;
  errorMessage?: string;
  size?: RadioGroupSize;
  orientation?: RadioGroupOrientation;
  fullWidth?: boolean;
}

export const RadioGroup = forwardRef<HTMLFieldSetElement, RadioGroupProps>(
  (
    {
      options,
      value,
      defaultValue = "",
      onValueChange,
      label,
      description,
      helperText,
      errorMessage,
      size = "md",
      orientation = "vertical",
      fullWidth = false,
      disabled = false,
      required = false,
      id,
      name,
      className = "",
      ...fieldsetProps
    },
    forwardedRef
  ) => {
    const generatedId = useId();
    const groupId = id ?? `infinity-radio-group-${generatedId}`;
    const groupName = name ?? groupId;
    const descriptionId = `${groupId}-description`;
    const helperId = `${groupId}-helper`;
    const errorId = `${groupId}-error`;

    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState(defaultValue);

    const selectedValue = isControlled ? value : internalValue;
    const hasError = Boolean(errorMessage);

    const describedBy = [
      description ? descriptionId : null,
      helperText ? helperId : null,
      hasError ? errorId : null,
      fieldsetProps["aria-describedby"],
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    const handleChange = (nextValue: string) => {
      if (!isControlled) {
        setInternalValue(nextValue);
      }

      onValueChange?.(nextValue);
    };

    const wrapperClassName = [
      "infinity-radio-group",
      `infinity-radio-group--${size}`,
      `infinity-radio-group--${orientation}`,
      fullWidth ? "infinity-radio-group--full-width" : "",
      disabled ? "infinity-radio-group--disabled" : "",
      hasError ? "infinity-radio-group--error" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <fieldset
        {...fieldsetProps}
        ref={forwardedRef}
        id={groupId}
        className={wrapperClassName}
        disabled={disabled}
        aria-describedby={describedBy}
        aria-invalid={hasError || undefined}
      >
        {label && (
          <legend className="infinity-radio-group__legend">
            {label}
            {required && (
              <span className="infinity-radio-group__required" aria-hidden="true">
                {" "}*
              </span>
            )}
          </legend>
        )}

        {description && (
          <p
            id={descriptionId}
            className="infinity-radio-group__description"
          >
            {description}
          </p>
        )}

        <div className="infinity-radio-group__options">
          {options.map((option, index) => {
            const optionId = `${groupId}-option-${index}`;
            const optionDisabled = disabled || Boolean(option.disabled);

            return (
              <label
                key={option.value}
                className={[
                  "infinity-radio-group__option",
                  optionDisabled
                    ? "infinity-radio-group__option--disabled"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                htmlFor={optionId}
              >
                <input
                  id={optionId}
                  className="infinity-radio-group__input"
                  type="radio"
                  name={groupName}
                  value={option.value}
                  checked={selectedValue === option.value}
                  disabled={optionDisabled}
                  required={required}
                  aria-describedby={describedBy}
                  aria-invalid={hasError || undefined}
                  onChange={() => handleChange(option.value)}
                />

                <span
                  className="infinity-radio-group__control"
                  aria-hidden="true"
                >
                  <span className="infinity-radio-group__indicator" />
                </span>

                <span className="infinity-radio-group__content">
                  <span className="infinity-radio-group__text">
                    {option.label}
                  </span>

                  {option.description && (
                    <span className="infinity-radio-group__option-description">
                      {option.description}
                    </span>
                  )}
                </span>
              </label>
            );
          })}
        </div>

        {helperText && (
          <p
            id={helperId}
            className="infinity-radio-group__helper"
          >
            {helperText}
          </p>
        )}

        {errorMessage && (
          <p
            id={errorId}
            className="infinity-radio-group__error-message"
            role="alert"
          >
            {errorMessage}
          </p>
        )}
      </fieldset>
    );
  }
);

RadioGroup.displayName = "RadioGroup";
