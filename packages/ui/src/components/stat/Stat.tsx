
import type {
  CSSProperties,
  HTMLAttributes,
  ReactNode,
} from "react";

import "./Stat.css";

export type StatSize = "sm" | "md" | "lg";
export type StatVariant = "default" | "bordered" | "card";
export type StatTrend = "up" | "down" | "neutral";

export interface StatProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "prefix"> {
  title: ReactNode;
  value: ReactNode;
  description?: ReactNode;
  prefix?: ReactNode;
  suffix?: ReactNode;
  icon?: ReactNode;
  trend?: StatTrend;
  trendValue?: ReactNode;
  trendLabel?: ReactNode;
  size?: StatSize;
  variant?: StatVariant;
  loading?: boolean;
  valueColor?: string;
  formatter?: (value: ReactNode) => ReactNode;
  footer?: ReactNode;
}

export function Stat({
  title,
  value,
  description,
  prefix,
  suffix,
  icon,
  trend,
  trendValue,
  trendLabel,
  size = "md",
  variant = "default",
  loading = false,
  valueColor,
  formatter,
  footer,
  className,
  style,
  ...props
}: StatProps) {
  const rootClasses = [
    "infinity-stat",
    `infinity-stat--${size}`,
    `infinity-stat--${variant}`,
    trend ? `infinity-stat--trend-${trend}` : "",
    loading ? "infinity-stat--loading" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const rootStyle: CSSProperties = {
    ...style,
    ...(valueColor
      ? { "--infinity-stat-value-color": valueColor }
      : {}),
  } as CSSProperties;

  const formattedValue = formatter
    ? formatter(value)
    : value;

  return (
    <div
      className={rootClasses}
      style={rootStyle}
      aria-busy={loading || undefined}
      {...props}
    >
      <div className="infinity-stat__header">
        <div className="infinity-stat__title">
          {title}
        </div>

        {icon !== undefined && (
          <div className="infinity-stat__icon">
            {icon}
          </div>
        )}
      </div>

      {loading ? (
        <div className="infinity-stat__loading">
          <span className="infinity-stat__skeleton-value" />
          <span className="infinity-stat__skeleton-description" />
        </div>
      ) : (
        <>
          <div className="infinity-stat__value">
            {prefix !== undefined && (
              <span className="infinity-stat__prefix">
                {prefix}
              </span>
            )}

            <span className="infinity-stat__number">
              {formattedValue}
            </span>

            {suffix !== undefined && (
              <span className="infinity-stat__suffix">
                {suffix}
              </span>
            )}
          </div>

          {(description !== undefined || trendValue !== undefined) && (
            <div className="infinity-stat__details">
              {trendValue !== undefined && (
                <span className="infinity-stat__trend">
                  {trend === "up" && (
                    <span aria-hidden="true">↑</span>
                  )}

                  {trend === "down" && (
                    <span aria-hidden="true">↓</span>
                  )}

                  {trend === "neutral" && (
                    <span aria-hidden="true">→</span>
                  )}

                  <span>{trendValue}</span>
                </span>
              )}

              {trendLabel !== undefined && (
                <span className="infinity-stat__trend-label">
                  {trendLabel}
                </span>
              )}

              {description !== undefined && (
                <span className="infinity-stat__description">
                  {description}
                </span>
              )}
            </div>
          )}

          {footer !== undefined && (
            <div className="infinity-stat__footer">
              {footer}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Stat;
