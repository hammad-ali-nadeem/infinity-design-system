
import {
  forwardRef,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Grid.css";

export type GridColumns = number | "auto";

export type GridAlignment =
  | "start"
  | "center"
  | "end"
  | "stretch";

export type GridJustification =
  | "start"
  | "center"
  | "end"
  | "between"
  | "around"
  | "evenly";

export interface GridProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  columns?: GridColumns;
  rows?: number;
  gap?: number | string;
  rowGap?: number | string;
  columnGap?: number | string;
  minColumnWidth?: number | string;
  sm?: GridColumns;
  md?: GridColumns;
  lg?: GridColumns;
  xl?: GridColumns;
  alignItems?: GridAlignment;
  justifyItems?: GridAlignment;
  justifyContent?: GridJustification;
  autoFlow?: "row" | "column" | "dense" | "row dense" | "column dense";
  children?: ReactNode;
}

function toCssSize(value: number | string): string {
  return typeof value === "number" ? `${value}px` : value;
}

export const Grid = forwardRef<HTMLElement, GridProps>(
  (
    {
      as: Component = "div",
      columns = 1,
      rows,
      gap = 16,
      rowGap,
      columnGap,
      minColumnWidth = "220px",
      sm,
      md,
      lg,
      xl,
      alignItems = "stretch",
      justifyItems = "stretch",
      justifyContent = "start",
      autoFlow = "row",
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const classes = [
      "infinity-grid",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const gridStyle = {
      ...style,
      "--infinity-grid-columns": columns === "auto"
        ? `repeat(auto-fit, minmax(min(100%, ${toCssSize(minColumnWidth)}), 1fr))`
        : `repeat(${columns}, minmax(0, 1fr))`,
      "--infinity-grid-rows": rows ? `repeat(${rows}, minmax(0, auto))` : "none",
      "--infinity-grid-gap": toCssSize(gap),
      "--infinity-grid-row-gap": rowGap !== undefined
        ? toCssSize(rowGap)
        : "var(--infinity-grid-gap)",
      "--infinity-grid-column-gap": columnGap !== undefined
        ? toCssSize(columnGap)
        : "var(--infinity-grid-gap)",
      "--infinity-grid-align": alignItems,
      "--infinity-grid-justify-items": justifyItems,
      "--infinity-grid-justify-content": justifyContent,
      "--infinity-grid-auto-flow": autoFlow,
      "--infinity-grid-sm": sm === undefined
        ? undefined
        : sm === "auto"
          ? `repeat(auto-fit, minmax(min(100%, ${toCssSize(minColumnWidth)}), 1fr))`
          : `repeat(${sm}, minmax(0, 1fr))`,
      "--infinity-grid-md": md === undefined
        ? undefined
        : md === "auto"
          ? `repeat(auto-fit, minmax(min(100%, ${toCssSize(minColumnWidth)}), 1fr))`
          : `repeat(${md}, minmax(0, 1fr))`,
      "--infinity-grid-lg": lg === undefined
        ? undefined
        : lg === "auto"
          ? `repeat(auto-fit, minmax(min(100%, ${toCssSize(minColumnWidth)}), 1fr))`
          : `repeat(${lg}, minmax(0, 1fr))`,
      "--infinity-grid-xl": xl === undefined
        ? undefined
        : xl === "auto"
          ? `repeat(auto-fit, minmax(min(100%, ${toCssSize(minColumnWidth)}), 1fr))`
          : `repeat(${xl}, minmax(0, 1fr))`,
    } as CSSProperties;

    return (
      <Component
        {...props}
        ref={ref}
        className={classes}
        style={gridStyle}
      >
        {children}
      </Component>
    );
  }
);

Grid.displayName = "Grid";

export default Grid;
