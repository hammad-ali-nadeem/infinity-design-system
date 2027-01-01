
import type { CSSProperties, ReactNode } from "react";
import "./ChartTooltip.css";

export interface ChartTooltipProps {
  visible: boolean;
  x: number;
  y: number;
  chartWidth: number;
  chartHeight: number;
  title?: string;
  label?: string;
  value?: ReactNode;
  color?: string;
  className?: string;
}

export function ChartTooltip({
  visible,
  x,
  y,
  chartWidth,
  chartHeight,
  title,
  label,
  value,
  color,
  className = "",
}: ChartTooltipProps) {
  if (!visible) return null;

  const safeWidth = Math.max(chartWidth, 1);
  const safeHeight = Math.max(chartHeight, 1);

  // Keep the tooltip away from the left and right edges.
  const horizontalPadding = 100;
  const boundedX = Math.min(
    Math.max(x, horizontalPadding),
    Math.max(safeWidth - horizontalPadding, horizontalPadding),
  );

  const left = (boundedX / safeWidth) * 100;
  const top = (y / safeHeight) * 100;

  // Place the tooltip below points close to the top edge.
  const placement = y < 85 ? "bottom" : "top";

  const tooltipStyle: CSSProperties = {
    left: `${left}%`,
    top: `${top}%`,
  };

  return (
    <div
      className={[
        "infinity-chart-tooltip",
        `infinity-chart-tooltip--${placement}`,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={tooltipStyle}
      role="tooltip"
      aria-live="polite"
    >
      {color && (
        <span
          className="infinity-chart-tooltip__marker"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
      )}

      <div className="infinity-chart-tooltip__content">
        {title && (
          <div className="infinity-chart-tooltip__title">
            {title}
          </div>
        )}

        {label && (
          <div className="infinity-chart-tooltip__label">
            {label}
          </div>
        )}

        {value !== undefined && (
          <div className="infinity-chart-tooltip__value">
            {value}
          </div>
        )}
      </div>
    </div>
  );
}

export default ChartTooltip;
