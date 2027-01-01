
import {
  forwardRef,
  useId,
  useState,
  type TextareaHTMLAttributes,
} from "react";

import "./Textarea.css";

export type TextareaSize = "sm" | "md" | "lg";

export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  label?: string;
  helperText?: string;
  errorMessage?: string;
  status?: "default" | "error" | "success";
  size?: TextareaSize;
  fullWidth?: boolean;
  showCharacterCount?: boolean;
  resize?: "none" | "vertical" | "horizontal" | "both";
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      id,
      label,
      helperText,
      errorMessage,
      status = "default",
      size = "md",
      fullWidth = false,
      showCharacterCount = false,
      resize = "vertical",
      maxLength,
      value,
      defaultValue,
      onChange,
      disabled = false,
      readOnly = false,
      required = false,
      className = "",
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;

    const messageId = `${textareaId}-message`;
    const countId = `${textareaId}-count`;

    const [internalValue, setInternalValue] = useState(
      String(defaultValue ?? "")
    );

    const isControlled = value !== undefined;
    const currentValue = isControlled
      ? String(value ?? "")
      : internalValue;

    const currentStatus = errorMessage ? "error" : status;

    const describedBy = [
      helperText || errorMessage ? messageId : null,
      showCharacterCount ? countId : null,
      rest["aria-describedby"],
    ]
      .filter(Boolean)
      .join(" ") || undefined;

    const wrapperClasses = [
      "infinity-textarea",
      `infinity-textarea--${size}`,
      `infinity-textarea--${currentStatus}`,
      `infinity-textarea--resize-${resize}`,
      fullWidth ? "infinity-textarea--full-width" : "",
      disabled ? "infinity-textarea--disabled" : "",
      readOnly ? "infinity-textarea--readonly" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const hasMessage = Boolean(helperText || errorMessage);

    return (
      <div className={wrapperClasses}>
        {label && (
          <label
            className="infinity-textarea__label"
            htmlFor={textareaId}
          >
            {label}
            {required && (
              <span className="infinity-textarea__required">
                {" "}*
              </span>
            )}
          </label>
        )}

        <textarea
          {...rest}
          ref={ref}
          id={textareaId}
          className="infinity-textarea__field"
          value={isControlled ? value : internalValue}
          defaultValue={undefined}
          maxLength={maxLength}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-invalid={
            currentStatus === "error" ? true : undefined
          }
          aria-describedby={describedBy}
          onChange={(event) => {
            if (!isControlled) {
              setInternalValue(event.target.value);
            }

            onChange?.(event);
          }}
        />

        {(hasMessage || showCharacterCount) && (
          <div className="infinity-textarea__footer">
            {hasMessage && (
              <span
                id={messageId}
                className={
                  errorMessage
                    ? "infinity-textarea__message infinity-textarea__message--error"
                    : "infinity-textarea__message"
                }
                role={errorMessage ? "alert" : undefined}
              >
                {errorMessage || helperText}
              </span>
            )}

            {showCharacterCount && (
              <span
                id={countId}
                className="infinity-textarea__count"
                aria-live="polite"
              >
                {currentValue.length}
                {maxLength !== undefined ? ` / ${maxLength}` : ""}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
