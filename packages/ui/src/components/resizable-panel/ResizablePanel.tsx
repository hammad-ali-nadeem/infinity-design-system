import {
  forwardRef,
  useRef,
  useState,
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

import "./ResizablePanel.css";

export type ResizablePanelDirection = "horizontal" | "vertical";

export interface ResizablePanelProps
  extends HTMLAttributes<HTMLDivElement> {
  direction?: ResizablePanelDirection;
  defaultSize?: number;
  size?: number;
  minSize?: number;
  maxSize?: number;
  disabled?: boolean;
  showHandle?: boolean;
  handleLabel?: string;
  onResize?: (size: number) => void;
}

interface DragStart {
  coordinate: number;
  size: number;
  pointerId: number;
}

export const ResizablePanel = forwardRef<
  HTMLDivElement,
  ResizablePanelProps
>(
  (
    {
      direction = "horizontal",
      defaultSize = 320,
      size,
      minSize = 120,
      maxSize = 800,
      disabled = false,
      showHandle = true,
      handleLabel = "Resize panel",
      onResize,
      className,
      style,
      children,
      onKeyDown,
      ...props
    },
    ref,
  ) => {
    const [internalSize, setInternalSize] = useState(defaultSize);
    const dragStart = useRef<DragStart | null>(null);

    const currentSize = size ?? internalSize;

    const clampSize = (value: number) =>
      Math.min(maxSize, Math.max(minSize, value));

    const updateSize = (nextSize: number) => {
      const clampedSize = clampSize(nextSize);

      if (clampedSize === currentSize) {
        return;
      }

      if (size === undefined) {
        setInternalSize(clampedSize);
      }

      onResize?.(clampedSize);
    };

    const getCoordinate = (
      event: ReactPointerEvent<HTMLDivElement>,
    ) => direction === "horizontal" ? event.clientX : event.clientY;

    const handlePointerDown = (
      event: ReactPointerEvent<HTMLDivElement>,
    ) => {
      if (disabled || event.button !== 0) {
        return;
      }

      event.preventDefault();

      dragStart.current = {
        coordinate: getCoordinate(event),
        size: currentSize,
        pointerId: event.pointerId,
      };

      event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (
      event: ReactPointerEvent<HTMLDivElement>,
    ) => {
      const start = dragStart.current;

      if (!start || start.pointerId !== event.pointerId) {
        return;
      }

      const coordinate = getCoordinate(event);
      const delta = coordinate - start.coordinate;

      updateSize(start.size + delta);
    };

    const handlePointerEnd = (
      event: ReactPointerEvent<HTMLDivElement>,
    ) => {
      if (
        dragStart.current?.pointerId !== event.pointerId
      ) {
        return;
      }

      dragStart.current = null;

      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    };

    const handleKeyDown = (
      event: ReactKeyboardEvent<HTMLDivElement>,
    ) => {
      onKeyDown?.(event);

      if (event.defaultPrevented || disabled) {
        return;
      }

      const step = event.shiftKey ? 50 : 10;
      let nextSize: number | undefined;

      if (direction === "horizontal") {
        if (event.key === "ArrowRight") {
          nextSize = currentSize + step;
        } else if (event.key === "ArrowLeft") {
          nextSize = currentSize - step;
        }
      } else {
        if (event.key === "ArrowDown") {
          nextSize = currentSize + step;
        } else if (event.key === "ArrowUp") {
          nextSize = currentSize - step;
        }
      }

      if (event.key === "Home") {
        nextSize = minSize;
      } else if (event.key === "End") {
        nextSize = maxSize;
      }

      if (nextSize !== undefined) {
        event.preventDefault();
        updateSize(nextSize);
      }
    };

    const classes = [
      "infinity-resizable-panel",
      `infinity-resizable-panel--${direction}`,
      disabled ? "infinity-resizable-panel--disabled" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const panelStyle = {
      ...style,
      ...(direction === "horizontal"
        ? {
            width: currentSize,
            flex: `0 0 ${currentSize}px`,
          }
        : {
            height: currentSize,
            flex: `0 0 ${currentSize}px`,
          }),
    };

    return (
      <div
        {...props}
        ref={ref}
        className={classes}
        style={panelStyle}
        data-direction={direction}
        data-size={currentSize}
      >
        <div className="infinity-resizable-panel__content">
          {children}
        </div>

        {showHandle && (
          <div
            className="infinity-resizable-panel__handle"
            role="separator"
            tabIndex={disabled ? -1 : 0}
            aria-label={handleLabel}
            aria-orientation={
              direction === "horizontal" ? "vertical" : "horizontal"
            }
            aria-valuenow={currentSize}
            aria-valuemin={minSize}
            aria-valuemax={maxSize}
            aria-disabled={disabled}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onKeyDown={handleKeyDown}
          >
            <span className="infinity-resizable-panel__handle-indicator" />
          </div>
        )}
      </div>
    );
  },
);

ResizablePanel.displayName = "ResizablePanel";