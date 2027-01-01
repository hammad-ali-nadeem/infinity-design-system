
import {
  forwardRef,
  type LabelHTMLAttributes,
  type ReactNode,
} from "react";

import "./Label.css";

export type LabelSize = "sm" | "md" | "lg";

export interface LabelProps
  extends LabelHTMLAttributes<HTMLLabelElement> {
  size?: LabelSize;
  required?: boolean;
  optional?: boolean;
  disabled?: boolean;
  description?: ReactNode;
}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  function Label(
    {
      size = "md",
      required = false,
      optional = false,
      disabled = false,
      description,
      className,
      children,
      ...props
    },
    ref,
  ) {
    const classes = [
      "ds-label",
      disabled && "ds-label--disabled",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className="ds-label-wrapper">
        <label
          ref={ref}
          className={classes}
          data-size={size}
          {...props}
        >
          <span className="ds-label__text">
            {children}
          </span>

          {required ? (
            <span
              className="ds-label__required"
              aria-label="required"
            >
              *
            </span>
          ) : null}

          {!required && optional ? (
            <span className="ds-label__optional">
              Optional
            </span>
          ) : null}
        </label>

        {description ? (
          <span className="ds-label__description">
            {description}
          </span>
        ) : null}
      </div>
    );
  },
);

Label.displayName = "Label";

export default Label;
