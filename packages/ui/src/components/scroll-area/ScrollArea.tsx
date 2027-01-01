import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
} from "react";

import "./ScrollArea.css";

export type ScrollAreaOrientation =
  | "vertical"
  | "horizontal"
  | "both";

export type ScrollAreaScrollbar =
  | "auto"
  | "thin"
  | "hidden"
  | "custom";

export interface ScrollAreaProps
  extends HTMLAttributes<HTMLDivElement> {
  orientation?: ScrollAreaOrientation;
  scrollbar?: ScrollAreaScrollbar;
  maxHeight?: number | string;
  maxWidth?: number | string;
  smooth?: boolean;
}

export const ScrollArea = forwardRef<
  HTMLDivElement,
  ScrollAreaProps
>(
  (
    {
      orientation = "vertical",
      scrollbar = "custom",
      maxHeight,
      maxWidth,
      smooth = false,
      className,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const classes = [
      "infinity-scroll-area",
      `infinity-scroll-area--${orientation}`,
      `infinity-scroll-area--scrollbar-${scrollbar}`,
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const mergedStyle: CSSProperties = {
      ...style,
      maxHeight,
      maxWidth,
      scrollBehavior: smooth ? "smooth" : style?.scrollBehavior,
    };

    return (
      <div
        {...props}
        ref={ref}
        className={classes}
        style={mergedStyle}
        data-orientation={orientation}
        data-scrollbar={scrollbar}
      >
        {children}
      </div>
    );
  },
);

ScrollArea.displayName = "ScrollArea";