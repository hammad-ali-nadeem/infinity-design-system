
import {
  forwardRef,
  useCallback,
  useRef,
  useImperativeHandle,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";

import "./Splitter.css";

export type SplitterOrientation = "horizontal" | "vertical";

export interface SplitterProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: SplitterOrientation;
  defaultSize?: number;
  size?: number;
  minSize?: number;
  maxSize?: number;
  step?: number;
  dividerSize?: number;
  disabled?: boolean;
  onSizeChange?: (size: number) => void;
  firstPanel: ReactNode;
  secondPanel: ReactNode;
  firstPanelClassName?: string;
  secondPanelClassName?: string;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export const Splitter = forwardRef<HTMLDivElement, SplitterProps>(
  (
    {
      orientation = "horizontal",
      defaultSize = 50,
      size,
      minSize = 10,
      maxSize = 90,
      step = 5,
      dividerSize = 8,
      disabled = false,
      onSizeChange,
      firstPanel,
      secondPanel,
      firstPanelClassName,
      secondPanelClassName,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const rootRef = useRef<HTMLDivElement | null>(null);
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement, []);
    const draggingRef = useRef(false);

    const [internalSize, setInternalSize] = useState(() =>
      clamp(defaultSize, minSize, maxSize)
    );

    const currentSize = clamp(
      size ?? internalSize,
      minSize,
      maxSize
    );

    const updateSize = useCallback(
      (nextSize: number) => {
        const next = clamp(nextSize, minSize, maxSize);

        if (size === undefined) {
          setInternalSize(next);
        }

        onSizeChange?.(next);
      },
      [size, minSize, maxSize, onSizeChange]
    );

    const handlePointerDown = (
      event: PointerEvent<HTMLDivElement>
    ) => {
      if (disabled) return;

      event.preventDefault();
      draggingRef.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (
      event: PointerEvent<HTMLDivElement>
    ) => {
      if (!draggingRef.current || disabled) return;

      const root = rootRef.current;
      if (!root) return;

      const rect = root.getBoundingClientRect();

      const position =
        orientation === "horizontal"
          ? event.clientX - rect.left
          : event.clientY - rect.top;

      const dimension =
        orientation === "horizontal"
          ? rect.width
          : rect.height;

      if (dimension <= 0) return;

      updateSize((position / dimension) * 100);
    };

    const handlePointerUp = (
      event: PointerEvent<HTMLDivElement>
    ) => {
      draggingRef.current = false;

      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    };

    const handleKeyDown = (
      event: KeyboardEvent<HTMLDivElement>
    ) => {
      if (disabled) return;

      let nextSize: number | undefined;

      if (orientation === "horizontal") {
        if (event.key === "ArrowLeft") {
          nextSize = currentSize - step;
        } else if (event.key === "ArrowRight") {
          nextSize = currentSize + step;
        }
      } else {
        if (event.key === "ArrowUp") {
          nextSize = currentSize - step;
        } else if (event.key === "ArrowDown") {
          nextSize = currentSize + step;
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

    const rootClasses = [
      "infinity-splitter",
      `infinity-splitter--${orientation}`,
      disabled ? "infinity-splitter--disabled" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const rootStyle = {
      ...style,
      "--infinity-splitter-first": `${currentSize}fr`,
      "--infinity-splitter-second": `${100 - currentSize}fr`,
      "--infinity-splitter-divider-size": `${dividerSize}px`,
    } as CSSProperties;

    return (
      <div
        {...props}
        ref={rootRef}
        className={rootClasses}
        style={rootStyle}
        data-orientation={orientation}
      >
        <div
          className={[
            "infinity-splitter__panel",
            "infinity-splitter__panel--first",
            firstPanelClassName ?? "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {firstPanel}
        </div>

        <div
          className="infinity-splitter__separator"
          role="separator"
          tabIndex={disabled ? -1 : 0}
          aria-orientation={
            orientation === "horizontal" ? "vertical" : "horizontal"
          }
          aria-valuenow={Math.round(currentSize)}
          aria-valuemin={minSize}
          aria-valuemax={maxSize}
          aria-label="Resize panels"
          aria-disabled={disabled || undefined}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
        >
          <span className="infinity-splitter__handle" />
        </div>

        <div
          className={[
            "infinity-splitter__panel",
            "infinity-splitter__panel--second",
            secondPanelClassName ?? "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {secondPanel}
        </div>
      </div>
    );
  }
);

Splitter.displayName = "Splitter";

export default Splitter;
