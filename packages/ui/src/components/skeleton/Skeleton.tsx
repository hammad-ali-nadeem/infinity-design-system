
import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
} from "react";

import "./Skeleton.css";

export type SkeletonVariant =
  | "text"
  | "circular"
  | "rectangular"
  | "rounded";

export type SkeletonAnimation = "pulse" | "wave" | "none";

export interface SkeletonProps
  extends HTMLAttributes<HTMLSpanElement> {
  variant?: SkeletonVariant;
  animation?: SkeletonAnimation;
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
}

export const Skeleton = forwardRef<HTMLSpanElement, SkeletonProps>(
  (
    {
      variant = "text",
      animation = "pulse",
      width,
      height,
      className = "",
      style,
      ...rest
    },
    ref
  ) => {
    const defaultDimensions: Record<
      SkeletonVariant,
      { width: CSSProperties["width"]; height: CSSProperties["height"] }
    > = {
      text: { width: "100%", height: "0.875em" },
      circular: { width: "2.5rem", height: "2.5rem" },
      rectangular: { width: "100%", height: "120px" },
      rounded: { width: "100%", height: "120px" },
    };

    const dimensions = defaultDimensions[variant];

    const classes = [
      "infinity-skeleton",
      `infinity-skeleton--${variant}`,
      `infinity-skeleton--${animation}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <span
        {...rest}
        ref={ref}
        aria-hidden="true"
        className={classes}
        style={{
          ...style,
          width: width ?? dimensions.width,
          height: height ?? dimensions.height,
        }}
      />
    );
  }
);

Skeleton.displayName = "Skeleton";
