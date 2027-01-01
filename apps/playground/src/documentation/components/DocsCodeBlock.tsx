import { useState } from "react";

interface DocsCodeBlockProps {
  title: string;
  code: string;
}

export default function DocsCodeBlock({
  title,
  code,
}: DocsCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="infinity-doc-code">
      <div className="infinity-doc-code__header">
        <div>
          <span className="infinity-doc-code__dot" />
          <span>{title}</span>
        </div>

        <button type="button" onClick={copyCode}>
          {copied ? "✓ Copied" : "Copy code"}
        </button>
      </div>

      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}