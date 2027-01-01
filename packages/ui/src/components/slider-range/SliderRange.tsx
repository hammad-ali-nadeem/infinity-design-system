
import {
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ChangeEvent,
} from "react";

import "./SliderRange.css";

export type SliderRangeSize = "sm" | "md" | "lg";

export interface SliderRangeMark {
  value: number;
  label?: string;
}

export type SliderRangeValue = [number, number];

export interface SliderRangeProps
  extends Omit<
    HTMLAttributes<HTMLDivElement>,
    "onChange" | "defaultValue"
  > {
  value?: SliderRangeValue;
  defaultValue?: SliderRangeValue;
  onChange?: (value: SliderRangeValue) => void;
  min?: number;
  max?: number;
  step?: number;
  minDistance?: number;
  disabled?: boolean;
  size?: SliderRangeSize;
  label?: string;
  description?: string;
  helperText?: string;
  showValues?: boolean;
  marks?: SliderRangeMark[];
  formatValue?: (value: number) => string;
  startLabel?: string;
  endLabel?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, Number.isFinite(value) ? value : min));

const normalizeStep = (
  value: number,
  min: number,
  max: number,
  step: number,
) => {
  const safeStep = step > 0 ? step : 1;
  const stepped = min + Math.round((value - min) / safeStep) * safeStep;

  return Number(clamp(stepped, min, max).toFixed(10));
};

const normalizePair = (
  pair: SliderRangeValue,
  min: number,
  max: number,
  step: number,
  minDistance: number,
): SliderRangeValue => {
  const first = normalizeStep(clamp(pair[0], min, max), min, max, step);
  const second = normalizeStep(clamp(pair[1], min, max), min, max, step);

  const lower = Math.min(first, second);
  const upper = Math.max(first, second);

  if (upper - lower >= minDistance) {
    return [lower, upper];
  }

  const adjustedUpper = clamp(lower + minDistance, min, max);

  return [clamp(adjustedUpper - minDistance, min, max), adjustedUpper];
};

export function SliderRange({
  value,
  defaultValue = [25, 75],
  onChange,
  min = 0,
  max = 100,
  step = 1,
  minDistance = 0,
  disabled = false,
  size = "md",
  label,
  description,
  helperText,
  showValues = true,
  marks = [],
  formatValue = (currentValue) => String(currentValue),
  startLabel = "Minimum value",
  endLabel = "Maximum value",
  className,
  ...props
}: SliderRangeProps) {
  const safeMin = Number.isFinite(min) ? min : 0;
  const safeMax = Math.max(safeMin + 1, Number.isFinite(max) ? max : 100);
  const safeStep = step > 0 ? step : 1;
  const safeDistance = clamp(minDistance, 0, safeMax - safeMin);

  const [internalValue, setInternalValue] = useState<SliderRangeValue>(() =>
    normalizePair(
      defaultValue,
      safeMin,
      safeMax,
      safeStep,
      safeDistance,
    ),
  );

  const currentValue = normalizePair(
    value ?? internalValue,
    safeMin,
    safeMax,
    safeStep,
    safeDistance,
  );

  const [lowerValue, upperValue] = currentValue;

  const range = safeMax - safeMin;
  const lowerPercent = ((lowerValue - safeMin) / range) * 100;
  const upperPercent = ((upperValue - safeMin) / range) * 100;

  const updateValue = (nextValue: SliderRangeValue) => {
    const normalized = normalizePair(
      nextValue,
      safeMin,
      safeMax,
      safeStep,
      safeDistance,
    );

    if (value === undefined) {
      setInternalValue(normalized);
    }

    onChange?.(normalized);
  };

  const handleLowerChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextLower = normalizeStep(
      Number(event.target.value),
      safeMin,
      safeMax,
      safeStep,
    );

    updateValue([
      Math.min(nextLower, upperValue - safeDistance),
      upperValue,
    ]);
  };

  const handleUpperChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextUpper = normalizeStep(
      Number(event.target.value),
      safeMin,
      safeMax,
      safeStep,
    );

    updateValue([
      lowerValue,
      Math.max(nextUpper, lowerValue + safeDistance),
    ]);
  };

  const rootClasses = [
    "infinity-slider-range",
    `infinity-slider-range--${size}`,
    disabled ? "infinity-slider-range--disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const trackStyle = {
    "--range-start": `${lowerPercent}%`,
    "--range-end": `${upperPercent}%`,
  } as CSSProperties;

  return (
    <div className={rootClasses} {...props}>
      {(label || showValues) && (
        <div className="infinity-slider-range__header">
          {label && (
            <span className="infinity-slider-range__label">
              {label}
            </span>
          )}

          {showValues && (
            <div className="infinity-slider-range__values">
              <span>{formatValue(lowerValue)}</span>
              <span className="infinity-slider-range__separator">
                –
              </span>
              <span>{formatValue(upperValue)}</span>
            </div>
          )}
        </div>
      )}

      {description && (
        <p className="infinity-slider-range__description">
          {description}
        </p>
      )}

      <div
        className="infinity-slider-range__control"
        style={trackStyle}
      >
        <div className="infinity-slider-range__track" />
        <div className="infinity-slider-range__selected-track" />

        <input
          className="infinity-slider-range__input infinity-slider-range__input--lower"
          type="range"
          min={safeMin}
          max={safeMax}
          step={safeStep}
          value={lowerValue}
          disabled={disabled}
          aria-label={startLabel}
          aria-valuetext={formatValue(lowerValue)}
          onChange={handleLowerChange}
        />

        <input
          className="infinity-slider-range__input infinity-slider-range__input--upper"
          type="range"
          min={safeMin}
          max={safeMax}
          step={safeStep}
          value={upperValue}
          disabled={disabled}
          aria-label={endLabel}
          aria-valuetext={formatValue(upperValue)}
          onChange={handleUpperChange}
        />
      </div>

      {marks.length > 0 && (
        <div className="infinity-slider-range__marks">
          {marks.map((mark, index) => {
            const position = clamp(
              ((mark.value - safeMin) / range) * 100,
              0,
              100,
            );

            return (
              <div
                key={`${mark.value}-${index}`}
                className="infinity-slider-range__mark"
                style={{ left: `${position}%` }}
              >
                <span className="infinity-slider-range__mark-dot" />
                {mark.label && (
                  <span className="infinity-slider-range__mark-label">
                    {mark.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="infinity-slider-range__limits">
        <span>{formatValue(safeMin)}</span>
        <span>{formatValue(safeMax)}</span>
      </div>

      {helperText && (
        <p className="infinity-slider-range__helper">
          {helperText}
        </p>
      )}
    </div>
  );
}

export default SliderRange;
