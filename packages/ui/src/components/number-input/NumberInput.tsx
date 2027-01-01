
import {
  forwardRef,
  useState,
  type ChangeEvent,
} from "react";

import {
  Input,
  type InputProps,
} from "../input";

import "./NumberInput.css";

export interface NumberInputProps
  extends Omit<
    InputProps,
    | "type"
    | "value"
    | "defaultValue"
    | "onChange"
    | "leadingContent"
    | "trailingContent"
  > {
  value?: number | string;
  defaultValue?: number | string;
  step?: number;
  min?: number;
  max?: number;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onValueChange?: (value: number | null) => void;
}

function getValidNumber(
  value: number,
  min?: number,
  max?: number,
): number {
  let result = value;

  if (Number.isFinite(min)) {
    result = Math.max(result, min as number);
  }

  if (Number.isFinite(max)) {
    result = Math.min(result, max as number);
  }

  return result;
}

function getPrecision(value: number): number {
  const stringValue = String(value);

  if (stringValue.includes("e-")) {
    return Number(stringValue.split("e-")[1]) || 0;
  }

  return stringValue.split(".")[1]?.length ?? 0;
}

export const NumberInput = forwardRef<
  HTMLInputElement,
  NumberInputProps
>(function NumberInput(
  {
    value,
    defaultValue = "",
    step = 1,
    min,
    max,
    disabled = false,
    readOnly = false,
    onChange,
    onValueChange,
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

  const numericValue =
    currentValue.trim() === ""
      ? null
      : Number(currentValue);

  const validNumericValue =
    numericValue !== null &&
    Number.isFinite(numericValue);

  const canDecrease =
    !disabled &&
    !readOnly &&
    (min === undefined ||
      !validNumericValue ||
      numericValue! > min);

  const canIncrease =
    !disabled &&
    !readOnly &&
    (max === undefined ||
      !validNumericValue ||
      numericValue! < max);

  const updateValue = (nextValue: number) => {
    const safeStep =
      Number.isFinite(step) && step > 0 ? step : 1;

    const precision = Math.max(
      getPrecision(safeStep),
      getPrecision(nextValue),
    );

    const clampedValue = getValidNumber(
      Number(nextValue.toFixed(precision)),
      min,
      max,
    );

    const nextString = String(clampedValue);

    if (!isControlled) {
      setInternalValue(nextString);
    }

    onValueChange?.(clampedValue);
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const nextValue = event.target.value;

    if (!isControlled) {
      setInternalValue(nextValue);
    }

    onChange?.(event);

    if (nextValue.trim() === "") {
      onValueChange?.(null);
      return;
    }

    const parsed = Number(nextValue);

    if (Number.isFinite(parsed)) {
      onValueChange?.(parsed);
    }
  };

  const handleIncrease = () => {
    if (!canIncrease) return;

    const safeStep =
      Number.isFinite(step) && step > 0 ? step : 1;

    const baseValue = validNumericValue
      ? numericValue!
      : min !== undefined
        ? min
        : 0;

    updateValue(baseValue + safeStep);
  };

  const handleDecrease = () => {
    if (!canDecrease) return;

    const safeStep =
      Number.isFinite(step) && step > 0 ? step : 1;

    const baseValue = validNumericValue
      ? numericValue!
      : min !== undefined
        ? min
        : 0;

    updateValue(baseValue - safeStep);
  };

  const controls = (
    <div className="ds-number-input__controls">
      <button
        type="button"
        className="ds-number-input__button"
        onClick={handleDecrease}
        disabled={!canDecrease}
        aria-label="Decrease value"
        tabIndex={-1}
      >
        <svg
          viewBox="0 0 16 16"
          width="14"
          height="14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 8H13"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </button>

      <button
        type="button"
        className="ds-number-input__button"
        onClick={handleIncrease}
        disabled={!canIncrease}
        aria-label="Increase value"
        tabIndex={-1}
      >
        <svg
          viewBox="0 0 16 16"
          width="14"
          height="14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 3V13M3 8H13"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  );

  return (
    <div
      className={[
        "ds-number-input",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Input
        {...props}
        ref={ref}
        type="number"
        value={currentValue}
        onChange={handleChange}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        readOnly={readOnly}
        trailingContent={controls}
      />
    </div>
  );
});

NumberInput.displayName = "NumberInput";

export default NumberInput;
