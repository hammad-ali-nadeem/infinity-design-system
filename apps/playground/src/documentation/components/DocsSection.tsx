import type { ReactNode } from "react";

interface DocsSectionProps {
  number: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
}

export default function DocsSection({
  number,
  title,
  description,
  children,
  className = "",
}: DocsSectionProps) {
  return (
    <section
      className={`infinity-doc-section ${className}`}
    >
      <div className="infinity-doc-section__heading">
        <span>{number}</span>

        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
}