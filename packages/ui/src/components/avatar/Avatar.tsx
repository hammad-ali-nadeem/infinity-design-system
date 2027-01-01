
import {
  forwardRef,
  useState,
  useEffect,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./Avatar.css";

export type AvatarSize =
  | "xs"
  | "sm"
  | "md"
  | "lg"
  | "xl"
  | "2xl";

export type AvatarShape = "circle" | "square";

export type AvatarStatus =
  | "online"
  | "offline"
  | "away"
  | "busy";

export interface AvatarProps
  extends HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  name?: string;
  initials?: string;
  fallback?: ReactNode;
  size?: AvatarSize;
  shape?: AvatarShape;
  status?: AvatarStatus;
  showStatus?: boolean;
}

export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(
  (
    {
      src,
      alt,
      name,
      initials,
      fallback,
      size = "md",
      shape = "circle",
      status,
      showStatus = false,
      className = "",
      ...rest
    },
    ref
  ) => {
    const [imageFailed, setImageFailed] = useState(false);

    useEffect(() => {
      setImageFailed(false);
    }, [src]);

    const getInitials = () => {
      if (initials) return initials.slice(0, 2).toUpperCase();

      if (!name) return "?";

      return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join("")
        .toUpperCase();
    };

    const classes = [
      "infinity-avatar",
      `infinity-avatar--${size}`,
      `infinity-avatar--${shape}`,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const accessibleName = alt || name || "User avatar";

    return (
      <span
        {...rest}
        ref={ref}
        className={classes}
        role="img"
        aria-label={accessibleName}
      >
        {src && !imageFailed ? (
          <img
            className="infinity-avatar__image"
            src={src}
            alt=""
            onError={() => setImageFailed(true)}
          />
        ) : fallback ? (
          <span className="infinity-avatar__fallback">
            {fallback}
          </span>
        ) : (
          <span className="infinity-avatar__initials">
            {getInitials()}
          </span>
        )}

        {showStatus && status && (
          <span
            className={[
              "infinity-avatar__status",
              `infinity-avatar__status--${status}`,
            ].join(" ")}
            aria-hidden="true"
          />
        )}
      </span>
    );
  }
);

Avatar.displayName = "Avatar";
