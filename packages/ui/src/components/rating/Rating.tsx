
import {
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEvent,
} from "react";

import "./Rating.css";

export type RatingSize = "sm" | "md" | "lg";

export interface RatingProps
  extends Omit<
    HTMLAttributes<HTMLDivElement>,
    "onChange" | "defaultValue"
  > {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  max?: number;
  allowHalf?: boolean;
  readOnly?: boolean;
  disabled?: boolean;
  allowClear?: boolean;
  size?: RatingSize;
  label?: string;
  description?: string;
  helperText?: string;
  showValue?: boolean;
  precision?: number;
  color?: string;
}

const clampRating = (value: number, max: number) =>
  Math.min(max, Math.max(0, Number.isFinite(value) ? value : 0));

export function Rating({
  value,
  defaultValue = 0,
  onChange,
  max = 5,
  allowHalf = false,
  readOnly = false,
  disabled = false,
  allowClear = false,
  size = "md",
  label,
  description,
  helperText,
  showValue = false,
  precision = 1,
  color = "#F59E0B",
  className,
  ...props
}: RatingProps) {
  const safeMax = Math.max(1, Math.floor(max));

  const [internalValue, setInternalValue] = useState(() =>
    clampRating(defaultValue, safeMax),
  );

  const [hoverValue, setHoverValue] = useState<number | null>(null);

  const currentValue = clampRating(
    value !== undefined ? value : internalValue,
    safeMax,
  );

  const displayedValue = hoverValue ?? currentValue;
  const isInteractive = !disabled && !readOnly;

  const updateValue = (nextValue: number) => {
    if (!isInteractive) return;

    const normalized = clampRating(nextValue, safeMax);

    if (allowClear && normalized === currentValue) {
      if (value === undefined) {
        setInternalValue(0);
      }

      onChange?.(0);
      return;
    }

    if (value === undefined) {
      setInternalValue(normalized);
    }

    onChange?.(normalized);
  };

  const getRatingFromPointer = (
    event: MouseEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (!allowHalf) return index + 1;

    const rect = event.currentTarget.getBoundingClientRect();
    const relativeX = event.clientX - rect.left;

    return relativeX < rect.width / 2
      ? index + 0.5
      : index + 1;
  };

  const handleMouseMove = (
    event: MouseEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (!isInteractive) return;

    setHoverValue(getRatingFromPointer(event, index));
  };

  const handleClick = (
    event: MouseEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const nextValue =
      allowHalf && event.detail !== 0
        ? getRatingFromPointer(event, index)
        : index + 1;

    updateValue(nextValue);
  };

  const rootClasses = [
    "infinity-rating",
    `infinity-rating--${size}`,
    disabled ? "infinity-rating--disabled" : "",
    readOnly ? "infinity-rating--readonly" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const safePrecision = Math.min(
    20,
    Math.max(0, Math.floor(precision)),
  );

  return (
    <div className={rootClasses} {...props}>
      {label && (
        <span className="infinity-rating__label">
          {label}
        </span>
      )}

      {description && (
        <p className="infinity-rating__description">
          {description}
        </p>
      )}

      <div className="infinity-rating__content">
        <div
          className="infinity-rating__stars"
          style={{ "--rating-color": color } as CSSProperties}
          onMouseLeave={() => setHoverValue(null)}
          role="group"
          aria-label={label || "Rating"}
        >
          {Array.from({ length: safeMax }, (_, index) => {
            const starValue = index + 1;

            const fillAmount = Math.max(
              0,
              Math.min(1, displayedValue - index),
            );

            const accessibleValue = allowHalf
              ? `${starValue - 0.5} or ${starValue}`
              : `${starValue}`;

            return (
              <button
                key={index}
                type="button"
                className="infinity-rating__star"
                disabled={!isInteractive}
                aria-label={`Set rating to ${accessibleValue} stars`}
                aria-pressed={currentValue >= starValue}
                onMouseMove={(event) =>
                  handleMouseMove(event, index)
                }
                onClick={(event) =>
                  handleClick(event, index)
                }
              >
                <span
                  className="infinity-rating__star-background"
                  aria-hidden="true"
                >
                  ★
                </span>

                <span
                  className="infinity-rating__star-fill"
                  aria-hidden="true"
                  style={{ width: `${fillAmount * 100}%` }}
                >
                  ★
                </span>
              </button>
            );
          })}
        </div>

        {showValue && (
          <span className="infinity-rating__value">
            {Number(displayedValue.toFixed(safePrecision))}
            <span> / {safeMax}</span>
          </span>
        )}
      </div>

      {helperText && (
        <p className="infinity-rating__helper">
          {helperText}
        </p>
      )}
    </div>
  );
}

export default Rating;
