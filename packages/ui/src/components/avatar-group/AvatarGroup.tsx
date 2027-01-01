
import {
  forwardRef,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import { Avatar } from "../avatar";

import "./AvatarGroup.css";

export type AvatarGroupSize = "xs" | "sm" | "md" | "lg";

export interface AvatarGroupProps
  extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  max?: number;
  size?: AvatarGroupSize;
  spacing?: number;
  label?: string;
}

export const AvatarGroup = forwardRef<
  HTMLDivElement,
  AvatarGroupProps
>(
  (
    {
      children,
      max,
      size = "md",
      spacing = 8,
      label = "Avatar group",
      className = "",
      ...rest
    },
    ref
  ) => {
    const avatars = Array.isArray(children)
      ? children
      : [children];

    const visibleAvatars =
      max !== undefined
        ? avatars.slice(0, max)
        : avatars;

    const remainingCount =
      max !== undefined
        ? Math.max(0, avatars.length - max)
        : 0;

    const classes = [
      "infinity-avatar-group",
      `infinity-avatar-group--${size}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div
        {...rest}
        ref={ref}
        className={classes}
        role="group"
        aria-label={label}
        style={{
          ...rest.style,
          "--avatar-group-spacing": `${spacing}px`,
        } as React.CSSProperties}
      >
        {visibleAvatars.map((avatar, index) => (
          <span
            className="infinity-avatar-group__item"
            key={index}
            style={{ zIndex: visibleAvatars.length - index }}
          >
            {avatar}
          </span>
        ))}

        {remainingCount > 0 && (
          <span
            className="infinity-avatar-group__overflow"
            aria-label={`${remainingCount} more users`}
          >
            +{remainingCount}
          </span>
        )}
      </div>
    );
  }
);

AvatarGroup.displayName = "AvatarGroup";
