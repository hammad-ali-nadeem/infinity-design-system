
import { useState, type CSSProperties } from "react";
import { ChartTooltip } from "../chart-tooltip";
import "./BarChart.css";

export type BarChartOrientation = "vertical" | "horizontal";

export interface BarChartSeries {
  id: string;
  name: string;
  data: number[];
  color?: string;
}

export interface BarChartProps {
  labels: string[];
  series: BarChartSeries[];
  title?: string;
  description?: string;
  orientation?: BarChartOrientation;
  height?: number;
  showLegend?: boolean;
  showGrid?: boolean;
  showValues?: boolean;
  showXAxisLabels?: boolean;
  showYAxisLabels?: boolean;
  barRadius?: number;
  emptyMessage?: string;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
}

interface ActiveBar {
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
const VIEW_HEIGHT = 360;

const PADDING = {
  top: 24,
  right: 30,
  bottom: 48,
  left: 70,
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

export function BarChart({
  labels,
  series,
  title,
  description,
  orientation = "vertical",
  height = 360,
  showLegend = true,
  showGrid = true,
  showValues = false,
  showXAxisLabels = true,
  showYAxisLabels = true,
  barRadius = 4,
  emptyMessage = "No chart data available.",
  className = "",
  style,
  ariaLabel,
}: BarChartProps) {
  const [activeBar, setActiveBar] = useState<ActiveBar | null>(null);

  const hasData =
    labels.length > 0 &&
    series.length > 0 &&
    series.some((item) =>
      item.data
        .slice(0, labels.length)
        .some((value) => Number.isFinite(value)),
    );

  const chartClassName = [
    "infinity-bar-chart",
    `infinity-bar-chart--${orientation}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (!hasData) {
    return (
      <div className={chartClassName} style={style}>
        {(title || description) && (
          <div className="infinity-bar-chart__header">
            {title && (
              <h3 className="infinity-bar-chart__title">{title}</h3>
            )}
            {description && (
              <p className="infinity-bar-chart__description">
                {description}
              </p>
            )}
          </div>
        )}

        <div
          className="infinity-bar-chart__empty"
          style={{ minHeight: height }}
          role="status"
        >
          {emptyMessage}
        </div>
      </div>
    );
  }

  const plotWidth = VIEW_WIDTH - PADDING.left - PADDING.right;
  const plotHeight = VIEW_HEIGHT - PADDING.top - PADDING.bottom;

  const allValues = series.flatMap((item) =>
    item.data
      .slice(0, labels.length)
      .filter((value) => Number.isFinite(value)),
  );

  let minValue = Math.min(0, ...allValues);
  let maxValue = Math.max(0, ...allValues);

  if (minValue === maxValue) {
    maxValue = 1;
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

  const getX = (value: number) =>
    PADDING.left + ((value - axisMin) / axisRange) * plotWidth;

  const getY = (value: number) =>
    PADDING.top + ((axisMax - value) / axisRange) * plotHeight;

  const groupSize =
    orientation === "vertical"
      ? plotWidth / labels.length
      : plotHeight / labels.length;

  const seriesCount = series.length;
  const availableBarSize = groupSize * 0.7;
  const barSize = Math.max(
    2,
    Math.min(48, availableBarSize / seriesCount),
  );
  const actualGroupSize = barSize * seriesCount;
  const baselineX = getX(0);
  const baselineY = getY(0);

  const renderedSeries = series.map((item, seriesIndex) => ({
    ...item,
    color:
      item.color ||
      DEFAULT_COLORS[seriesIndex % DEFAULT_COLORS.length],
  }));

  const hideTooltip = () => setActiveBar(null);

  return (
    <div className={chartClassName} style={style}>
      {(title || description) && (
        <div className="infinity-bar-chart__header">
          {title && (
            <h3 className="infinity-bar-chart__title">{title}</h3>
          )}
          {description && (
            <p className="infinity-bar-chart__description">
              {description}
            </p>
          )}
        </div>
      )}

      {showLegend && (
        <div
          className="infinity-bar-chart__legend"
          aria-label="Chart legend"
        >
          {renderedSeries.map((item) => (
            <div
              className="infinity-bar-chart__legend-item"
              key={item.id}
            >
              <span
                className="infinity-bar-chart__legend-marker"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      )}

      <div
        className="infinity-bar-chart__canvas"
        onMouseLeave={hideTooltip}
      >
        <svg
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          width="100%"
          height={height}
          role="img"
          aria-label={ariaLabel || title || "Bar chart"}
          preserveAspectRatio="xMidYMid meet"
        >
          {showGrid &&
            ticks.map((tick) => {
              if (orientation === "vertical") {
                const y = getY(tick);

                return (
                  <g key={tick}>
                    <line
                      className="infinity-bar-chart__grid-line"
                      x1={PADDING.left}
                      y1={y}
                      x2={VIEW_WIDTH - PADDING.right}
                      y2={y}
                    />
                    {showYAxisLabels && (
                      <text
                        className="infinity-bar-chart__axis-label"
                        x={PADDING.left - 12}
                        y={y + 4}
                        textAnchor="end"
                      >
                        {formatValue(tick)}
                      </text>
                    )}
                  </g>
                );
              }

              const x = getX(tick);

              return (
                <g key={tick}>
                  <line
                    className="infinity-bar-chart__grid-line"
                    x1={x}
                    y1={PADDING.top}
                    x2={x}
                    y2={VIEW_HEIGHT - PADDING.bottom}
                  />
                  {showXAxisLabels && (
                    <text
                      className="infinity-bar-chart__axis-label"
                      x={x}
                      y={VIEW_HEIGHT - PADDING.bottom + 22}
                      textAnchor="middle"
                    >
                      {formatValue(tick)}
                    </text>
                  )}
                </g>
              );
            })}

          {!showGrid &&
            (orientation === "vertical"
              ? showYAxisLabels
              : showXAxisLabels) &&
            ticks.map((tick) => {
              if (orientation === "vertical") {
                return (
                  <text
                    key={tick}
                    className="infinity-bar-chart__axis-label"
                    x={PADDING.left - 12}
                    y={getY(tick) + 4}
                    textAnchor="end"
                  >
                    {formatValue(tick)}
                  </text>
                );
              }

              return (
                <text
                  key={tick}
                  className="infinity-bar-chart__axis-label"
                  x={getX(tick)}
                  y={VIEW_HEIGHT - PADDING.bottom + 22}
                  textAnchor="middle"
                >
                  {formatValue(tick)}
                </text>
              );
            })}

          <line
            className="infinity-bar-chart__axis-line"
            x1={orientation === "vertical" ? PADDING.left : baselineX}
            y1={orientation === "vertical" ? baselineY : PADDING.top}
            x2={
              orientation === "vertical"
                ? VIEW_WIDTH - PADDING.right
                : baselineX
            }
            y2={
              orientation === "vertical"
                ? baselineY
                : VIEW_HEIGHT - PADDING.bottom
            }
          />

          {orientation === "vertical" && showXAxisLabels &&
            labels.map((label, index) => (
              <text
                className="infinity-bar-chart__axis-label"
                key={`${label}-${index}`}
                x={PADDING.left + groupSize * (index + 0.5)}
                y={VIEW_HEIGHT - PADDING.bottom + 24}
                textAnchor="middle"
              >
                {label}
              </text>
            ))}

          {orientation === "horizontal" && showYAxisLabels &&
            labels.map((label, index) => (
              <text
                className="infinity-bar-chart__axis-label"
                key={`${label}-${index}`}
                x={PADDING.left - 12}
                y={PADDING.top + groupSize * (index + 0.5) + 4}
                textAnchor="end"
              >
                {label}
              </text>
            ))}

          {renderedSeries.map((item, seriesIndex) => (
            <g key={item.id}>
              {item.data.slice(0, labels.length).map((value, index) => {
                if (!Number.isFinite(value)) return null;

                let x: number;
                let y: number;
                let width: number;
                let barHeight: number;
                let tooltipX: number;
                let tooltipY: number;

                if (orientation === "vertical") {
                  const groupStart =
                    PADDING.left + groupSize * index;
                  const barX =
                    groupStart +
                    (groupSize - actualGroupSize) / 2 +
                    seriesIndex * barSize;

                  const valueY = getY(value);

                  x = barX;
                  y = Math.min(valueY, baselineY);
                  width = barSize;
                  barHeight = Math.max(1, Math.abs(baselineY - valueY));
                  tooltipX = barX + barSize / 2;
                  tooltipY = valueY;
                } else {
                  const groupStart =
                    PADDING.top + groupSize * index;
                  const barY =
                    groupStart +
                    (groupSize - actualGroupSize) / 2 +
                    seriesIndex * barSize;

                  const valueX = getX(value);

                  x = Math.min(valueX, baselineX);
                  y = barY;
                  width = Math.max(1, Math.abs(valueX - baselineX));
                  barHeight = barSize;
                  tooltipX = valueX;
                  tooltipY = barY + barSize / 2;
                }

                const tooltip: ActiveBar = {
                  x: tooltipX,
                  y: tooltipY,
                  seriesName: item.name,
                  label: labels[index],
                  value,
                  color: item.color,
                };

                const isActive =
                  activeBar?.seriesName === item.name &&
                  activeBar?.label === labels[index] &&
                  activeBar?.value === value;

                return (
                  <g key={`${item.id}-${index}`}>
                    <rect
                      className="infinity-bar-chart__bar"
                      x={x}
                      y={y}
                      width={width}
                      height={barHeight}
                      rx={barRadius}
                      ry={barRadius}
                      fill={item.color}
                      tabIndex={0}
                      role="graphics-symbol"
                      aria-label={`${item.name}, ${labels[index]}: ${formatValue(
                        value,
                      )}`}
                      onMouseEnter={() => setActiveBar(tooltip)}
                      onMouseLeave={hideTooltip}
                      onFocus={() => setActiveBar(tooltip)}
                      onBlur={hideTooltip}
                    />

                    {showValues && (
                      <text
                        className="infinity-bar-chart__value-label"
                        x={
                          orientation === "vertical"
                            ? x + width / 2
                            : value >= 0
                              ? x + width + 7
                              : x - 7
                        }
                        y={
                          orientation === "vertical"
                            ? value >= 0
                              ? y - 7
                              : y + barHeight + 15
                            : y + barHeight / 2 + 4
                        }
                        textAnchor={
                          orientation === "vertical"
                            ? "middle"
                            : value >= 0
                              ? "start"
                              : "end"
                        }
                      >
                        {formatValue(value)}
                      </text>
                    )}

                    {isActive && (
                      <circle
                        cx={tooltipX}
                        cy={tooltipY}
                        r="0"
                        fill="transparent"
                      />
                    )}
                  </g>
                );
              })}
            </g>
          ))}
        </svg>

        {activeBar && (
          <ChartTooltip
            visible
            x={activeBar.x}
            y={activeBar.y}
            chartWidth={VIEW_WIDTH}
            chartHeight={VIEW_HEIGHT}
            title={activeBar.seriesName}
            label={activeBar.label}
            value={formatValue(activeBar.value)}
            color={activeBar.color}
          />
        )}
      </div>
    </div>
  );
}

export default BarChart;
