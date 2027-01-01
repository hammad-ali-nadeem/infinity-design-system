
import { useMemo, useState } from "react";
import { ChartTooltip } from "../chart-tooltip";
import "./PieChart.css";

export interface PieChartData {
  label: string;
  value: number;
  color?: string;
}

export interface PieChartProps {
  data: PieChartData[];
  title?: string;
  description?: string;
  size?: number;
  showLegend?: boolean;
  showLabels?: boolean;
  showPercentages?: boolean;
  showValues?: boolean;
  showTotal?: boolean;
  totalLabel?: string;
  innerRadius?: number;
  className?: string;
  emptyMessage?: string;
}

interface PieSlice extends PieChartData {
  startAngle: number;
  endAngle: number;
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

const CENTER = 150;
const RADIUS = 125;

function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number,
) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;

  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}

function createSlicePath(
  startAngle: number,
  endAngle: number,
  radius: number,
) {
  const start = polarToCartesian(CENTER, CENTER, radius, endAngle);
  const end = polarToCartesian(CENTER, CENTER, radius, startAngle);

  const largeArcFlag = endAngle - startAngle > 180 ? 1 : 0;

  return [
    `M ${CENTER} ${CENTER}`,
    `L ${start.x} ${start.y}`,
    `A ${radius} ${radius} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

export function PieChart({
  data,
  title,
  description,
  size = 300,
  showLegend = true,
  showLabels = false,
  showPercentages = true,
  showValues = false,
  showTotal = false,
  totalLabel = "Total",
  innerRadius = 0,
  className = "",
  emptyMessage = "No chart data available.",
}: PieChartProps) {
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

  const slices = useMemo<PieSlice[]>(() => {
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
        startAngle,
        endAngle,
        percentage,
        path: createSlicePath(
          startAngle,
          endAngle,
          RADIUS,
        ),
      };
    });
  }, [validData, total]);

  const activeSlice =
    activeIndex !== null ? slices[activeIndex] : null;

  const chartClassName = [
    "infinity-pie-chart",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const formatValue = (value: number) =>
    new Intl.NumberFormat().format(value);

  if (slices.length === 0) {
    return (
      <div className={chartClassName}>
        {title && (
          <h3 className="infinity-pie-chart__title">
            {title}
          </h3>
        )}

        {description && (
          <p className="infinity-pie-chart__description">
            {description}
          </p>
        )}

        <div
          className="infinity-pie-chart__empty"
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
        <div className="infinity-pie-chart__header">
          {title && (
            <h3 className="infinity-pie-chart__title">
              {title}
            </h3>
          )}

          {description && (
            <p className="infinity-pie-chart__description">
              {description}
            </p>
          )}
        </div>
      )}

      <div className="infinity-pie-chart__content">
        <div
          className="infinity-pie-chart__visual"
          style={{
            width: size,
            height: size,
          }}
        >
          <svg
            className="infinity-pie-chart__svg"
            viewBox="0 0 300 300"
            role="img"
            aria-label={`Pie chart showing ${slices.length} categories. Total ${formatValue(total)}.`}
          >
            {slices.map((slice, index) => (
              <path
                key={`${slice.label}-${index}`}
                d={slice.path}
                fill={slice.color}
                className={[
                  "infinity-pie-chart__slice",
                  activeIndex === index
                    ? "infinity-pie-chart__slice--active"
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

            {innerRadius > 0 && (
              <circle
                cx={CENTER}
                cy={CENTER}
                r={Math.min(innerRadius, RADIUS - 1)}
                className="infinity-pie-chart__hole"
              />
            )}
          </svg>

          {showTotal && (
            <div className="infinity-pie-chart__center">
              <span className="infinity-pie-chart__center-label">
                {totalLabel}
              </span>
              <strong className="infinity-pie-chart__center-value">
                {formatValue(total)}
              </strong>
            </div>
          )}

          {activeSlice && (
            <ChartTooltip
              visible
              x={50}
              y={50}
              chartWidth={300}
              chartHeight={300}
              title={activeSlice.label}
              label={`${activeSlice.percentage.toFixed(1)}%`}
              value={formatValue(activeSlice.value)}
              color={activeSlice.color}
            />
          )}
        </div>

        {showLegend && (
          <div
            className="infinity-pie-chart__legend"
            aria-label="Chart legend"
          >
            {slices.map((slice, index) => (
              <button
                type="button"
                key={`${slice.label}-${index}`}
                className={[
                  "infinity-pie-chart__legend-item",
                  activeIndex === index
                    ? "infinity-pie-chart__legend-item--active"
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
                  className="infinity-pie-chart__legend-color"
                  style={{ backgroundColor: slice.color }}
                />

                <span className="infinity-pie-chart__legend-label">
                  {slice.label}
                </span>

                {showValues && (
                  <strong className="infinity-pie-chart__legend-value">
                    {formatValue(slice.value)}
                  </strong>
                )}

                {showPercentages && (
                  <span className="infinity-pie-chart__legend-percentage">
                    {slice.percentage.toFixed(1)}%
                  </span>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {showLabels && (
        <div className="infinity-pie-chart__labels">
          {slices.map((slice, index) => (
            <div
              className="infinity-pie-chart__label"
              key={`${slice.label}-${index}`}
            >
              <span
                className="infinity-pie-chart__label-color"
                style={{ backgroundColor: slice.color }}
              />
              <span>{slice.label}</span>
              {showPercentages && (
                <strong>
                  {slice.percentage.toFixed(1)}%
                </strong>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
