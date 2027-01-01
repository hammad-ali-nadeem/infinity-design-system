import type { ReactNode } from "react";

interface DocsPageHeaderProps {
  category: string;
  title: string;
  description: string;
  metadata?: string[];
  tag?: string;
  breadcrumbs?: ReactNode;
}

export default function DocsPageHeader({
  category,
  title,
  description,
  metadata = [
    "Package: @infinity/ui",
    "TypeScript supported",
    "Keyboard accessible",
  ],
  tag = "Component",
  breadcrumbs,
}: DocsPageHeaderProps) {
  return (
    <>
      <div className="infinity-doc-page__breadcrumbs">
        {breadcrumbs ?? (
          <>
            <span>Components</span>
            <span>/</span>
            <strong>{title}</strong>
          </>
        )}
      </div>

      <header className="infinity-doc-page__header">
        <div className="infinity-doc-page__eyebrow">
          {category}
        </div>

        <div className="infinity-doc-page__title-row">
          <div>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>

          <span className="infinity-doc-page__component-tag">
            {tag}
          </span>
        </div>

        {metadata.length > 0 && (
          <div className="infinity-doc-page__metadata">
            {metadata.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        )}
      </header>
    </>
  );
}