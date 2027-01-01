
import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./LoadingOverlay.css";

export type LoadingOverlaySize = "sm" | "md" | "lg";

export type LoadingOverlayBackdrop =
  | "light"
  | "dark"
  | "transparent";

export interface LoadingOverlayProps
  extends HTMLAttributes<HTMLDivElement> {
  isLoading?: boolean;
  label?: ReactNode;
  description?: ReactNode;
  size?: LoadingOverlaySize;
  backdrop?: LoadingOverlayBackdrop;
  blur?: boolean;
  fullScreen?: boolean;
}

export const LoadingOverlay = forwardRef<
  HTMLDivElement,
  LoadingOverlayProps
>(
  (
    {
      isLoading = true,
      label = "Loading...",
      description,
      size = "md",
      backdrop = "light",
      blur = false,
      fullScreen = false,
      children,
      className = "",
      ...rest
    },
    ref
  ) => {
    const classes = [
      "infinity-loading-overlay",
      `infinity-loading-overlay--${size}`,
      `infinity-loading-overlay--${backdrop}`,
      fullScreen && "infinity-loading-overlay--fullscreen",
      blur && "infinity-loading-overlay--blur",
      isLoading && "infinity-loading-overlay--active",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        {...rest}
        ref={ref}
        className={classes}
        aria-busy={isLoading}
      >
        {children}

        {isLoading && (
          <div
            className="infinity-loading-overlay__backdrop"
          >
            <div
              className="infinity-loading-overlay__content"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            >
              <span
                className="infinity-loading-overlay__spinner"
                aria-hidden="true"
              />

              {label && (
                <span className="infinity-loading-overlay__label">
                  {label}
                </span>
              )}

              {description && (
                <span className="infinity-loading-overlay__description">
                  {description}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }
);

LoadingOverlay.displayName = "LoadingOverlay";

export default LoadingOverlay;
