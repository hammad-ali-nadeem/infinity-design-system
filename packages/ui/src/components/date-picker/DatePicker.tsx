
import {
  forwardRef,
  useState,
  type ChangeEvent,
} from "react";

import {
  Input,
  type InputProps,
} from "../input";

import "./DatePicker.css";

export interface DatePickerProps
  extends Omit<
    InputProps,
    "type" | "value" | "defaultValue" | "onChange"
  > {
  value?: string;
  defaultValue?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onValueChange?: (value: string) => void;
}

export const DatePicker = forwardRef<
  HTMLInputElement,
  DatePickerProps
>(function DatePicker(
  {
    value,
    defaultValue = "",
    onChange,
    onValueChange,
    className,
    ...props
  },
  ref,
) {
  const isControlled = value !== undefined;

  const [internalValue, setInternalValue] = useState(
    defaultValue,
  );

  const currentValue = isControlled
    ? value
    : internalValue;

  const handleChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => {
    const nextValue = event.target.value;

    if (!isControlled) {
      setInternalValue(nextValue);
    }

    onChange?.(event);
    onValueChange?.(nextValue);
  };

  return (
    <div
      className={[
        "ds-date-picker",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Input
        {...props}
        ref={ref}
        type="date"
        value={currentValue}
        onChange={handleChange}
      />
    </div>
  );
});

DatePicker.displayName = "DatePicker";

export default DatePicker;
