
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";

import "./Popover.css";

export type PopoverPlacement =
  | "top"
  | "bottom"
  | "left"
  | "right";

export type PopoverAlign = "start" | "center" | "end";

export interface PopoverProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  trigger: ReactNode;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: PopoverPlacement;
  align?: PopoverAlign;
  offset?: number;
  closeOnOutsideClick?: boolean;
  closeOnEscape?: boolean;
  matchTriggerWidth?: boolean;
  showArrow?: boolean;
  triggerClassName?: string;
  contentClassName?: string;
}

interface PopoverPosition {
  top: number;
  left: number;
  width?: number;
  actualPlacement: PopoverPlacement;
}

const VIEWPORT_PADDING = 8;

export function Popover({
  trigger,
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  placement = "bottom",
  align = "center",
  offset = 8,
  closeOnOutsideClick = true,
  closeOnEscape = true,
  matchTriggerWidth = false,
  showArrow = false,
  triggerClassName,
  contentClassName,
  className,
  ...rest
}: PopoverProps) {
  const generatedId = useId();
  const contentId = `${generatedId}-content`;

  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [mounted, setMounted] = useState(false);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const [position, setPosition] = useState<PopoverPosition | null>(null);

  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : internalOpen;

  const setOpen = useCallback(
    (nextOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(nextOpen);
      }

      onOpenChange?.(nextOpen);
    },
    [isControlled, onOpenChange]
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const updatePosition = useCallback(() => {
    const triggerElement = triggerRef.current;
    const contentElement = contentRef.current;

    if (!triggerElement || !contentElement) {
      return;
    }

    const triggerRect = triggerElement.getBoundingClientRect();
    const contentRect = contentElement.getBoundingClientRect();

    const contentWidth = matchTriggerWidth
      ? triggerRect.width
      : contentRect.width;

    const contentHeight = contentRect.height;

    let actualPlacement = placement;

    const availableSpace = {
      top: triggerRect.top,
      bottom: window.innerHeight - triggerRect.bottom,
      left: triggerRect.left,
      right: window.innerWidth - triggerRect.right,
    };

    const requiredSpace = {
      top: contentHeight + offset,
      bottom: contentHeight + offset,
      left: contentWidth + offset,
      right: contentWidth + offset,
    };

    if (
      availableSpace[placement] < requiredSpace[placement]
    ) {
      const opposite: Record<
        PopoverPlacement,
        PopoverPlacement
      > = {
        top: "bottom",
        bottom: "top",
        left: "right",
        right: "left",
      };

      const alternative = opposite[placement];

      if (
        availableSpace[alternative] >=
        requiredSpace[alternative]
      ) {
        actualPlacement = alternative;
      }
    }

    let top = 0;
    let left = 0;

    if (
      actualPlacement === "top" ||
      actualPlacement === "bottom"
    ) {
      top =
        actualPlacement === "bottom"
          ? triggerRect.bottom + offset
          : triggerRect.top - contentHeight - offset;

      if (align === "start") {
        left = triggerRect.left;
      } else if (align === "end") {
        left = triggerRect.right - contentWidth;
      } else {
        left =
          triggerRect.left +
          (triggerRect.width - contentWidth) / 2;
      }
    } else {
      left =
        actualPlacement === "right"
          ? triggerRect.right + offset
          : triggerRect.left - contentWidth - offset;

      if (align === "start") {
        top = triggerRect.top;
      } else if (align === "end") {
        top = triggerRect.bottom - contentHeight;
      } else {
        top =
          triggerRect.top +
          (triggerRect.height - contentHeight) / 2;
      }
    }

    left = Math.max(
      VIEWPORT_PADDING,
      Math.min(
        left,
        window.innerWidth - contentWidth - VIEWPORT_PADDING
      )
    );

    top = Math.max(
      VIEWPORT_PADDING,
      Math.min(
        top,
        window.innerHeight - contentHeight - VIEWPORT_PADDING
      )
    );

    setPosition({
      top,
      left,
      width: matchTriggerWidth ? triggerRect.width : undefined,
      actualPlacement,
    });
  }, [placement, align, offset, matchTriggerWidth]);

  useEffect(() => {
    if (!isOpen || !mounted) {
      setPosition(null);
      return;
    }

    updatePosition();

    const handleResize = () => updatePosition();
    const handleScroll = () => updatePosition();

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, true);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleResize)
        : null;

    if (triggerRef.current) {
      resizeObserver?.observe(triggerRef.current);
    }

    if (contentRef.current) {
      resizeObserver?.observe(contentRef.current);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll, true);
      resizeObserver?.disconnect();
    };
  }, [isOpen, mounted, updatePosition]);

  useEffect(() => {
    if (!isOpen || !mounted || !closeOnOutsideClick) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Node)) {
        return;
      }

      if (
        rootRef.current?.contains(target) ||
        contentRef.current?.contains(target)
      ) {
        return;
      }

      setOpen(false);
    };

    document.addEventListener(
      "pointerdown",
      handlePointerDown
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown
      );
    };
  }, [
    isOpen,
    mounted,
    closeOnOutsideClick,
    setOpen,
  ]);

  useEffect(() => {
    if (!isOpen || !mounted || !closeOnEscape) {
      return;
    }

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [isOpen, mounted, closeOnEscape, setOpen]);

  const handleTriggerClick = () => {
    setOpen(!isOpen);
  };

  const handleTriggerKeyDown = (
    event: KeyboardEvent<HTMLDivElement>
  ) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpen(!isOpen);
    }

    if (event.key === "ArrowDown" && !isOpen) {
      event.preventDefault();
      setOpen(true);
    }
  };

  const positionStyle: CSSProperties | undefined =
    position
      ? {
          position: "fixed",
          top: position.top,
          left: position.left,
          width: position.width,
        }
      : undefined;

  return (
    <div
      ref={rootRef}
      className={[
        "ds-popover-root",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        ref={triggerRef}
        className={[
          "ds-popover-trigger",
          triggerClassName,
        ]
          .filter(Boolean)
          .join(" ")}
        role="button"
        tabIndex={0}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? contentId : undefined}
        onClick={handleTriggerClick}
        onKeyDown={handleTriggerKeyDown}
      >
        {trigger}
      </div>

      {isOpen &&
        mounted &&
        createPortal(
          <div
            {...rest}
            ref={contentRef}
            id={contentId}
            role="dialog"
            className={[
              "ds-popover",
              position
                ? "ds-popover--visible"
                : "ds-popover--positioning",
              contentClassName,
            ]
              .filter(Boolean)
              .join(" ")}
            data-placement={
              position?.actualPlacement || placement
            }
            style={positionStyle}
          >
            {showArrow && (
              <span
                className="ds-popover__arrow"
                aria-hidden="true"
              />
            )}

            {children}
          </div>,
          document.body
        )}
    </div>
  );
}

export default Popover;
