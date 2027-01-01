
import {
  forwardRef,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Container.css";

export type ContainerSize =
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "fluid";

export interface ContainerProps
  extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  size?: ContainerSize;
  fluid?: boolean;
  padded?: boolean;
  maxWidth?: number | string;
  children?: ReactNode;
}

export const Container = forwardRef<HTMLElement, ContainerProps>(
  (
    {
      as: Component = "div",
      size = "xl",
      fluid = false,
      padded = true,
      maxWidth,
      className,
      style,
      children,
      ...props
    },
    ref
  ) => {
    const classes = [
      "infinity-container",
      `infinity-container--${size}`,
      fluid ? "infinity-container--fluid" : "",
      padded ? "infinity-container--padded" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const containerStyle = {
      ...style,
      ...(maxWidth !== undefined
        ? {
            "--infinity-container-max-width":
              typeof maxWidth === "number"
                ? `${maxWidth}px`
                : maxWidth,
          }
        : {}),
    } as React.CSSProperties;

    return (
      <Component
        {...props}
        ref={ref}
        className={classes}
        style={containerStyle}
      >
        {children}
      </Component>
    );
  }
);

Container.displayName = "Container";

export default Container;
