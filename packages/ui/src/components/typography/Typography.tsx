
import {
  forwardRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Typography.css";

/* =========================================
   Shared Types
========================================= */

export type TypographySize =
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl"
  | "3xl"
  | "4xl"
  | "5xl"
  | "6xl";

export type TypographyWeight =
  | "regular"
  | "medium"
  | "semibold"
  | "bold";

export type TypographyColor =
  | "default"
  | "secondary"
  | "muted"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info";

export type TypographyAlign =
  | "left"
  | "center"
  | "right";

export type TypographyTransform =
  | "none"
  | "uppercase"
  | "lowercase"
  | "capitalize";

interface BaseTypographyProps {
  size?: TypographySize;
  weight?: TypographyWeight;
  color?: TypographyColor;
  align?: TypographyAlign;
  transform?: TypographyTransform;
  truncate?: boolean;
  lineClamp?: number;
  italic?: boolean;
  underline?: boolean;
  className?: string;
  children?: ReactNode;
}

type TypographyHTMLAttributes<T> = Omit<
  HTMLAttributes<T>,
  "color"
>;

/* =========================================
   Shared Utilities
========================================= */

function getTypographyClasses(
  baseClass: string,
  props: BaseTypographyProps
): string {
  return [
    baseClass,
    props.size ? `${baseClass}--${props.size}` : "",
    props.weight ? `${baseClass}--weight-${props.weight}` : "",
    props.color ? `${baseClass}--color-${props.color}` : "",
    props.align ? `${baseClass}--align-${props.align}` : "",
    props.transform
      ? `${baseClass}--transform-${props.transform}`
      : "",
    props.truncate ? `${baseClass}--truncate` : "",
    props.italic ? `${baseClass}--italic` : "",
    props.underline ? `${baseClass}--underline` : "",
    props.lineClamp ? `${baseClass}--line-clamp` : "",
    props.className,
  ]
    .filter(Boolean)
    .join(" ");
}

function getTypographyStyle(
  style: CSSProperties | undefined,
  lineClamp?: number
): CSSProperties {
  return {
    ...style,
    ...(lineClamp
      ? {
          "--infinity-typography-line-clamp": lineClamp,
        }
      : {}),
  } as CSSProperties;
}

/* =========================================
   Text
========================================= */

export interface TextProps
  extends TypographyHTMLAttributes<HTMLSpanElement>,
    BaseTypographyProps {}

export const Text = forwardRef<HTMLSpanElement, TextProps>(
  (
    {
      size = "md",
      weight = "regular",
      color = "default",
      align,
      transform,
      truncate,
      lineClamp,
      italic,
      underline,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) => {
    const classes = getTypographyClasses("infinity-text", {
      size,
      weight,
      color,
      align,
      transform,
      truncate,
      lineClamp,
      italic,
      underline,
      className,
    });

    return (
      <span
        {...rest}
        ref={ref}
        className={classes}
        style={getTypographyStyle(style, lineClamp)}
      >
        {children}
      </span>
    );
  }
);

Text.displayName = "Text";

/* =========================================
   Heading
========================================= */

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingProps
  extends TypographyHTMLAttributes<HTMLHeadingElement>,
    BaseTypographyProps {
  level?: HeadingLevel;
}

export const Heading = forwardRef<
  HTMLHeadingElement,
  HeadingProps
>(
  (
    {
      level = 2,
      size,
      weight = "semibold",
      color = "default",
      align,
      transform,
      truncate,
      lineClamp,
      italic,
      underline,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) => {
    const Tag = `h${level}` as const;

    const defaultSizes: Record<HeadingLevel, TypographySize> = {
      1: "4xl",
      2: "3xl",
      3: "2xl",
      4: "xl",
      5: "lg",
      6: "md",
    };

    const classes = getTypographyClasses(
      "infinity-heading",
      {
        size: size ?? defaultSizes[level],
        weight,
        color,
        align,
        transform,
        truncate,
        lineClamp,
        italic,
        underline,
        className,
      }
    );

    return (
      <Tag
        {...rest}
        ref={ref}
        className={classes}
        style={getTypographyStyle(style, lineClamp)}
      >
        {children}
      </Tag>
    );
  }
);

Heading.displayName = "Heading";

/* =========================================
   Label
========================================= */

export interface LabelProps
  extends TypographyHTMLAttributes<HTMLLabelElement>,
    BaseTypographyProps {}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  (
    {
      size = "sm",
      weight = "medium",
      color = "default",
      align,
      transform,
      truncate,
      lineClamp,
      italic,
      underline,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) => {
    const classes = getTypographyClasses("infinity-label", {
      size,
      weight,
      color,
      align,
      transform,
      truncate,
      lineClamp,
      italic,
      underline,
      className,
    });

    return (
      <label
        {...rest}
        ref={ref}
        className={classes}
        style={getTypographyStyle(style, lineClamp)}
      >
        {children}
      </label>
    );
  }
);

Label.displayName = "Label";

/* =========================================
   Caption
========================================= */

export interface CaptionProps
  extends TypographyHTMLAttributes<HTMLElement>,
    BaseTypographyProps {}

export const Caption = forwardRef<HTMLElement, CaptionProps>(
  (
    {
      size = "xs",
      weight = "regular",
      color = "secondary",
      align,
      transform,
      truncate,
      lineClamp,
      italic,
      underline,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) => {
    const classes = getTypographyClasses(
      "infinity-caption",
      {
        size,
        weight,
        color,
        align,
        transform,
        truncate,
        lineClamp,
        italic,
        underline,
        className,
      }
    );

    return (
      <small
        {...rest}
        ref={ref}
        className={classes}
        style={getTypographyStyle(style, lineClamp)}
      >
        {children}
      </small>
    );
  }
);

Caption.displayName = "Caption";

/* =========================================
   Code
========================================= */

export interface CodeProps
  extends TypographyHTMLAttributes<HTMLElement>,
    BaseTypographyProps {
  block?: boolean;
}

export const Code = forwardRef<HTMLElement, CodeProps>(
  (
    {
      block = false,
      size = "sm",
      weight = "regular",
      color = "default",
      align,
      transform,
      truncate,
      lineClamp,
      italic,
      underline,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) => {
    const baseClass = block
      ? "infinity-code infinity-code--block"
      : "infinity-code";

    const classes = getTypographyClasses(baseClass, {
      size,
      weight,
      color,
      align,
      transform,
      truncate,
      lineClamp,
      italic,
      underline,
      className,
    });

    return (
      <code
        {...rest}
        ref={ref}
        className={classes}
        style={getTypographyStyle(style, lineClamp)}
      >
        {children}
      </code>
    );
  }
);

Code.displayName = "Code";

/* =========================================
   Blockquote
========================================= */

export interface BlockquoteProps
  extends TypographyHTMLAttributes<HTMLQuoteElement>,
    BaseTypographyProps {
  cite?: string;
}

export const Blockquote = forwardRef<
  HTMLQuoteElement,
  BlockquoteProps
>(
  (
    {
      size = "lg",
      weight = "regular",
      color = "secondary",
      align,
      transform,
      truncate,
      lineClamp,
      italic = true,
      underline,
      className = "",
      style,
      children,
      ...rest
    },
    ref
  ) => {
    const classes = getTypographyClasses(
      "infinity-blockquote",
      {
        size,
        weight,
        color,
        align,
        transform,
        truncate,
        lineClamp,
        italic,
        underline,
        className,
      }
    );

    return (
      <blockquote
        {...rest}
        ref={ref}
        className={classes}
        style={getTypographyStyle(style, lineClamp)}
      >
        {children}
      </blockquote>
    );
  }
);

Blockquote.displayName = "Blockquote";
