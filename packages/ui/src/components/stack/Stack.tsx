
import {
  Children,
  cloneElement,
  forwardRef,
  isValidElement,
  type CSSProperties,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Stack.css";

export type StackDirection = "row" | "column";

export type StackAlignment =
  | "start"
  | "center"
  | "end"
  | "stretch"
  | "baseline";

export type StackJustification =
  | "start"
  | "center"
  | "end"
  | "between"
  | "around"
  | "evenly";

export type StackDivider = ReactNode;

export interface StackProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  direction?: StackDirection;
  gap?: number | string;
  align?: StackAlignment;
  justify?: StackJustification;
  wrap?: boolean;
  reverse?: boolean;
  divider?: StackDivider;
  responsiveDirection?: Partial<
    Record<"sm" | "md" | "lg" | "xl", StackDirection>
  >;
  children?: ReactNode;
}

function toCssSize(value: number | string): string {
  return typeof value === "number" ? `${value * 4}px` : value;
}

export const Stack = forwardRef<HTMLElement, StackProps>(
  (
    {
      as: Component = "div",
      direction = "column",
      gap = 4,
      align = "stretch",
      justify = "start",
      wrap = false,
      reverse = false,
      divider,
      responsiveDirection,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const classes = [
      "infinity-stack",
      reverse ? "infinity-stack--reverse" : "",
      wrap ? "infinity-stack--wrap" : "",
      divider !== undefined ? "infinity-stack--divided" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const justifyValue =
      justify === "between"
        ? "space-between"
        : justify === "around"
          ? "space-around"
          : justify === "evenly"
            ? "space-evenly"
            : justify === "start"
              ? "flex-start"
              : justify === "end"
                ? "flex-end"
                : justify;

    const stackStyle = {
      ...style,
      "--infinity-stack-direction": direction,
      "--infinity-stack-gap": toCssSize(gap),
      "--infinity-stack-align": align,
      "--infinity-stack-justify": justifyValue,
      "--infinity-stack-sm": responsiveDirection?.sm,
      "--infinity-stack-md": responsiveDirection?.md,
      "--infinity-stack-lg": responsiveDirection?.lg,
      "--infinity-stack-xl": responsiveDirection?.xl,
    } as CSSProperties;

    const childArray = Children.toArray(children);

    const content =
      divider === undefined
        ? children
        : childArray.flatMap((child, index) => {
            const items: ReactNode[] = [child];

            if (index < childArray.length - 1) {
              items.push(
                isValidElement(divider)
                  ? cloneElement(divider, {
                      key: `divider-${index}`,
                    })
                  : (
                      <span
                        key={`divider-${index}`}
                        className="infinity-stack__divider"
                        aria-hidden="true"
                      >
                        {divider}
                      </span>
                    )
              );
            }

            return items;
          });

    return (
      <Component
        {...props}
        ref={ref}
        className={classes}
        style={stackStyle}
      >
        {content}
      </Component>
    );
  }
);

Stack.displayName = "Stack";

export default Stack;
