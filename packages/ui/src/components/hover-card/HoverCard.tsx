
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type HTMLAttributes,
  type ReactNode,
} from "react";

import "./HoverCard.css";

export type HoverCardPlacement =
  | "top"
  | "bottom"
  | "left"
  | "right";

export interface HoverCardProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "content"> {
  trigger: ReactNode;
  content: ReactNode;
  placement?: HoverCardPlacement;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  openDelay?: number;
  closeDelay?: number;
  disabled?: boolean;
  ariaLabel?: string;
  contentClassName?: string;
}

export function HoverCard({
  trigger,
  content,
  placement = "bottom",
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  openDelay = 500,
  closeDelay = 150,
  disabled = false,
  ariaLabel,
  contentClassName,
  className,
  ...rest
}: HoverCardProps) {
  const generatedId = useId();
  const contentId = `${generatedId}-content`;

  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const open =
    controlledOpen !== undefined
      ? controlledOpen
      : internalOpen;

  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const rootRef = useRef<HTMLDivElement>(null);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }

    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (controlledOpen === undefined) {
        setInternalOpen(nextOpen);
      }

      onOpenChange?.(nextOpen);
    },
    [controlledOpen, onOpenChange]
  );

  const scheduleOpen = useCallback(() => {
    if (disabled) {
      return;
    }

    clearTimers();

    openTimerRef.current = setTimeout(() => {
      setOpen(true);
      openTimerRef.current = null;
    }, Math.max(0, openDelay));
  }, [clearTimers, disabled, openDelay, setOpen]);

  const scheduleClose = useCallback(() => {
    clearTimers();

    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
      closeTimerRef.current = null;
    }, Math.max(0, closeDelay));
  }, [clearTimers, closeDelay, setOpen]);

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    const nextTarget = event.relatedTarget;

    if (
      nextTarget instanceof Node &&
      rootRef.current?.contains(nextTarget)
    ) {
      return;
    }

    scheduleClose();
  };

  useEffect(() => {
    if (disabled) {
      clearTimers();
      setOpen(false);
    }
  }, [disabled, clearTimers, setOpen]);

  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  return (
    <div
      {...rest}
      ref={rootRef}
      className={[
        "ds-hover-card",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-open={open ? "true" : "false"}
      data-placement={placement}
      onMouseEnter={scheduleOpen}
      onMouseLeave={scheduleClose}
      onFocusCapture={scheduleOpen}
      onBlurCapture={handleBlur}
    >
      <div
        className="ds-hover-card__trigger"
        tabIndex={disabled ? undefined : 0}
        aria-expanded={open}
        aria-controls={contentId}
        aria-haspopup="true"
      >
        {trigger}
      </div>

      {open && !disabled && (
        <div
          id={contentId}
          className={[
            "ds-hover-card__content",
            contentClassName,
          ]
            .filter(Boolean)
            .join(" ")}
          role="region"
          aria-label={ariaLabel}
          onMouseEnter={clearTimers}
          onMouseLeave={scheduleClose}
        >
          {content}
        </div>
      )}
    </div>
  );
}

export default HoverCard;
