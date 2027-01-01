
import {
  forwardRef,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Flex.css";

export type FlexDirection =
  | "row"
  | "row-reverse"
  | "column"
  | "column-reverse";

export type FlexAlignment =
  | "start"
  | "center"
  | "end"
  | "stretch"
  | "baseline";

export type FlexJustification =
  | "start"
  | "center"
  | "end"
  | "between"
  | "around"
  | "evenly";

export interface FlexProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  direction?: FlexDirection;
  wrap?: boolean | "reverse";
  inline?: boolean;
  gap?: number | string;
  rowGap?: number | string;
  columnGap?: number | string;
  align?: FlexAlignment;
  justify?: FlexJustification;
  responsiveDirection?: Partial<
    Record<"sm" | "md" | "lg" | "xl", FlexDirection>
  >;
  children?: ReactNode;
}

export interface FlexItemProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  grow?: number;
  shrink?: number;
  basis?: number | string;
  alignSelf?: FlexAlignment | "auto";
  order?: number;
  children?: ReactNode;
}

function toCssSize(value: number | string): string {
  return typeof value === "number" ? `${value * 4}px` : value;
}

function getAlignment(value: FlexAlignment): string {
  const alignmentMap: Record<FlexAlignment, string> = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    stretch: "stretch",
    baseline: "baseline",
  };

  return alignmentMap[value];
}

function getJustification(value: FlexJustification): string {
  const justificationMap: Record<FlexJustification, string> = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    between: "space-between",
    around: "space-around",
    evenly: "space-evenly",
  };

  return justificationMap[value];
}

export const Flex = forwardRef<HTMLElement, FlexProps>(
  (
    {
      as: Component = "div",
      direction = "row",
      wrap = false,
      inline = false,
      gap = 4,
      rowGap,
      columnGap,
      align = "stretch",
      justify = "start",
      responsiveDirection,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const classes = [
      "infinity-flex",
      inline ? "infinity-flex--inline" : "",
      wrap === true ? "infinity-flex--wrap" : "",
      wrap === "reverse" ? "infinity-flex--wrap-reverse" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const flexStyle = {
      ...style,
      "--infinity-flex-direction": direction,
      "--infinity-flex-gap": toCssSize(gap),
      "--infinity-flex-row-gap":
        rowGap !== undefined ? toCssSize(rowGap) : undefined,
      "--infinity-flex-column-gap":
        columnGap !== undefined ? toCssSize(columnGap) : undefined,
      "--infinity-flex-align": getAlignment(align),
      "--infinity-flex-justify": getJustification(justify),
      "--infinity-flex-sm": responsiveDirection?.sm,
      "--infinity-flex-md": responsiveDirection?.md,
      "--infinity-flex-lg": responsiveDirection?.lg,
      "--infinity-flex-xl": responsiveDirection?.xl,
    } as CSSProperties;

    return (
      <Component
        {...props}
        ref={ref}
        className={classes}
        style={flexStyle}
      >
        {children}
      </Component>
    );
  }
);

Flex.displayName = "Flex";

export const FlexItem = forwardRef<HTMLElement, FlexItemProps>(
  (
    {
      as: Component = "div",
      grow,
      shrink,
      basis,
      alignSelf = "auto",
      order,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const itemStyle = {
      ...style,
      ...(grow !== undefined ? { flexGrow: grow } : {}),
      ...(shrink !== undefined ? { flexShrink: shrink } : {}),
      ...(basis !== undefined
        ? {
            flexBasis:
              typeof basis === "number" ? `${basis}px` : basis,
          }
        : {}),
      alignSelf:
        alignSelf === "auto"
          ? undefined
          : getAlignment(alignSelf),
      ...(order !== undefined ? { order } : {}),
    } as CSSProperties;

    return (
      <Component
        {...props}
        ref={ref}
        className={["infinity-flex-item", className ?? ""]
          .filter(Boolean)
          .join(" ")}
        style={itemStyle}
      >
        {children}
      </Component>
    );
  }
);

FlexItem.displayName = "FlexItem";

export default Flex;
