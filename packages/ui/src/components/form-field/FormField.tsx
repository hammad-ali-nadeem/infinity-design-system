
import {
  cloneElement,
  isValidElement,
  useId,
  type ReactElement,
  type ReactNode,
} from "react";

import "./FormField.css";

export interface FormFieldProps {
  label?: ReactNode;
  children: ReactElement;
  helperText?: ReactNode;
  errorMessage?: ReactNode;
  required?: boolean;
  optional?: boolean;
  controlId?: string;
  className?: string;
}

export function FormField({
  label,
  children,
  helperText,
  errorMessage,
  required = false,
  optional = false,
  controlId,
  className,
}: FormFieldProps) {
  const generatedId = useId();

  const id = controlId ?? `ds-form-field-${generatedId}`;
  const helperId = `${id}-helper`;
  const errorId = `${id}-error`;

  const hasError = Boolean(errorMessage);

  const describedBy = [
    helperText ? helperId : null,
    hasError ? errorId : null,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  const control = isValidElement(children)
    ? cloneElement(children as ReactElement<Record<string, unknown>>, {
        id,
        required,
        "aria-describedby": describedBy,
        "aria-invalid": hasError ? true : undefined,
      })
    : children;

  const classes = [
    "ds-form-field",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      {label ? (
        <label
          className="ds-form-field__label"
          htmlFor={id}
        >
          <span>{label}</span>

          {required ? (
            <span
              className="ds-form-field__required"
              aria-hidden="true"
            >
              *
            </span>
          ) : null}

          {optional && !required ? (
            <span className="ds-form-field__optional">
              (Optional)
            </span>
          ) : null}
        </label>
      ) : null}

      <div className="ds-form-field__control">
        {control}
      </div>

      {helperText ? (
        <div
          id={helperId}
          className="ds-form-field__helper"
        >
          {helperText}
        </div>
      ) : null}

      {hasError ? (
        <div
          id={errorId}
          className="ds-form-field__error"
          role="alert"
        >
          {errorMessage}
        </div>
      ) : null}
    </div>
  );
}

export default FormField;
