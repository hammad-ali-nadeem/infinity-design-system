
import { useMemo, useState, type ReactNode } from "react";
import { ChartTooltip } from "../chart-tooltip";
import "./DonutChart.css";

export interface DonutChartData {
  label: string;
  value: number;
  color?: string;
}

export interface DonutChartProps {
  data: DonutChartData[];
  title?: string;
  description?: string;
  size?: number;
  thickness?: number;
  showLegend?: boolean;
  showPercentages?: boolean;
  showValues?: boolean;
  showTotal?: boolean;
  totalLabel?: string;
  centerContent?: ReactNode;
  className?: string;
  emptyMessage?: string;
}

interface DonutSlice extends DonutChartData {
  percentage: number;
  path: string;
}

const DEFAULT_COLORS = [
  "#6366f1",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#06b6d4",
  "#8b5cf6",
  "#ec4899",
  "#84cc16",
];

const VIEW_SIZE = 300;
const CENTER = VIEW_SIZE / 2;
const RADIUS = 125;

function polarToCartesian(angle: number, radius: number) {
  const radians = ((angle - 90) * Math.PI) / 180;

  return {
    x: CENTER + radius * Math.cos(radians),
    y: CENTER + radius * Math.sin(radians),
  };
}

function createArcPath(
  startAngle: number,
  endAngle: number,
  outerRadius: number,
  innerRadius: number,
) {
  const outerStart = polarToCartesian(startAngle, outerRadius);
  const outerEnd = polarToCartesian(endAngle, outerRadius);
  const innerStart = polarToCartesian(startAngle, innerRadius);
  const innerEnd = polarToCartesian(endAngle, innerRadius);

  const largeArc = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y}`,
    "Z",
  ].join(" ");
}

export function DonutChart({
  data,
  title,
  description,
  size = 300,
  thickness = 34,
  showLegend = true,
  showPercentages = true,
  showValues = false,
  showTotal = true,
  totalLabel = "Total",
  centerContent,
  className = "",
  emptyMessage = "No chart data available.",
}: DonutChartProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const validData = useMemo(
    () =>
      data.filter(
        (item) =>
          Number.isFinite(item.value) && item.value > 0,
      ),
    [data],
  );

  const total = useMemo(
    () => validData.reduce((sum, item) => sum + item.value, 0),
    [validData],
  );

  const safeThickness = Math.min(
    RADIUS - 1,
    Math.max(1, thickness),
  );

  const innerRadius = RADIUS - safeThickness;

  const slices = useMemo<DonutSlice[]>(() => {
    if (total <= 0) {
      return [];
    }

    let currentAngle = 0;

    return validData.map((item, index) => {
      const percentage = (item.value / total) * 100;
      const angle = (item.value / total) * 360;

      const startAngle = currentAngle;
      const endAngle = currentAngle + angle;

      currentAngle = endAngle;

      return {
        ...item,
        color:
          item.color ||
          DEFAULT_COLORS[index % DEFAULT_COLORS.length],
        percentage,
        path: createArcPath(
          startAngle,
          endAngle,
          RADIUS,
          innerRadius,
        ),
      };
    });
  }, [validData, total, innerRadius]);

  const activeSlice =
    activeIndex !== null ? slices[activeIndex] : null;

  const chartClassName = [
    "infinity-donut-chart",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const formatValue = (value: number) =>
    new Intl.NumberFormat().format(value);

  if (slices.length === 0) {
    return (
      <div className={chartClassName}>
        {(title || description) && (
          <div className="infinity-donut-chart__header">
            {title && (
              <h3 className="infinity-donut-chart__title">
                {title}
              </h3>
            )}

            {description && (
              <p className="infinity-donut-chart__description">
                {description}
              </p>
            )}
          </div>
        )}

        <div
          className="infinity-donut-chart__empty"
          role="status"
        >
          {emptyMessage}
        </div>
      </div>
    );
  }

  return (
    <div className={chartClassName}>
      {(title || description) && (
        <div className="infinity-donut-chart__header">
          {title && (
            <h3 className="infinity-donut-chart__title">
              {title}
            </h3>
          )}

          {description && (
            <p className="infinity-donut-chart__description">
              {description}
            </p>
          )}
        </div>
      )}

      <div className="infinity-donut-chart__content">
        <div
          className="infinity-donut-chart__visual"
          style={{
            width: size,
            height: size,
          }}
        >
          <svg
            className="infinity-donut-chart__svg"
            viewBox="0 0 300 300"
            role="img"
            aria-label={`Donut chart showing ${slices.length} categories. Total ${formatValue(total)}.`}
          >
            {slices.map((slice, index) => (
              <path
                key={`${slice.label}-${index}`}
                d={slice.path}
                fill={slice.color}
                className={[
                  "infinity-donut-chart__slice",
                  activeIndex === index
                    ? "infinity-donut-chart__slice--active"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                tabIndex={0}
                role="graphics-symbol"
                aria-label={`${slice.label}: ${formatValue(slice.value)}, ${slice.percentage.toFixed(1)}%`}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(index)}
                onBlur={() => setActiveIndex(null)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setActiveIndex(null);
                    (event.currentTarget as SVGPathElement).blur();
                  }
                }}
              />
            ))}
          </svg>

          {(showTotal || centerContent !== undefined) && (
            <div className="infinity-donut-chart__center">
              {centerContent !== undefined ? (
                centerContent
              ) : (
                <>
                  <span className="infinity-donut-chart__center-label">
                    {totalLabel}
                  </span>

                  <strong className="infinity-donut-chart__center-value">
                    {formatValue(total)}
                  </strong>
                </>
              )}
            </div>
          )}

          {activeSlice && (
            <ChartTooltip
              visible
              x={50}
              y={50}
              chartWidth={VIEW_SIZE}
              chartHeight={VIEW_SIZE}
              title={activeSlice.label}
              label={`${activeSlice.percentage.toFixed(1)}%`}
              value={formatValue(activeSlice.value)}
              color={activeSlice.color}
            />
          )}
        </div>

        {showLegend && (
          <div
            className="infinity-donut-chart__legend"
            aria-label="Chart legend"
          >
            {slices.map((slice, index) => (
              <button
                type="button"
                key={`${slice.label}-${index}`}
                className={[
                  "infinity-donut-chart__legend-item",
                  activeIndex === index
                    ? "infinity-donut-chart__legend-item--active"
                    : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                onFocus={() => setActiveIndex(index)}
                onBlur={() => setActiveIndex(null)}
                onClick={() =>
                  setActiveIndex(
                    activeIndex === index ? null : index,
                  )
                }
                aria-pressed={activeIndex === index}
              >
                <span
                  className="infinity-donut-chart__legend-color"
                  style={{ backgroundColor: slice.color }}
                />

                <span className="infinity-donut-chart__legend-label">
                  {slice.label}
                </span>

                {showValues && (
                  <strong className="infinity-donut-chart__legend-value">
                    {formatValue(slice.value)}
                  </strong>
                )}

                {showPercentages && (
                  <span className="infinity-donut-chart__legend-percentage">
                    {slice.percentage.toFixed(1)}%
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
