
import { useState, type FormEvent, type ReactNode } from "react";
import "./FormBuilder.css";

export type FormBuilderValue = string | number | boolean;
export type FormBuilderValues = Record<string, FormBuilderValue>;

export interface FormBuilderOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface BaseFormField {
  name: string;
  label: string;
  description?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  defaultValue?: FormBuilderValue;
  requiredMessage?: string;
}

export interface FormBuilderTextField extends BaseFormField {
  type: "text" | "email" | "password" | "number" | "tel" | "url";
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: string;
  patternMessage?: string;
}

export interface FormBuilderTextareaField extends BaseFormField {
  type: "textarea";
  rows?: number;
  minLength?: number;
  maxLength?: number;
}

export interface FormBuilderSelectField extends BaseFormField {
  type: "select";
  options: FormBuilderOption[];
}

export interface FormBuilderRadioField extends BaseFormField {
  type: "radio";
  options: FormBuilderOption[];
}

export interface FormBuilderCheckboxField extends BaseFormField {
  type: "checkbox" | "switch";
  defaultValue?: boolean;
}

export type FormBuilderField =
  | FormBuilderTextField
  | FormBuilderTextareaField
  | FormBuilderSelectField
  | FormBuilderRadioField
  | FormBuilderCheckboxField;

export interface FormBuilderProps {
  fields: FormBuilderField[];
  initialValues?: Partial<FormBuilderValues>;
  onSubmit: (values: FormBuilderValues) => void | Promise<void>;
  onChange?: (values: FormBuilderValues) => void;
  submitLabel?: string;
  submittingLabel?: string;
  columns?: 1 | 2 | 3;
  disabled?: boolean;
  className?: string;
  footer?: ReactNode;
}

function getInitialValues(
  fields: FormBuilderField[],
  initialValues?: Partial<FormBuilderValues>
): FormBuilderValues {
  const values: FormBuilderValues = {};

  fields.forEach((field) => {
    const suppliedValue = initialValues?.[field.name];

    if (suppliedValue !== undefined) {
      values[field.name] = suppliedValue;
    } else if (field.defaultValue !== undefined) {
      values[field.name] = field.defaultValue;
    } else if (field.type === "checkbox" || field.type === "switch") {
      values[field.name] = false;
    } else {
      values[field.name] = "";
    }
  });

  return values;
}

function validateField(
  field: FormBuilderField,
  value: FormBuilderValue
): string | undefined {
  if (field.required) {
    const isEmpty =
      value === "" ||
      value === undefined ||
      value === null ||
      (typeof value === "boolean" && !value);

    if (isEmpty) {
      return field.requiredMessage || `${field.label} is required.`;
    }
  }

  if (
    typeof value === "string" &&
    field.type !== "checkbox" &&
    field.type !== "switch"
  ) {
    if (
      "minLength" in field &&
      field.minLength !== undefined &&
      value.length > 0 &&
      value.length < field.minLength
    ) {
      return `${field.label} must contain at least ${field.minLength} characters.`;
    }

    if (
      "maxLength" in field &&
      field.maxLength !== undefined &&
      value.length > field.maxLength
    ) {
      return `${field.label} must contain no more than ${field.maxLength} characters.`;
    }

    if (
      field.type === "email" &&
      value &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      return "Please enter a valid email address.";
    }

    if (
      field.type === "url" &&
      value &&
      !/^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/.*)?$/i.test(value)
    ) {
      return "Please enter a valid URL.";
    }

    if ("pattern" in field && field.pattern && value) {
      try {
        if (!new RegExp(field.pattern).test(value)) {
          return field.patternMessage || `${field.label} has an invalid format.`;
        }
      } catch {
        return "This field has an invalid validation pattern.";
      }
    }
  }

  if (field.type === "number" && value !== "") {
    const numericValue = Number(value);

    if (!Number.isFinite(numericValue)) {
      return `${field.label} must be a valid number.`;
    }

    if (field.min !== undefined && numericValue < field.min) {
      return `${field.label} must be at least ${field.min}.`;
    }

    if (field.max !== undefined && numericValue > field.max) {
      return `${field.label} must be no more than ${field.max}.`;
    }
  }

  return undefined;
}

export function FormBuilder({
  fields,
  initialValues,
  onSubmit,
  onChange,
  submitLabel = "Submit",
  submittingLabel = "Submitting...",
  columns = 1,
  disabled = false,
  className = "",
  footer,
}: FormBuilderProps) {
  const [values, setValues] = useState<FormBuilderValues>(() =>
    getInitialValues(fields, initialValues)
  );
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateValue = (name: string, value: FormBuilderValue) => {
    const nextValues = { ...values, [name]: value };

    setValues(nextValues);

    if (errors[name]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[name];
        return next;
      });
    }

    onChange?.(nextValues);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (disabled || isSubmitting) return;

    const nextErrors: Record<string, string> = {};

    fields.forEach((field) => {
      const error = validateField(field, values[field.name] ?? "");
      if (error) nextErrors[field.name] = error;
    });

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    try {
      setIsSubmitting(true);
      await onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (field: FormBuilderField) => {
    const value = values[field.name] ?? "";
    const error = errors[field.name];
    const fieldDisabled = disabled || isSubmitting || field.disabled;
    const fieldId = `infinity-form-builder-${field.name}`;
    const errorId = `${fieldId}-error`;
    const descriptionId = `${fieldId}-description`;

    const commonProps = {
      id: fieldId,
      name: field.name,
      disabled: fieldDisabled,
      "aria-invalid": Boolean(error),
      "aria-describedby": [
        field.description ? descriptionId : undefined,
        error ? errorId : undefined,
      ]
        .filter(Boolean)
        .join(" ") || undefined,
    };

    return (
      <div
        className={`infinity-form-builder__field infinity-form-builder__field--${field.type}`}
        key={field.name}
      >
        {field.type !== "checkbox" && field.type !== "switch" && (
          <label
            className="infinity-form-builder__label"
            htmlFor={fieldId}
          >
            {field.label}
            {field.required && (
              <span className="infinity-form-builder__required"> *</span>
            )}
          </label>
        )}

        {field.type === "textarea" && (
          <textarea
            {...commonProps}
            className="infinity-form-builder__control"
            value={String(value)}
            placeholder={field.placeholder}
            rows={field.rows ?? 4}
            minLength={field.minLength}
            maxLength={field.maxLength}
            onChange={(event) =>
              updateValue(field.name, event.target.value)
            }
          />
        )}

        {[
          "text",
          "email",
          "password",
          "number",
          "tel",
          "url",
        ].includes(field.type) && (
          <input
            {...commonProps}
            className="infinity-form-builder__control"
            type={field.type}
            value={String(value)}
            placeholder={field.placeholder}
            min={
              field.type === "number"
                ? (field as FormBuilderTextField).min
                : undefined
            }
            max={
              field.type === "number"
                ? (field as FormBuilderTextField).max
                : undefined
            }
            minLength={
              "minLength" in field ? field.minLength : undefined
            }
            maxLength={
              "maxLength" in field ? field.maxLength : undefined
            }
            onChange={(event) =>
              updateValue(
                field.name,
                field.type === "number" && event.target.value !== ""
                  ? Number(event.target.value)
                  : event.target.value
              )
            }
          />
        )}

        {field.type === "select" && (
          <select
            {...commonProps}
            className="infinity-form-builder__control"
            value={String(value)}
            onChange={(event) =>
              updateValue(field.name, event.target.value)
            }
          >
            <option value="">
              {field.placeholder || "Select an option"}
            </option>

            {field.options.map((option) => (
              <option
                key={option.value}
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
        )}

        {field.type === "radio" && (
          <div
            className="infinity-form-builder__radio-group"
            role="radiogroup"
            aria-label={field.label}
          >
            {field.options.map((option) => (
              <label
                className="infinity-form-builder__radio-option"
                key={option.value}
              >
                <input
                  type="radio"
                  name={field.name}
                  value={option.value}
                  checked={value === option.value}
                  disabled={fieldDisabled || option.disabled}
                  onChange={() =>
                    updateValue(field.name, option.value)
                  }
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        )}

        {(field.type === "checkbox" || field.type === "switch") && (
          <label
            className={`infinity-form-builder__choice infinity-form-builder__choice--${field.type}`}
            htmlFor={fieldId}
          >
            <input
              {...commonProps}
              type="checkbox"
              checked={Boolean(value)}
              onChange={(event) =>
                updateValue(field.name, event.target.checked)
              }
            />

            {field.type === "switch" && (
              <span className="infinity-form-builder__switch-track">
                <span className="infinity-form-builder__switch-thumb" />
              </span>
            )}

            <span className="infinity-form-builder__choice-label">
              {field.label}
              {field.required && (
                <span className="infinity-form-builder__required"> *</span>
              )}
            </span>
          </label>
        )}

        {field.description && (
          <div
            className="infinity-form-builder__description"
            id={descriptionId}
          >
            {field.description}
          </div>
        )}

        {error && (
          <div
            className="infinity-form-builder__error"
            id={errorId}
            role="alert"
          >
            {error}
          </div>
        )}
      </div>
    );
  };

  return (
    <form
      className={[
        "infinity-form-builder",
        `infinity-form-builder--columns-${columns}`,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="infinity-form-builder__fields">
        {fields.map(renderField)}
      </div>

      <div className="infinity-form-builder__footer">
        {footer}

        <button
          type="submit"
          className="infinity-form-builder__submit infinity-button"
          disabled={disabled || isSubmitting}
        >
          {isSubmitting ? submittingLabel : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default FormBuilder;
