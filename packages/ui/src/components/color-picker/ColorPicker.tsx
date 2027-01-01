
import {
  useEffect,
  useId,
  useState,
  type ChangeEvent,
  type HTMLAttributes,
} from "react";

import "./ColorPicker.css";

export type ColorPickerSize = "sm" | "md" | "lg";

export interface ColorPickerProps
  extends Omit<
    HTMLAttributes<HTMLDivElement>,
    "onChange" | "defaultValue" | "onError"
  > {
  value?: string;
  defaultValue?: string;
  onChange?: (color: string) => void;
  onError?: (message: string) => void;
  label?: string;
  description?: string;
  helperText?: string;
  error?: string;
  size?: ColorPickerSize;
  disabled?: boolean;
  required?: boolean;
  showHexInput?: boolean;
  showPresets?: boolean;
  presets?: string[];
  allowCustom?: boolean;
}

const DEFAULT_PRESETS = [
  "#2563EB",
  "#7C3AED",
  "#DB2777",
  "#DC2626",
  "#EA580C",
  "#D97706",
  "#16A34A",
  "#0D9488",
  "#0891B2",
  "#475569",
  "#111827",
  "#FFFFFF",
];

const DEFAULT_COLOR = "#2563EB";

const isValidHex = (color: string) =>
  /^#([0-9a-fA-F]{6})$/.test(color);

const normalizeColor = (color: string) => color.toUpperCase();

export function ColorPicker({
  value,
  defaultValue = DEFAULT_COLOR,
  onChange,
  onError,
  label,
  description,
  helperText,
  error,
  size = "md",
  disabled = false,
  required = false,
  showHexInput = true,
  showPresets = true,
  presets = DEFAULT_PRESETS,
  allowCustom = true,
  className,
  id,
  ...props
}: ColorPickerProps) {
  const generatedId = useId();
  const inputId = id ?? `infinity-color-picker-${generatedId}`;

  const [internalColor, setInternalColor] = useState(() => {
    const initial = normalizeColor(defaultValue);
    return isValidHex(initial) ? initial : DEFAULT_COLOR;
  });

  const color = value !== undefined ? value : internalColor;
  const normalizedColor = normalizeColor(color);

  const [hexInput, setHexInput] = useState(normalizedColor);
  const [validationError, setValidationError] = useState("");

  const currentError = error || validationError;

  useEffect(() => {
    setHexInput(normalizedColor);
  }, [normalizedColor]);

  const updateColor = (nextColor: string) => {
    const normalized = normalizeColor(nextColor);

    if (!isValidHex(normalized)) {
      return;
    }

    if (value === undefined) {
      setInternalColor(normalized);
    }

    setHexInput(normalized);
    setValidationError("");
    onChange?.(normalized);
  };

  const handleHexChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextValue = event.target.value.toUpperCase();

    setHexInput(nextValue);

    if (isValidHex(nextValue)) {
      updateColor(nextValue);
    } else {
      setValidationError("Enter a valid HEX color, for example #2563EB.");
      onError?.("Enter a valid HEX color, for example #2563EB.");
    }
  };

  const handleHexBlur = () => {
    if (isValidHex(hexInput)) {
      setHexInput(normalizeColor(hexInput));
      setValidationError("");
    } else {
      setHexInput(normalizedColor);
      setValidationError("");
    }
  };

  const handleNativeChange = (event: ChangeEvent<HTMLInputElement>) => {
    updateColor(event.target.value);
  };

  const rootClasses = [
    "infinity-color-picker",
    `infinity-color-picker--${size}`,
    disabled ? "infinity-color-picker--disabled" : "",
    currentError ? "infinity-color-picker--error" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={rootClasses} {...props}>
      {label && (
        <label
          className="infinity-color-picker__label"
          htmlFor={inputId}
        >
          {label}
          {required && (
            <span className="infinity-color-picker__required">*</span>
          )}
        </label>
      )}

      {description && (
        <p className="infinity-color-picker__description">
          {description}
        </p>
      )}

      <div className="infinity-color-picker__controls">
        <label
          className="infinity-color-picker__preview"
          htmlFor={inputId}
          style={{ backgroundColor: isValidHex(normalizedColor) ? normalizedColor : DEFAULT_COLOR }}
          aria-label={`Selected color ${normalizedColor}`}
        >
          <input
            id={inputId}
            className="infinity-color-picker__native"
            type="color"
            value={isValidHex(normalizedColor) ? normalizedColor : DEFAULT_COLOR}
            onChange={handleNativeChange}
            disabled={disabled}
            required={required}
            aria-invalid={Boolean(currentError)}
          />
        </label>

        {showHexInput && (
          <div className="infinity-color-picker__hex-wrapper">
            <span className="infinity-color-picker__hex-prefix">HEX</span>
            <input
              className="infinity-color-picker__hex-input"
              type="text"
              value={hexInput}
              onChange={handleHexChange}
              onBlur={handleHexBlur}
              disabled={disabled || !allowCustom}
              maxLength={7}
              placeholder="#2563EB"
              spellCheck={false}
              aria-label="HEX color value"
              aria-invalid={Boolean(currentError)}
            />
          </div>
        )}
      </div>

      {showPresets && presets.length > 0 && (
        <div className="infinity-color-picker__presets">
          <span className="infinity-color-picker__presets-label">
            Preset colors
          </span>

          <div className="infinity-color-picker__swatches">
            {presets.map((preset) => {
              const normalizedPreset = normalizeColor(preset);
              const validPreset = isValidHex(normalizedPreset);
              const selected =
                validPreset &&
                normalizedPreset === normalizedColor;

              if (!validPreset) return null;

              return (
                <button
                  key={normalizedPreset}
                  type="button"
                  className={[
                    "infinity-color-picker__swatch",
                    selected
                      ? "infinity-color-picker__swatch--selected"
                      : "",
                    normalizedPreset === "#FFFFFF"
                      ? "infinity-color-picker__swatch--light"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  style={{ backgroundColor: normalizedPreset }}
                  onClick={() => updateColor(normalizedPreset)}
                  disabled={disabled}
                  aria-label={`Select color ${normalizedPreset}`}
                  aria-pressed={selected}
                  title={normalizedPreset}
                />
              );
            })}
          </div>
        </div>
      )}

      {helperText && !currentError && (
        <p className="infinity-color-picker__helper">
          {helperText}
        </p>
      )}

      {currentError && (
        <p className="infinity-color-picker__error" role="alert">
          {currentError}
        </p>
      )}
    </div>
  );
}

export default ColorPicker;
