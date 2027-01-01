
import {
  useEffect,
  useId,
  useRef,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

import "./Drawer.css";

export type DrawerPlacement = "left" | "right" | "top" | "bottom";

export type DrawerSize = "sm" | "md" | "lg" | "full";

export interface DrawerProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title"> {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  placement?: DrawerPlacement;
  size?: DrawerSize;
  ariaLabel?: string;
  closeOnBackdrop?: boolean;
  closeOnEscape?: boolean;
  showCloseButton?: boolean;
  overlayClassName?: string;
  contentClassName?: string;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function Drawer({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  placement = "right",
  size = "md",
  ariaLabel,
  closeOnBackdrop = true,
  closeOnEscape = true,
  showCloseButton = true,
  overlayClassName,
  contentClassName,
  className,
  ...rest
}: DrawerProps) {
  const generatedId = useId();
  const titleId = `${generatedId}-title`;
  const descriptionId = `${generatedId}-description`;

  const drawerRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open || !mounted) {
      return;
    }

    previousActiveElementRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const drawer = drawerRef.current;

    const focusInitialElement = () => {
      if (!drawer) {
        return;
      }

      const focusableElements =
        drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);

      if (focusableElements.length > 0) {
        focusableElements[0].focus();
      } else {
        drawer.focus();
      }
    };

    const focusTimer = window.setTimeout(focusInitialElement, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && closeOnEscape) {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab" || !drawer) {
        return;
      }

      const focusableElements = Array.from(
        drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((element) => element.offsetParent !== null);

      if (focusableElements.length === 0) {
        event.preventDefault();
        drawer.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement =
        focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );

      document.body.style.overflow = previousOverflow;

      previousActiveElementRef.current?.focus();
    };
  }, [open, mounted, closeOnEscape, onClose]);

  if (!open || !mounted) {
    return null;
  }

  const handleBackdropClick = (
    event: MouseEvent<HTMLDivElement>
  ) => {
    if (
      closeOnBackdrop &&
      event.target === event.currentTarget
    ) {
      onClose();
    }
  };

  return createPortal(
    <div
      className={[
        "ds-drawer-overlay",
        overlayClassName,
      ]
        .filter(Boolean)
        .join(" ")}
      onMouseDown={handleBackdropClick}
    >
      <div
        {...rest}
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={
          description ? descriptionId : undefined
        }
        aria-label={!title ? ariaLabel || "Drawer" : undefined}
        tabIndex={-1}
        data-placement={placement}
        data-size={size}
        className={[
          "ds-drawer",
          `ds-drawer--${placement}`,
          `ds-drawer--${size}`,
          className,
          contentClassName,
        ]
          .filter(Boolean)
          .join(" ")}
        onMouseDown={(event) => event.stopPropagation()}
      >
        {(title || description || showCloseButton) && (
          <div className="ds-drawer__header">
            <div className="ds-drawer__heading">
              {title && (
                <h2
                  id={titleId}
                  className="ds-drawer__title"
                >
                  {title}
                </h2>
              )}

              {description && (
                <div
                  id={descriptionId}
                  className="ds-drawer__description"
                >
                  {description}
                </div>
              )}
            </div>

            {showCloseButton && (
              <button
                type="button"
                className="ds-drawer__close"
                aria-label="Close drawer"
                onClick={onClose}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        )}

        <div className="ds-drawer__body">
          {children}
        </div>

        {footer && (
          <div className="ds-drawer__footer">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

export default Drawer;
