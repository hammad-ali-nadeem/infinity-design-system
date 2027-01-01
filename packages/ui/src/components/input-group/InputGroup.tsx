
import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./InputGroup.css";

export type InputGroupSize = "sm" | "md" | "lg";

export interface InputGroupProps
  extends HTMLAttributes<HTMLDivElement> {
  startAddon?: ReactNode;
  endAddon?: ReactNode;
  size?: InputGroupSize;
  fullWidth?: boolean;
  disabled?: boolean;
  invalid?: boolean;
}

export const InputGroup = forwardRef<
  HTMLDivElement,
  InputGroupProps
>(function InputGroup(
  {
    startAddon,
    endAddon,
    size = "md",
    fullWidth = true,
    disabled = false,
    invalid = false,
    className,
    children,
    ...props
  },
  ref,
) {
  const classes = [
    "ds-input-group",
    fullWidth && "ds-input-group--full-width",
    disabled && "ds-input-group--disabled",
    invalid && "ds-input-group--invalid",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      ref={ref}
      className={classes}
      data-size={size}
      data-disabled={disabled}
      data-invalid={invalid}
      role="group"
      {...props}
    >
      {startAddon !== undefined && startAddon !== null ? (
        <div className="ds-input-group__addon ds-input-group__addon--start">
          {startAddon}
        </div>
      ) : null}

      <div className="ds-input-group__control">
        {children}
      </div>

      {endAddon !== undefined && endAddon !== null ? (
        <div className="ds-input-group__addon ds-input-group__addon--end">
          {endAddon}
        </div>
      ) : null}
    </div>
  );
});

InputGroup.displayName = "InputGroup";

export default InputGroup;
