
import { useState, type CSSProperties } from "react";
import { ChartTooltip } from "../chart-tooltip";
import "./LineChart.css";

export interface LineChartSeries {
  id: string;
  name: string;
  data: number[];
  color?: string;
}

export interface LineChartProps {
  labels: string[];
  series: LineChartSeries[];
  title?: string;
  description?: string;
  height?: number;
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

  let niceValue = 1;

  if (normalized <= 1) niceValue = 1;
  else if (normalized <= 2) niceValue = 2;
  else if (normalized <= 5) niceValue = 5;
  else niceValue = 10;

  return niceValue * magnitude;
}

function formatValue(value: number): string {
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2,
  }).format(value);
}

function createLinePath(
  points: Array<{ x: number; y: number }>,
): string {
  if (points.length === 0) return "";

  return points
    .map((point, index) => {
      const command = index === 0 ? "M" : "L";
      return `${command} ${point.x} ${point.y}`;
    })
    .join(" ");
}

export function LineChart({
  labels,
  series,
  title,
  description,
  height = 360,
  showLegend = true,
  showGrid = true,
  showPoints = true,
  showXAxisLabels = true,
  showYAxisLabels = true,
  emptyMessage = "No chart data available.",
  className = "",
  style,
  ariaLabel,
}: LineChartProps) {
  const [activePoint, setActivePoint] = useState<ActivePoint | null>(
    null,
  );

  const hasData =
    labels.length > 0 &&
    series.length > 0 &&
    series.some((item) =>
      item.data
        .slice(0, labels.length)
        .some((value) => Number.isFinite(value)),
    );

  const chartClassName = [
    "infinity-line-chart",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (!hasData) {
    return (
      <div className={chartClassName} style={style}>
        {(title || description) && (
          <div className="infinity-line-chart__header">
            {title && (
              <h3 className="infinity-line-chart__title">
                {title}
              </h3>
            )}

            {description && (
              <p className="infinity-line-chart__description">
                {description}
              </p>
            )}
          </div>
        )}

        <div
          className="infinity-line-chart__empty"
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

  const allValues = series.flatMap((item) =>
    item.data
      .slice(0, labels.length)
      .filter((value) => Number.isFinite(value)),
  );

  let minValue = Math.min(...allValues);
  let maxValue = Math.max(...allValues);

  if (minValue === maxValue) {
    const padding = Math.abs(minValue) * 0.1 || 1;
    minValue -= padding;
    maxValue += padding;
  }

  const rawRange = maxValue - minValue;
  const step = getNiceStep(rawRange);
  const axisMin = Math.floor(minValue / step) * step;
  const axisMax = Math.ceil(maxValue / step) * step;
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

  const renderedSeries = series.map((item, seriesIndex) => {
    const points = item.data
      .slice(0, labels.length)
      .map((value, index) => ({
        x: getX(index),
        y: getY(value),
        value,
        label: labels[index],
        valid: Number.isFinite(value),
      }));

    const validPoints = points.filter((point) => point.valid);

    return {
      ...item,
      color:
        item.color ||
        DEFAULT_COLORS[seriesIndex % DEFAULT_COLORS.length],
      points,
      path: createLinePath(
        validPoints.map(({ x, y }) => ({ x, y })),
      ),
    };
  });

  const showPointTooltip = (point: ActivePoint) => {
    setActivePoint(point);
  };

  const hidePointTooltip = () => {
    setActivePoint(null);
  };

  return (
    <div className={chartClassName} style={style}>
      {(title || description) && (
        <div className="infinity-line-chart__header">
          {title && (
            <h3 className="infinity-line-chart__title">
              {title}
            </h3>
          )}

          {description && (
            <p className="infinity-line-chart__description">
              {description}
            </p>
          )}
        </div>
      )}

      {showLegend && (
        <div
          className="infinity-line-chart__legend"
          aria-label="Chart legend"
        >
          {renderedSeries.map((item) => (
            <div
              className="infinity-line-chart__legend-item"
              key={item.id}
            >
              <span
                className="infinity-line-chart__legend-marker"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      )}

      <div
        className="infinity-line-chart__canvas"
        onMouseLeave={hidePointTooltip}
      >
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          width="100%"
          height={height}
          role="img"
          aria-label={
            ariaLabel ||
            title ||
            "Line chart showing data series"
          }
          preserveAspectRatio="xMidYMid meet"
        >
          {showGrid &&
            ticks.map((tick) => {
              const y = getY(tick);

              return (
                <g key={tick}>
                  <line
                    className="infinity-line-chart__grid-line"
                    x1={PADDING.left}
                    y1={y}
                    x2={VIEW_WIDTH - PADDING.right}
                    y2={y}
                  />

                  {showYAxisLabels && (
                    <text
                      className="infinity-line-chart__axis-label"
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
                className="infinity-line-chart__axis-label"
                x={PADDING.left - 12}
                y={getY(tick) + 4}
                textAnchor="end"
              >
                {formatValue(tick)}
              </text>
            ))}

          <line
            className="infinity-line-chart__axis-line"
            x1={PADDING.left}
            y1={PADDING.top}
            x2={PADDING.left}
            y2={VIEW_HEIGHT - PADDING.bottom}
          />

          <line
            className="infinity-line-chart__axis-line"
            x1={PADDING.left}
            y1={VIEW_HEIGHT - PADDING.bottom}
            x2={VIEW_WIDTH - PADDING.right}
            y2={VIEW_HEIGHT - PADDING.bottom}
          />

          {showXAxisLabels &&
            labels.map((label, index) => (
              <text
                className="infinity-line-chart__axis-label"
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
                className="infinity-line-chart__line"
                d={item.path}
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
                      className="infinity-line-chart__point"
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
                        showPointTooltip(tooltipPoint)
                      }
                      onMouseLeave={hidePointTooltip}
                      onFocus={() =>
                        showPointTooltip(tooltipPoint)
                      }
                      onBlur={hidePointTooltip}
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

export default LineChart;
