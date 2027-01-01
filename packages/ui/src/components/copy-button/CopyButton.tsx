import {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
} from "react";

import "./CopyButton.css";

export interface CopyButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  text: string;
  label?: string;
  copiedLabel?: string;
  showLabel?: boolean;
  resetDelay?: number;
  onCopied?: (text: string) => void;
  onCopyError?: (error: unknown) => void;
}

export const CopyButton = ({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  showLabel = true,
  resetDelay = 2000,
  onCopied,
  onCopyError,
  className,
  disabled,
  onClick,
  type = "button",
  ...buttonProps
}: CopyButtonProps) => {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) {
        clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const handleCopy = async (
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    onClick?.(event);

    if (event.defaultPrevented || disabled) {
      return;
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard access is not available.");
      }

      await navigator.clipboard.writeText(text);

      setCopied(true);
      onCopied?.(text);

      if (resetTimer.current !== null) {
        clearTimeout(resetTimer.current);
      }

      resetTimer.current = setTimeout(() => {
        setCopied(false);
        resetTimer.current = null;
      }, Math.max(0, resetDelay));
    } catch (error) {
      setCopied(false);
      onCopyError?.(error);
    }
  };

  const classes = [
    "infinity-copy-button",
    copied ? "infinity-copy-button--copied" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      {...buttonProps}
      type={type}
      className={classes}
      disabled={disabled}
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : label}
      title={copied ? copiedLabel : label}
    >
      {copied ? (
        <svg
          className="infinity-copy-button__icon"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="m5 12.5 4.5 4.5L19 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg
          className="infinity-copy-button__icon"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="8"
            width="12"
            height="12"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      )}

      {showLabel && (
        <span className="infinity-copy-button__label">
          {copied ? copiedLabel : label}
        </span>
      )}
    </button>
  );
};

CopyButton.displayName = "CopyButton";