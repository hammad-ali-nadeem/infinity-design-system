
import {
  forwardRef,
  useState,
} from "react";

import {
  DatePicker,
  type DatePickerProps,
} from "../date-picker";

import "./DateRangePicker.css";

export interface DateRangeValue {
  startDate: string;
  endDate: string;
}

export interface DateRangePickerProps
  extends Omit<
    DatePickerProps,
    | "value"
    | "defaultValue"
    | "onChange"
    | "onValueChange"
    | "label"
    | "min"
    | "max"
    | "className"
  > {
  value?: DateRangeValue;
  defaultValue?: DateRangeValue;
  onValueChange?: (value: DateRangeValue) => void;
  startLabel?: string;
  endLabel?: string;
  min?: string;
  max?: string;
}

export const DateRangePicker = forwardRef<
  HTMLDivElement,
  DateRangePickerProps
>(function DateRangePicker(
  {
    value,
    defaultValue = {
      startDate: "",
      endDate: "",
    },
    onValueChange,
    startLabel = "Start date",
    endLabel = "End date",
    min,
    max,
    disabled = false,
    ...props
  },
  ref,
) {
  const isControlled = value !== undefined;

  const [internalValue, setInternalValue] =
    useState<DateRangeValue>(defaultValue);

  const currentValue = isControlled
    ? value
    : internalValue;

  const updateValue = (nextValue: DateRangeValue) => {
    if (!isControlled) {
      setInternalValue(nextValue);
    }

    onValueChange?.(nextValue);
  };

  const handleStartDateChange = (nextStartDate: string) => {
    let nextEndDate = currentValue.endDate;

    // Clear the end date if it becomes earlier than the start date.
    if (
      nextStartDate &&
      nextEndDate &&
      nextEndDate < nextStartDate
    ) {
      nextEndDate = "";
    }

    updateValue({
      startDate: nextStartDate,
      endDate: nextEndDate,
    });
  };

  const handleEndDateChange = (nextEndDate: string) => {
    updateValue({
      ...currentValue,
      endDate: nextEndDate,
    });
  };

  return (
    <div
      ref={ref}
      className="ds-date-range-picker"
    >
      <div className="ds-date-range-picker__field">
        <DatePicker
          {...props}
          label={startLabel}
          value={currentValue.startDate}
          min={min}
          max={currentValue.endDate || max}
          disabled={disabled}
          onValueChange={handleStartDateChange}
        />
      </div>

      <div
        className="ds-date-range-picker__separator"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 20 20"
          width="18"
          height="18"
          fill="none"
        >
          <path
            d="M4 10H16M11 5L16 10L11 15"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="ds-date-range-picker__field">
        <DatePicker
          {...props}
          label={endLabel}
          value={currentValue.endDate}
          min={currentValue.startDate || min}
          max={max}
          disabled={disabled}
          onValueChange={handleEndDateChange}
        />
      </div>
    </div>
  );
});

DateRangePicker.displayName = "DateRangePicker";

export default DateRangePicker;
