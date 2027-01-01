
import {
  forwardRef,
  useState,
  type ChangeEvent,
} from "react";

import {
  Input,
  type InputProps,
} from "../input";

import "./DateTimePicker.css";

export interface DateTimePickerProps
  extends Omit<
    InputProps,
    "type" | "value" | "defaultValue" | "onChange"
  > {
  value?: string;
  defaultValue?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onValueChange?: (value: string) => void;
}

export const DateTimePicker = forwardRef<
  HTMLInputElement,
  DateTimePickerProps
>(function DateTimePicker(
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
        "ds-date-time-picker",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Input
        {...props}
        ref={ref}
        type="datetime-local"
        value={currentValue}
        onChange={handleChange}
      />
    </div>
  );
});

DateTimePicker.displayName = "DateTimePicker";

export default DateTimePicker;
