
import { useState, type CSSProperties } from "react";
import { ChartTooltip } from "../chart-tooltip";
import "./AreaChart.css";

export type AreaChartStackMode = "none" | "stacked";

export interface AreaChartSeries {
  id: string;
  name: string;
  data: number[];
  color?: string;
}

export interface AreaChartProps {
  labels: string[];
  series: AreaChartSeries[];
  title?: string;
  description?: string;
  height?: number;
  stacked?: boolean;
  stackMode?: AreaChartStackMode;
  fillOpacity?: number;
  showLegend?: boolean;
  showGrid?: boolean;
  showPoints?: boolean;
  showXAxisLabels?: boolean;
  showYAxisLabels?: boolean;
  emptyMessage?: string;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
}

interface ActivePoint {
  x: number;
  y: number;
  seriesName: string;
  label: string;
  value: number;
  color: string;
}

interface ChartPoint {
  x: number;
  y: number;
  value: number;
  label: string;
  valid: boolean;
}

const DEFAULT_COLORS = [
  "#2563eb",
  "#16a34a",
  "#ea580c",
  "#9333ea",
  "#db2777",
  "#0891b2",
];

const VIEW_WIDTH = 800;
const VIEW_HEIGHT = 340;

const PADDING = {
  top: 24,
  right: 24,
  bottom: 48,
  left: 64,
};

function getNiceStep(range: number, targetTicks = 5): number {
  if (!Number.isFinite(range) || range <= 0) return 1;

  const roughStep = range / targetTicks;
  const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const normalized = roughStep / magnitude;

  if (normalized <= 1) return magnitude;
  if (normalized <= 2) return 2 * magnitude;
  if (normalized <= 5) return 5 * magnitude;

  return 10 * magnitude;
}

function formatValue(value: number): string {
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2,
  }).format(value);
}

function createLinePath(points: ChartPoint[]): string {
  let path = "";
  let segmentStarted = false;

  points.forEach((point) => {
    if (!point.valid) {
      segmentStarted = false;
      return;
    }

    path += `${segmentStarted ? "L" : "M"} ${point.x} ${point.y} `;
    segmentStarted = true;
  });

  return path.trim();
}

function createAreaPath(
  points: ChartPoint[],
  baselinePoints: ChartPoint[],
): string {
  const paths: string[] = [];
  let segment: number[] = [];

  const finishSegment = () => {
    if (segment.length === 0) return;

    const first = segment[0];
    const last = segment[segment.length - 1];

    const upperPath = segment
      .map((index, position) => {
        const point = points[index];
        return `${position === 0 ? "M" : "L"} ${point.x} ${point.y}`;
      })
      .join(" ");

    const lowerPath = [...segment]
      .reverse()
      .map((index) => {
        const point = baselinePoints[index];
        return `L ${point.x} ${point.y}`;
      })
      .join(" ");

    paths.push(
      `${upperPath} ${lowerPath} L ${points[first].x} ${points[first].y} Z`,
    );

    segment = [];
  };

  points.forEach((point, index) => {
    if (point.valid && baselinePoints[index]?.valid) {
      segment.push(index);
    } else {
      finishSegment();
    }
  });

  finishSegment();

  return paths.join(" ");
}

export function AreaChart({
  labels,
  series,
  title,
  description,
  height = 360,
  stacked = false,
  stackMode,
  fillOpacity = 0.2,
  showLegend = true,
  showGrid = true,
  showPoints = true,
  showXAxisLabels = true,
  showYAxisLabels = true,
  emptyMessage = "No chart data available.",
  className = "",
  style,
  ariaLabel,
}: AreaChartProps) {
  const [activePoint, setActivePoint] = useState<ActivePoint | null>(
    null,
  );

  const isStacked = stackMode
    ? stackMode === "stacked"
    : stacked;

  const hasData =
    labels.length > 0 &&
    series.length > 0 &&
    series.some((item) =>
      item.data
        .slice(0, labels.length)
        .some((value) => Number.isFinite(value)),
    );

  const chartClassName = [
    "infinity-area-chart",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (!hasData) {
    return (
      <div className={chartClassName} style={style}>
        {(title || description) && (
          <div className="infinity-area-chart__header">
            {title && (
              <h3 className="infinity-area-chart__title">{title}</h3>
            )}

            {description && (
              <p className="infinity-area-chart__description">
                {description}
              </p>
            )}
          </div>
        )}

        <div
          className="infinity-area-chart__empty"
          style={{ minHeight: height }}
          role="status"
        >
          {emptyMessage}
        </div>
      </div>
    );
  }

  const plotWidth =
    VIEW_WIDTH - PADDING.left - PADDING.right;

  const plotHeight =
    VIEW_HEIGHT - PADDING.top - PADDING.bottom;

  const validValues = series.flatMap((item) =>
    item.data
      .slice(0, labels.length)
      .filter((value) => Number.isFinite(value)),
  );

  const cumulativeValues: number[] = [];

  if (isStacked) {
    labels.forEach((_, index) => {
      let total = 0;

      series.forEach((item) => {
        const value = item.data[index];

        if (Number.isFinite(value)) {
          total += value;
        }
      });

      cumulativeValues.push(total);
    });
  }

  const allValues = isStacked
    ? [...validValues, ...cumulativeValues]
    : validValues;

  let minValue = Math.min(0, ...allValues);
  let maxValue = Math.max(0, ...allValues);

  if (minValue === maxValue) {
    maxValue = minValue + 1;
  }

  const step = getNiceStep(maxValue - minValue);
  const axisMin = Math.min(0, Math.floor(minValue / step) * step);
  const axisMax = Math.max(0, Math.ceil(maxValue / step) * step);
  const axisRange = axisMax - axisMin || 1;

  const ticks: number[] = [];

  for (
    let value = axisMin;
    value <= axisMax + step * 0.001;
    value += step
  ) {
    ticks.push(Number(value.toFixed(10)));
  }

  const getX = (index: number) => {
    if (labels.length <= 1) {
      return PADDING.left + plotWidth / 2;
    }

    return (
      PADDING.left +
      (index / (labels.length - 1)) * plotWidth
    );
  };

  const getY = (value: number) =>
    PADDING.top +
    ((axisMax - value) / axisRange) * plotHeight;

  const baseline = getY(0);

  
const renderedSeries = series.map((item, seriesIndex) => {
  const points: ChartPoint[] = item.data
    .slice(0, labels.length)
    .map((value, index) => {
      const valid = Number.isFinite(value);

      const lowerValue = isStacked
        ? series.slice(0, seriesIndex).reduce((total, previous) => {
            const previousValue = previous.data[index];

            return total + (
              Number.isFinite(previousValue) ? previousValue : 0
            );
          }, 0)
        : 0;

      const plottedValue = lowerValue + (valid ? value : 0);

      return {
        x: getX(index),
        y: valid ? getY(plottedValue) : baseline,
        value,
        label: labels[index],
        valid,
      };
    });

  const baselinePoints: ChartPoint[] = item.data
    .slice(0, labels.length)
    .map((value, index) => {
      const lowerValue = isStacked
        ? series.slice(0, seriesIndex).reduce((total, previous) => {
            const previousValue = previous.data[index];

            return total + (
              Number.isFinite(previousValue) ? previousValue : 0
            );
          }, 0)
        : 0;

      return {
        x: getX(index),
        y: getY(lowerValue),
        value: lowerValue,
        label: labels[index],
        valid: Number.isFinite(value),
      };
    });

  return {
    ...item,
    color:
      item.color ||
      DEFAULT_COLORS[seriesIndex % DEFAULT_COLORS.length],
    points,
    baselinePoints,
    linePath: createLinePath(points),
    areaPath: createAreaPath(points, baselinePoints),
  };
});


  return (
    <div className={chartClassName} style={style}>
      {(title || description) && (
        <div className="infinity-area-chart__header">
          {title && (
            <h3 className="infinity-area-chart__title">{title}</h3>
          )}

          {description && (
            <p className="infinity-area-chart__description">
              {description}
            </p>
          )}
        </div>
      )}

      {showLegend && (
        <div
          className="infinity-area-chart__legend"
          aria-label="Chart legend"
        >
          {renderedSeries.map((item) => (
            <div
              className="infinity-area-chart__legend-item"
              key={item.id}
            >
              <span
                className="infinity-area-chart__legend-marker"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      )}

      <div
        className="infinity-area-chart__canvas"
        onMouseLeave={() => setActivePoint(null)}
      >
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          width="100%"
          height={height}
          role="img"
          aria-label={ariaLabel || title || "Area chart"}
          preserveAspectRatio="xMidYMid meet"
        >
          {showGrid &&
            ticks.map((tick) => {
              const y = getY(tick);

              return (
                <g key={tick}>
                  <line
                    className="infinity-area-chart__grid-line"
                    x1={PADDING.left}
                    y1={y}
                    x2={VIEW_WIDTH - PADDING.right}
                    y2={y}
                  />

                  {showYAxisLabels && (
                    <text
                      className="infinity-area-chart__axis-label"
                      x={PADDING.left - 12}
                      y={y + 4}
                      textAnchor="end"
                    >
                      {formatValue(tick)}
                    </text>
                  )}
                </g>
              );
            })}

          {!showGrid &&
            showYAxisLabels &&
            ticks.map((tick) => (
              <text
                key={tick}
                className="infinity-area-chart__axis-label"
                x={PADDING.left - 12}
                y={getY(tick) + 4}
                textAnchor="end"
              >
                {formatValue(tick)}
              </text>
            ))}

          <line
            className="infinity-area-chart__axis-line"
            x1={PADDING.left}
            y1={baseline}
            x2={VIEW_WIDTH - PADDING.right}
            y2={baseline}
          />

          <line
            className="infinity-area-chart__axis-line"
            x1={PADDING.left}
            y1={PADDING.top}
            x2={PADDING.left}
            y2={VIEW_HEIGHT - PADDING.bottom}
          />

          {showXAxisLabels &&
            labels.map((label, index) => (
              <text
                className="infinity-area-chart__axis-label"
                key={`${label}-${index}`}
                x={getX(index)}
                y={VIEW_HEIGHT - PADDING.bottom + 24}
                textAnchor="middle"
              >
                {label}
              </text>
            ))}

          {renderedSeries.map((item) => (
            <g key={item.id}>
              <path
                className="infinity-area-chart__fill"
                d={item.areaPath}
                fill={item.color}
                fillOpacity={Math.max(0, Math.min(1, fillOpacity))}
              />

              <path
                className="infinity-area-chart__line"
                d={item.linePath}
                stroke={item.color}
              />

              {showPoints &&
                item.points.map((point, index) => {
                  if (!point.valid) return null;

                  const tooltipPoint: ActivePoint = {
                    x: point.x,
                    y: point.y,
                    seriesName: item.name,
                    label: point.label,
                    value: point.value,
                    color: item.color,
                  };

                  const isActive =
                    activePoint?.seriesName === item.name &&
                    activePoint?.label === point.label &&
                    activePoint?.value === point.value;

                  return (
                    <circle
                      className="infinity-area-chart__point"
                      key={`${item.id}-${index}`}
                      cx={point.x}
                      cy={point.y}
                      r={isActive ? 6 : 4}
                      fill={item.color}
                      tabIndex={0}
                      role="graphics-symbol"
                      aria-label={`${item.name}, ${point.label}: ${formatValue(
                        point.value,
                      )}`}
                      onMouseEnter={() =>
                        setActivePoint(tooltipPoint)
                      }
                      onMouseLeave={() => setActivePoint(null)}
                      onFocus={() => setActivePoint(tooltipPoint)}
                      onBlur={() => setActivePoint(null)}
                    />
                  );
                })}
            </g>
          ))}
        </svg>

        {activePoint && (
          <ChartTooltip
            visible
            x={activePoint.x}
            y={activePoint.y}
            chartWidth={VIEW_WIDTH}
            chartHeight={VIEW_HEIGHT}
            title={activePoint.seriesName}
            label={activePoint.label}
            value={formatValue(activePoint.value)}
            color={activePoint.color}
          />
        )}
      </div>
    </div>
  );
}

export default AreaChart;
