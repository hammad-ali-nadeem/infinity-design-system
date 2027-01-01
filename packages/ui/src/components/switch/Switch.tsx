
import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
} from "react";

import "./Switch.css";

export type SwitchSize = "sm" | "md" | "lg";

export interface SwitchProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "type" | "size" | "checked" | "defaultChecked"
  > {
  label?: string;
  description?: string;
  helperText?: string;
  errorMessage?: string;
  size?: SwitchSize;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  fullWidth?: boolean;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  (
    {
      id,
      label,
      description,
      helperText,
      errorMessage,
      size = "md",
      checked,
      defaultChecked,
      onCheckedChange,
      onChange,
      disabled = false,
      required = false,
      fullWidth = false,
      className = "",
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const switchId = id ?? generatedId;

    const descriptionId = `${switchId}-description`;
    const messageId = `${switchId}-message`;

    const describedBy = [
      description ? descriptionId : null,
      errorMessage || helperText ? messageId : null,
      rest["aria-describedby"],
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    const wrapperClasses = [
      "infinity-switch",
      `infinity-switch--${size}`,
      fullWidth ? "infinity-switch--full-width" : "",
      disabled ? "infinity-switch--disabled" : "",
      errorMessage ? "infinity-switch--error" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={wrapperClasses}>
        <label
          className="infinity-switch__label"
          htmlFor={switchId}
        >
          <span className="infinity-switch__control">
            <input
              {...rest}
              ref={ref}
              id={switchId}
              type="checkbox"
              role="switch"
              className="infinity-switch__input"
              checked={checked}
              defaultChecked={defaultChecked}
              disabled={disabled}
              required={required}
              aria-invalid={errorMessage ? true : undefined}
              aria-describedby={describedBy}
              onChange={(event) => {
                onChange?.(event);
                onCheckedChange?.(event.target.checked);
              }}
            />

            <span
              className="infinity-switch__track"
              aria-hidden="true"
            >
              <span className="infinity-switch__thumb" />
            </span>
          </span>

          {(label || description) && (
            <span className="infinity-switch__content">
              {label && (
                <span className="infinity-switch__title">
                  {label}
                  {required && (
                    <span className="infinity-switch__required">
                      {" "}*
                    </span>
                  )}
                </span>
              )}

              {description && (
                <span
                  id={descriptionId}
                  className="infinity-switch__description"
                >
                  {description}
                </span>
              )}
            </span>
          )}
        </label>

        {(errorMessage || helperText) && (
          <span
            id={messageId}
            className={
              errorMessage
                ? "infinity-switch__message infinity-switch__message--error"
                : "infinity-switch__message"
            }
            role={errorMessage ? "alert" : undefined}
          >
            {errorMessage || helperText}
          </span>
        )}
      </div>
    );
  }
);

Switch.displayName = "Switch";
