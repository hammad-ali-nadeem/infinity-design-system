
import {
  forwardRef,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./AspectRatio.css";

export type AspectRatioPreset =
  | "square"
  | "landscape"
  | "standard"
  | "wide"
  | "ultrawide"
  | "portrait";

export type AspectRatioValue = number | string | AspectRatioPreset;

export interface AspectRatioProps
  extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  ratio?: AspectRatioValue;
  overflow?: "visible" | "hidden" | "auto";
  children?: ReactNode;
}

const presetRatios: Record<AspectRatioPreset, string> = {
  square: "1 / 1",
  landscape: "3 / 2",
  standard: "4 / 3",
  wide: "16 / 9",
  ultrawide: "21 / 9",
  portrait: "9 / 16",
};

function resolveRatio(ratio: AspectRatioValue): string {
  if (typeof ratio === "number") {
    return String(ratio);
  }

  return presetRatios[ratio as AspectRatioPreset] ?? ratio;
}

export const AspectRatio = forwardRef<
  HTMLElement,
  AspectRatioProps
>(
  (
    {
      as: Component = "div",
      ratio = "wide",
      overflow = "hidden",
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const classes = [
      "infinity-aspect-ratio",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const aspectStyle = {
      ...style,
      aspectRatio: resolveRatio(ratio),
      overflow,
    } as CSSProperties;

    return (
      <Component
        {...props}
        ref={ref}
        className={classes}
        style={aspectStyle}
      >
        {children}
      </Component>
    );
  }
);

AspectRatio.displayName = "AspectRatio";

export default AspectRatio;
