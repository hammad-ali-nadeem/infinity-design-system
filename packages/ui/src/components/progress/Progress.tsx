
import {
  forwardRef,
  useId,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Progress.css";

export type ProgressSize = "sm" | "md" | "lg" | "xl";

export type ProgressVariant =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info";

export type ProgressAppearance =
  | "default"
  | "striped"
  | "rounded";

export interface ProgressProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  value?: number;
  min?: number;
  max?: number;
  size?: ProgressSize;
  variant?: ProgressVariant;
  appearance?: ProgressAppearance;
  label?: ReactNode;
  helperText?: ReactNode;
  showLabel?: boolean;
  showValue?: boolean;
  indeterminate?: boolean;
  valueFormatter?: (value: number, percentage: number) => ReactNode;
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(
  (
    {
      value = 0,
      min = 0,
      max = 100,
      size = "md",
      variant = "primary",
      appearance = "default",
      label,
      helperText,
      showLabel = true,
      showValue = false,
      indeterminate = false,
      valueFormatter,
      className = "",
      "aria-label": ariaLabel,
      "aria-describedby": ariaDescribedBy,
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const labelId = `${generatedId}-label`;
    const helperId = `${generatedId}-helper`;

    const safeMin = Number.isFinite(min) ? min : 0;

    const safeMax =
      Number.isFinite(max) && max > safeMin
        ? max
        : safeMin + 100;

    const safeValue = Number.isFinite(value)
      ? Math.min(Math.max(value, safeMin), safeMax)
      : safeMin;

    const range = safeMax - safeMin;

    const percentage = Math.round(
      ((safeValue - safeMin) / range) * 100
    );

    const formattedValue = valueFormatter
      ? valueFormatter(safeValue, percentage)
      : `${percentage}%`;

    const classes = [
      "infinity-progress",
      `infinity-progress--${size}`,
      `infinity-progress--${variant}`,
      `infinity-progress--${appearance}`,
      indeterminate
        ? "infinity-progress--indeterminate"
        : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const showHeader = (showLabel && Boolean(label)) || showValue;

    return (
      <div
        {...rest}
        ref={ref}
        className={classes}
      >
        {showHeader && (
          <div className="infinity-progress__header">
            {showLabel && label && (
              <span
                id={labelId}
                className="infinity-progress__label"
              >
                {label}
              </span>
            )}

            {showValue && !indeterminate && (
              <span className="infinity-progress__value">
                {formattedValue}
              </span>
            )}
          </div>
        )}

        <div
          className="infinity-progress__track"
          role="progressbar"
          aria-label={
            ariaLabel ??
            (!showLabel || !label ? "Progress" : undefined)
          }
          aria-labelledby={
            showLabel && label ? labelId : undefined
          }
          aria-describedby={
            helperText
              ? [ariaDescribedBy, helperId].filter(Boolean).join(" ")
              : ariaDescribedBy
          }
          aria-valuemin={safeMin}
          aria-valuemax={safeMax}
          aria-valuenow={
            indeterminate ? undefined : safeValue
          }
          aria-valuetext={
            indeterminate
              ? "Progress is being calculated"
              : `${percentage}% complete`
          }
        >
          <div
            className="infinity-progress__indicator"
            style={
              indeterminate
                ? undefined
                : { width: `${percentage}%` }
            }
          />
        </div>

        {helperText && (
          <div
            id={helperId}
            className="infinity-progress__helper"
          >
            {helperText}
          </div>
        )}
      </div>
    );
  }
);

Progress.displayName = "Progress";

export default Progress;
