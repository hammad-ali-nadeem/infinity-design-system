
import {
  cloneElement,
  forwardRef,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type HTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from "react";

import "./Tooltip.css";

export type TooltipPlacement =
  | "top"
  | "bottom"
  | "left"
  | "right";

type TooltipChildProps = {
  "aria-describedby"?: string;
  onMouseEnter?: (event: MouseEvent<HTMLElement>) => void;
  onMouseLeave?: (event: MouseEvent<HTMLElement>) => void;
  onFocus?: (event: FocusEvent<HTMLElement>) => void;
  onBlur?: (event: FocusEvent<HTMLElement>) => void;
};

export interface TooltipProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "content"> {
  content: ReactNode;
  children: ReactElement<TooltipChildProps>;
  placement?: TooltipPlacement;
  delay?: number;
  disabled?: boolean;
  showArrow?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export const Tooltip = forwardRef<HTMLSpanElement, TooltipProps>(
  (
    {
      content,
      children,
      placement = "top",
      delay = 400,
      disabled = false,
      showArrow = true,
      open,
      defaultOpen = false,
      onOpenChange,
      className = "",
      ...rest
    },
    ref
  ) => {
    const tooltipId = useId();

    const [internalOpen, setInternalOpen] = useState(defaultOpen);

    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;

    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(
      null
    );
useEffect(() => {
  return () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
    }
  };
}, []);
    const updateOpen = (nextOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(nextOpen);
      }

      onOpenChange?.(nextOpen);
    };

    const clearTimer = () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    const handleOpen = () => {
      if (disabled) return;

      clearTimer();

      if (delay <= 0) {
        updateOpen(true);
        return;
      }

      timerRef.current = setTimeout(() => {
        updateOpen(true);
        timerRef.current = null;
      }, delay);
    };

    const handleClose = () => {
      clearTimer();
      updateOpen(false);
    };

    const childProps = children.props;

    const child = isValidElement<TooltipChildProps>(children)
      ? cloneElement(children, {
          "aria-describedby": isOpen
            ? [childProps["aria-describedby"], tooltipId]
                .filter(Boolean)
                .join(" ")
            : childProps["aria-describedby"],

          onMouseEnter: (event: MouseEvent<HTMLElement>) => {
            childProps.onMouseEnter?.(event);
            handleOpen();
          },

          onMouseLeave: (event: MouseEvent<HTMLElement>) => {
            childProps.onMouseLeave?.(event);
            handleClose();
          },

          onFocus: (event: FocusEvent<HTMLElement>) => {
            childProps.onFocus?.(event);
            handleOpen();
          },

          onBlur: (event: FocusEvent<HTMLElement>) => {
            childProps.onBlur?.(event);
            handleClose();
          },
        })
      : children;

    const classes = [
      "infinity-tooltip",
      `infinity-tooltip--${placement}`,
      isOpen && !disabled
        ? "infinity-tooltip--visible"
        : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <span
        {...rest}
        ref={ref}
        className={classes}
        onKeyDown={(event) => {
          rest.onKeyDown?.(event);

          if (event.key === "Escape") {
            handleClose();
          }
        }}
      >
        {child}

        {!disabled && (
          <span
            id={tooltipId}
            className="infinity-tooltip__content"
            role="tooltip"
            aria-hidden={!isOpen}
          >
            {content}

            {showArrow && (
              <span
                className="infinity-tooltip__arrow"
                aria-hidden="true"
              />
            )}
          </span>
        )}
      </span>
    );
  }
);

Tooltip.displayName = "Tooltip";
