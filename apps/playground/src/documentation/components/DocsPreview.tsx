import type { ReactNode } from "react";

interface DocsPreviewProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

export default function DocsPreview({
  title,
  description,
  children,
  className = "",
}: DocsPreviewProps) {
  return (
    <div
      className={`infinity-doc-preview ${className}`}
    >
      <div className="infinity-doc-preview__heading">
        <h3>{title}</h3>

        {description && <p>{description}</p>}
      </div>

      <div className="infinity-doc-preview__content">
        {children}
      </div>
    </div>
  );
}