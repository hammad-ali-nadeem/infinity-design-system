import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  leadingIcon,
  trailingIcon,
  disabled = false,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = [
    "infinity-button",
    `infinity-button--${variant}`,
    `infinity-button--${size}`,
    fullWidth ? "infinity-button--full-width" : "",
    loading ? "infinity-button--loading" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...props}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading && (
        <span
          className="infinity-button__spinner"
          aria-hidden="true"
        />
      )}

      {!loading && leadingIcon && (
        <span
          className="infinity-button__icon"
          aria-hidden="true"
        >
          {leadingIcon}
        </span>
      )}

      <span className="infinity-button__content">
        {children}
      </span>

      {!loading && trailingIcon && (
        <span
          className="infinity-button__icon"
          aria-hidden="true"
        >
          {trailingIcon}
        </span>
      )}
    </button>
  );
}