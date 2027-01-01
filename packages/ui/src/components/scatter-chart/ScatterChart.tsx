
import { useMemo, useState } from "react";
import { ChartTooltip } from "../chart-tooltip";
import "./ScatterChart.css";

export interface ScatterChartPoint {
  x: number;
  y: number;
  label?: string;
  size?: number;
}

export interface ScatterChartSeries {
  name: string;
  data: ScatterChartPoint[];
  color?: string;
}

export interface ScatterChartProps {
  series: ScatterChartSeries[];
  title?: string;
  description?: string;
  height?: number;
  showGrid?: boolean;
  showLegend?: boolean;
  showLines?: boolean;
  showPoints?: boolean;
  showAxisLabels?: boolean;
  xAxisLabel?: string;
  yAxisLabel?: string;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  pointSize?: number;
  emptyMessage?: string;
  className?: string;
}

interface RenderedPoint extends ScatterChartPoint {
  screenX: number;
  screenY: number;
  seriesName: string;
  color: string;
  seriesIndex: number;
  pointIndex: number;
}

const VIEW_WIDTH = 800;
const VIEW_HEIGHT = 340;

const PADDING = {
  top: 24,
  right: 24,
  bottom: 48,
  left: 64,
};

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

function getNiceStep(range: number, targetTicks = 5) {
  if (!Number.isFinite(range) || range <= 0) {
    return 1;
  }

  const roughStep = range / targetTicks;
  const magnitude = Math.pow(
    10,
    Math.floor(Math.log10(roughStep)),
  );

  const normalized = roughStep / magnitude;

  const niceValue =
    normalized <= 1
      ? 1
      : normalized <= 2
        ? 2
        : normalized <= 5
          ? 5
          : 10;

  return niceValue * magnitude;
}

function getAxisDomain(
  values: number[],
  minimum?: number,
  maximum?: number,
) {
  const validValues = values.filter(Number.isFinite);

  let min = minimum ?? Math.min(...validValues);
  let max = maximum ?? Math.max(...validValues);

  if (!Number.isFinite(min)) min = 0;
  if (!Number.isFinite(max)) max = 1;

  if (min === max) {
    const padding = Math.abs(min) * 0.1 || 1;

    if (minimum === undefined) min -= padding;
    if (maximum === undefined) max += padding;
  }

  const step = getNiceStep(max - min);
  const domainMin =
    minimum === undefined
      ? Math.floor(min / step) * step
      : min;

  const domainMax =
    maximum === undefined
      ? Math.ceil(max / step) * step
      : max;

  return {
    min: domainMin,
    max: domainMax,
    step: getNiceStep(domainMax - domainMin),
  };
}

function formatAxisValue(value: number) {
  return new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 2,
    notation: Math.abs(value) >= 10000 ? "compact" : "standard",
  }).format(value);
}

export function ScatterChart({
  series,
  title,
  description,
  height = 340,
  showGrid = true,
  showLegend = true,
  showLines = false,
  showPoints = true,
  showAxisLabels = true,
  xAxisLabel = "X Axis",
  yAxisLabel = "Y Axis",
  xMin,
  xMax,
  yMin,
  yMax,
  pointSize = 5,
  emptyMessage = "No chart data available.",
  className = "",
}: ScatterChartProps) {
  const [activePoint, setActivePoint] =
    useState<RenderedPoint | null>(null);

  const validSeries = useMemo(
    () =>
      series.map((item, index) => ({
        ...item,
        color:
          item.color ||
          DEFAULT_COLORS[index % DEFAULT_COLORS.length],
        data: item.data.filter(
          (point) =>
            Number.isFinite(point.x) &&
            Number.isFinite(point.y),
        ),
      })),
    [series],
  );

  const allPoints = useMemo(
    () => validSeries.flatMap((item) => item.data),
    [validSeries],
  );

  const hasData = allPoints.length > 0;

  const xDomain = useMemo(
    () =>
      getAxisDomain(
        allPoints.map((point) => point.x),
        xMin,
        xMax,
      ),
    [allPoints, xMin, xMax],
  );

  const yDomain = useMemo(
    () =>
      getAxisDomain(
        allPoints.map((point) => point.y),
        yMin,
        yMax,
      ),
    [allPoints, yMin, yMax],
  );

  const chartWidth = VIEW_WIDTH - PADDING.left - PADDING.right;
  const chartHeight = VIEW_HEIGHT - PADDING.top - PADDING.bottom;

  const getX = (value: number) =>
    PADDING.left +
    ((value - xDomain.min) / (xDomain.max - xDomain.min)) *
      chartWidth;

  const getY = (value: number) =>
    PADDING.top +
    chartHeight -
    ((value - yDomain.min) / (yDomain.max - yDomain.min)) *
      chartHeight;

  const xTicks = useMemo(() => {
    const ticks: number[] = [];

    const count = Math.min(
      100,
      Math.ceil((xDomain.max - xDomain.min) / xDomain.step),
    );

    for (let index = 0; index <= count; index++) {
      const value = xDomain.min + index * xDomain.step;

      if (value <= xDomain.max + xDomain.step * 0.0001) {
        ticks.push(value);
      }
    }

    return ticks;
  }, [xDomain]);

  const yTicks = useMemo(() => {
    const ticks: number[] = [];

    const count = Math.min(
      100,
      Math.ceil((yDomain.max - yDomain.min) / yDomain.step),
    );

    for (let index = 0; index <= count; index++) {
      const value = yDomain.min + index * yDomain.step;

      if (value <= yDomain.max + yDomain.step * 0.0001) {
        ticks.push(value);
      }
    }

    return ticks;
  }, [yDomain]);

  const renderedSeries = useMemo(
    () =>
      validSeries.map((item, seriesIndex) => {
        const points: RenderedPoint[] = item.data.map(
          (point, pointIndex) => ({
            ...point,
            screenX: getX(point.x),
            screenY: getY(point.y),
            seriesName: item.name,
            color: item.color,
            seriesIndex,
            pointIndex,
          }),
        );

        return {
          ...item,
          points,
          linePath: points
            .map(
              (point, index) =>
                `${index === 0 ? "M" : "L"} ${point.screenX} ${point.screenY}`,
            )
            .join(" "),
        };
      }),
    [validSeries, xDomain, yDomain],
  );

  const chartClassName = [
    "infinity-scatter-chart",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (!hasData) {
    return (
      <div className={chartClassName}>
        {(title || description) && (
          <div className="infinity-scatter-chart__header">
            {title && (
              <h3 className="infinity-scatter-chart__title">
                {title}
              </h3>
            )}

            {description && (
              <p className="infinity-scatter-chart__description">
                {description}
              </p>
            )}
          </div>
        )}

        <div
          className="infinity-scatter-chart__empty"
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
        <div className="infinity-scatter-chart__header">
          {title && (
            <h3 className="infinity-scatter-chart__title">
              {title}
            </h3>
          )}

          {description && (
            <p className="infinity-scatter-chart__description">
              {description}
            </p>
          )}
        </div>
      )}

      {showLegend && (
        <div className="infinity-scatter-chart__legend">
          {renderedSeries.map((item) => (
            <div
              className="infinity-scatter-chart__legend-item"
              key={item.name}
            >
              <span
                className="infinity-scatter-chart__legend-color"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      )}

      <div className="infinity-scatter-chart__canvas">
        <svg
          className="infinity-scatter-chart__svg"
          viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
          style={{ height }}
          role="img"
          aria-label={`Scatter chart with ${allPoints.length} data points.`}
        >
          {showGrid && (
            <g className="infinity-scatter-chart__grid">
              {xTicks.map((tick) => (
                <line
                  key={`x-${tick}`}
                  x1={getX(tick)}
                  y1={PADDING.top}
                  x2={getX(tick)}
                  y2={PADDING.top + chartHeight}
                />
              ))}

              {yTicks.map((tick) => (
                <line
                  key={`y-${tick}`}
                  x1={PADDING.left}
                  y1={getY(tick)}
                  x2={PADDING.left + chartWidth}
                  y2={getY(tick)}
                />
              ))}
            </g>
          )}

          <g className="infinity-scatter-chart__axes">
            <line
              x1={PADDING.left}
              y1={PADDING.top + chartHeight}
              x2={PADDING.left + chartWidth}
              y2={PADDING.top + chartHeight}
            />

            <line
              x1={PADDING.left}
              y1={PADDING.top}
              x2={PADDING.left}
              y2={PADDING.top + chartHeight}
            />
          </g>

          <g className="infinity-scatter-chart__axis-ticks">
            {xTicks.map((tick) => (
              <text
                key={`x-label-${tick}`}
                x={getX(tick)}
                y={PADDING.top + chartHeight + 22}
                textAnchor="middle"
              >
                {formatAxisValue(tick)}
              </text>
            ))}

            {yTicks.map((tick) => (
              <text
                key={`y-label-${tick}`}
                x={PADDING.left - 12}
                y={getY(tick) + 4}
                textAnchor="end"
              >
                {formatAxisValue(tick)}
              </text>
            ))}
          </g>

          {showLines &&
            renderedSeries.map((item) => (
              <path
                key={`line-${item.name}`}
                d={item.linePath}
                fill="none"
                stroke={item.color}
                strokeWidth={2}
                strokeLinejoin="round"
                strokeLinecap="round"
                className="infinity-scatter-chart__line"
              />
            ))}

          {showPoints &&
            renderedSeries.map((item) =>
              item.points.map((point) => {
                const radius = Math.max(
                  2,
                  point.size ?? pointSize,
                );

                const isActive =
                  activePoint?.seriesIndex === point.seriesIndex &&
                  activePoint?.pointIndex === point.pointIndex;

                return (
                  <circle
                    key={`${item.name}-${point.pointIndex}`}
                    cx={point.screenX}
                    cy={point.screenY}
                    r={isActive ? radius + 2 : radius}
                    fill={point.color}
                    className={[
                      "infinity-scatter-chart__point",
                      isActive
                        ? "infinity-scatter-chart__point--active"
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    tabIndex={0}
                    role="graphics-symbol"
                    aria-label={`${point.seriesName}: ${point.label || `Point ${point.pointIndex + 1}`}, X ${point.x}, Y ${point.y}`}
                    onMouseEnter={() => setActivePoint(point)}
                    onMouseLeave={() => setActivePoint(null)}
                    onFocus={() => setActivePoint(point)}
                    onBlur={() => setActivePoint(null)}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") {
                        setActivePoint(null);
                        (
                          event.currentTarget as SVGCircleElement
                        ).blur();
                      }
                    }}
                  />
                );
              }),
            )}
        </svg>

        {activePoint && showPoints && (
          <ChartTooltip
            visible
            x={
              (activePoint.screenX / VIEW_WIDTH) * 100
            }
            y={
              (activePoint.screenY / VIEW_HEIGHT) * 100
            }
            chartWidth={VIEW_WIDTH}
            chartHeight={VIEW_HEIGHT}
            title={activePoint.seriesName}
            label={
              activePoint.label ||
              `Point ${activePoint.pointIndex + 1}`
            }
            value={`X: ${formatAxisValue(activePoint.x)}, Y: ${formatAxisValue(activePoint.y)}`}
            color={activePoint.color}
          />
        )}
      </div>

      {showAxisLabels && (
        <div className="infinity-scatter-chart__axis-labels">
          <span>{xAxisLabel}</span>
          <span>{yAxisLabel}</span>
        </div>
      )}
    </div>
  );
}
