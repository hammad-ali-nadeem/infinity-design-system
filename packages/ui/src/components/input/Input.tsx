
import {
  forwardRef,
  useId,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
} from "react";

import "./Input.css";

export type InputSize = "sm" | "md" | "lg";

export type InputStatus = "default" | "error" | "success";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  status?: InputStatus;
  size?: InputSize;
  leadingContent?: ReactNode;
  trailingContent?: ReactNode;
  fullWidth?: boolean;

  /** Displays an accessible show/hide button for password inputs. */
  passwordToggle?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      id,
      label,
      helperText,
      errorMessage,
      status = "default",
      size = "md",
      leadingContent,
      trailingContent,
      fullWidth = true,
      passwordToggle = false,
      type = "text",
      required,
      disabled,
      readOnly,
      className,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref
  ) {
    const generatedId = useId();
    const inputId = id ?? `infinity-input-${generatedId}`;
    const helperId = `${inputId}-helper`;
    const errorId = `${inputId}-error`;

    const [passwordVisible, setPasswordVisible] = useState(false);

    const isPassword = type === "password";
    const showPasswordToggle = isPassword && passwordToggle;

    const inputType =
      showPasswordToggle && passwordVisible ? "text" : type;

    const hasError = status === "error" || Boolean(errorMessage);

    const describedBy = [
      ariaDescribedBy,
      helperText && !hasError ? helperId : undefined,
      hasError && errorMessage ? errorId : undefined,
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    const classes = [
      "infinity-input",
      `infinity-input--${size}`,
      `infinity-input--${hasError ? "error" : status}`,
      fullWidth ? "infinity-input--full-width" : "",
      disabled ? "infinity-input--disabled" : "",
      readOnly ? "infinity-input--readonly" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className="infinity-input-field">
        {label && (
          <label
            className="infinity-input-label"
            htmlFor={inputId}
          >
            {label}
            {required && (
              <span
                className="infinity-input-required"
                aria-hidden="true"
              >
                {" "}*
              </span>
            )}
          </label>
        )}

        <div className={classes}>
          {leadingContent && (
            <span className="infinity-input-content infinity-input-content--leading">
              {leadingContent}
            </span>
          )}

          <input
            {...props}
            ref={ref}
            id={inputId}
            type={inputType}
            className="infinity-input-control"
            required={required}
            disabled={disabled}
            readOnly={readOnly}
            aria-invalid={hasError || undefined}
            aria-describedby={describedBy}
          />

          {trailingContent && (
            <span className="infinity-input-content infinity-input-content--trailing">
              {trailingContent}
            </span>
          )}

          {showPasswordToggle && (
            <button
              type="button"
              className="infinity-input-password-toggle"
              onClick={() =>
                setPasswordVisible((visible) => !visible)
              }
              disabled={disabled}
              aria-label={
                passwordVisible ? "Hide password" : "Show password"
              }
              aria-pressed={passwordVisible}
              aria-controls={inputId}
            >
              {passwordVisible ? "Hide" : "Show"}
            </button>
          )}
        </div>

        {hasError && errorMessage ? (
          <p
            className="infinity-input-message infinity-input-message--error"
            id={errorId}
            role="alert"
          >
            {errorMessage}
          </p>
        ) : helperText ? (
          <p
            className="infinity-input-message"
            id={helperId}
          >
            {helperText}
          </p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = "Input";
