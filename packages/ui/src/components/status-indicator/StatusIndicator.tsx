
import type { HTMLAttributes, ReactNode } from "react";

import "./StatusIndicator.css";

export type StatusIndicatorStatus =
  | "online"
  | "offline"
  | "away"
  | "busy"
  | "pending"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "processing";

export type StatusIndicatorSize = "sm" | "md" | "lg";

export type StatusIndicatorVariant = "dot" | "pill";

export interface StatusIndicatorProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  status: StatusIndicatorStatus;
  label?: ReactNode;
  showLabel?: boolean;
  size?: StatusIndicatorSize;
  variant?: StatusIndicatorVariant;
  pulse?: boolean;
  icon?: ReactNode;
}

const defaultLabels: Record<StatusIndicatorStatus, string> = {
  online: "Online",
  offline: "Offline",
  away: "Away",
  busy: "Busy",
  pending: "Pending",
  success: "Success",
  warning: "Warning",
  error: "Error",
  info: "Information",
  processing: "Processing",
};

export function StatusIndicator({
  status,
  label,
  showLabel = true,
  size = "md",
  variant = "dot",
  pulse,
  icon,
  className,
  "aria-label": ariaLabel,
  ...props
}: StatusIndicatorProps) {
  const resolvedLabel = label ?? defaultLabels[status];
  const shouldPulse = pulse ?? status === "processing";

  const classes = [
    "infinity-status-indicator",
    `infinity-status-indicator--${status}`,
    `infinity-status-indicator--${size}`,
    `infinity-status-indicator--${variant}`,
    shouldPulse && "infinity-status-indicator--pulse",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      {...props}
      className={classes}
      role="status"
      aria-label={ariaLabel ?? String(resolvedLabel)}
    >
      {icon ? (
        <span className="infinity-status-indicator__icon" aria-hidden="true">
          {icon}
        </span>
      ) : (
        <span
          className="infinity-status-indicator__dot"
          aria-hidden="true"
        />
      )}

      {showLabel && (
        <span className="infinity-status-indicator__label">
          {resolvedLabel}
        </span>
      )}
    </span>
  );
}

export default StatusIndicator;
