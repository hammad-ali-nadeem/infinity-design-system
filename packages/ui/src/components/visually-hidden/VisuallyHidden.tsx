import {
  createElement,
  forwardRef,
  type ElementType,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./VisuallyHidden.css";

export interface VisuallyHiddenProps
  extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: ElementType;
  focusable?: boolean;
  htmlFor?: string;
}

export const VisuallyHidden = forwardRef<
  HTMLElement,
  VisuallyHiddenProps
>(
  (
    {
      children,
      as = "span",
      focusable = false,
      className,
      ...props
    },
    ref,
  ) => {
    const classes = [
      "infinity-visually-hidden",
      focusable ? "infinity-visually-hidden--focusable" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    return createElement(
      as,
      {
        ...props,
        ref,
        className: classes,
        "data-focusable": focusable ? "true" : undefined,
      },
      children,
    );
  },
);

VisuallyHidden.displayName = "VisuallyHidden";