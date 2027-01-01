
import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type InputHTMLAttributes,
} from "react";

import "./Checkbox.css";

export type CheckboxSize = "sm" | "md" | "lg";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  description?: string;
  errorMessage?: string;
  size?: CheckboxSize;
  indeterminate?: boolean;
  fullWidth?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
      errorMessage,
      size = "md",
      indeterminate = false,
      fullWidth = false,
      disabled = false,
      className = "",
      id,
      ...inputProps
    },
    forwardedRef
  ) => {
    const generatedId = useId();
    const checkboxId = id ?? `infinity-checkbox-${generatedId}`;
    const descriptionId = `${checkboxId}-description`;
    const errorId = `${checkboxId}-error`;

    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(forwardedRef, () => inputRef.current!, []);

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const hasError = Boolean(errorMessage);

    const describedBy = [
      description ? descriptionId : null,
      hasError ? errorId : null,
      inputProps["aria-describedby"],
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    const wrapperClassName = [
      "infinity-checkbox",
      `infinity-checkbox--${size}`,
      fullWidth ? "infinity-checkbox--full-width" : "",
      disabled ? "infinity-checkbox--disabled" : "",
      hasError ? "infinity-checkbox--error" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={wrapperClassName}>
        <label className="infinity-checkbox__label" htmlFor={checkboxId}>
          <input
            {...inputProps}
            ref={inputRef}
            id={checkboxId}
            type="checkbox"
            className="infinity-checkbox__input"
            disabled={disabled}
            aria-invalid={hasError || inputProps["aria-invalid"] || undefined}
            aria-describedby={describedBy}
          />

          <span className="infinity-checkbox__control" aria-hidden="true">
            <svg
            className="infinity-checkbox__check-icon"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            >
            <path
                d="M4 10L8 14L16 6"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            </svg>

            <svg
            className="infinity-checkbox__indeterminate-icon"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            >
            <path
                d="M3 8H13"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
            />
            </svg>
          </span>

          {(label || description) && (
            <span className="infinity-checkbox__content">
              {label && (
                <span className="infinity-checkbox__text">{label}</span>
              )}

              {description && (
                <span
                  id={descriptionId}
                  className="infinity-checkbox__description"
                >
                  {description}
                </span>
              )}
            </span>
          )}
        </label>

        {hasError && (
          <span
            id={errorId}
            className="infinity-checkbox__error-message"
            role="alert"
          >
            {errorMessage}
          </span>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";
