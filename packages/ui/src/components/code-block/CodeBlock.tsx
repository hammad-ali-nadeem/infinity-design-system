
import {
  forwardRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
} from "react";

import "./CodeBlock.css";

export type CodeBlockTheme = "light" | "dark";

export interface CodeBlockProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "title" | "onCopy"> {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
  startLineNumber?: number;
  highlightLines?: number[];
  copyable?: boolean;
  wrap?: boolean;
  maxHeight?: number | string;
  theme?: CodeBlockTheme;
  showHeader?: boolean;
  onCopy?: (code: string) => void;
}

function toCssSize(value: number | string): string {
  return typeof value === "number" ? `${value}px` : value;
}

export const CodeBlock = forwardRef<HTMLDivElement, CodeBlockProps>(
  (
    {
      code,
      language = "text",
      filename,
      showLineNumbers = true,
      startLineNumber = 1,
      highlightLines = [],
      copyable = true,
      wrap = false,
      maxHeight,
      theme = "dark",
      showHeader = true,
      onCopy,
      className,
      style,
      ...props
    },
    ref
  ) => {
    const [copied, setCopied] = useState(false);

    const lines = code.split("\n");

    const handleCopy = async () => {
      if (
        typeof navigator === "undefined" ||
        !navigator.clipboard?.writeText
      ) {
        return;
      }

      try {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        onCopy?.(code);
      } catch {
        setCopied(false);
      }
    };

    const rootClasses = [
      "infinity-code-block",
      `infinity-code-block--${theme}`,
      wrap ? "infinity-code-block--wrap" : "",
      className ?? "",
    ]
      .filter(Boolean)
      .join(" ");

    const rootStyle = {
      ...style,
      ...(maxHeight !== undefined
        ? {
            "--infinity-code-block-max-height":
              toCssSize(maxHeight),
          }
        : {}),
    } as CSSProperties;

    return (
      <div
        {...props}
        ref={ref}
        className={rootClasses}
        style={rootStyle}
        data-language={language}
      >
        {showHeader && (
          <div className="infinity-code-block__header">
            <div className="infinity-code-block__header-info">
              {filename && (
                <span className="infinity-code-block__filename">
                  {filename}
                </span>
              )}

              {!filename && language && (
                <span className="infinity-code-block__language">
                  {language}
                </span>
              )}
            </div>

            {copyable && (
              <button
                type="button"
                className="infinity-code-block__copy"
                onClick={handleCopy}
                aria-label={copied ? "Code copied" : "Copy code"}
                title={copied ? "Copied" : "Copy code"}
              >
                {copied ? (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="8" y="8" width="13" height="13" rx="2" />
                      <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
                    </svg>
                    <span>Copy</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}

        <div className="infinity-code-block__content">
          <pre className="infinity-code-block__pre">
            <code className="infinity-code-block__code">
              {showLineNumbers ? (
                lines.map((line, index) => {
                  const lineNumber = startLineNumber + index;
                  const highlighted = highlightLines.includes(lineNumber);

                  return (
                    <span
                      key={index}
                      className={[
                        "infinity-code-block__line",
                        highlighted
                          ? "infinity-code-block__line--highlighted"
                          : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      <span
                        className="infinity-code-block__line-number"
                        aria-hidden="true"
                      >
                        {lineNumber}
                      </span>

                      <span className="infinity-code-block__line-content">
                        {line || "\u00A0"}
                      </span>
                    </span>
                  );
                })
              ) : (
                <span className="infinity-code-block__plain">
                  {code}
                </span>
              )}
            </code>
          </pre>
        </div>
      </div>
    );
  }
);

CodeBlock.displayName = "CodeBlock";

export default CodeBlock;
