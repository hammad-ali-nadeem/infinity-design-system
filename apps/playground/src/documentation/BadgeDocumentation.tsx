
import { Badge } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const badgeExample = `import { Badge } from "@infinity/ui";

export function BadgeExample() {
  return (
    <>
      <Badge>Default Badge</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="danger">Danger</Badge>
      <Badge variant="info">Information</Badge>

      <Badge variant="success" pill dot>
        Active
      </Badge>
    </>
  );
}`;

const variants = [
  "neutral",
  "primary",
  "success",
  "warning",
  "danger",
  "info",
] as const;

const props: DocsProp[] = [
  {
    name: "variant",
    type: "BadgeVariant",
    defaultValue: '"neutral"',
    description: "Controls the visual style of the badge.",
  },
  {
    name: "size",
    type: "BadgeSize",
    defaultValue: '"md"',
    description: "Controls the badge size.",
  },
  {
    name: "pill",
    type: "boolean",
    defaultValue: "false",
    description: "Applies a fully rounded shape.",
  },
  {
    name: "dot",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a small indicator dot.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Content displayed inside the badge.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class names.",
  },
  {
    name: "ref",
    type: "HTMLSpanElement",
    defaultValue: "—",
    description: "Forwarded reference to the span element.",
  },
  {
    name: "HTML attributes",
    type: "HTMLAttributes<HTMLSpanElement>",
    defaultValue: "—",
    description:
      "Supports standard HTML span attributes, including event handlers.",
  },
];

export default function BadgeDocumentation() {
  return (
    <article className="infinity-doc-page">
      <DocsPageHeader
        category="GENERAL COMPONENTS"
        title="Badge"
        description="Compact labels used to highlight statuses, categories, counts, and other short pieces of information."
        tag="Component"
        metadata={[
          "Package: @infinity/ui",
          "TypeScript supported",
          "Accessible markup",
        ]}
      />

      {/* 01 - Variants */}
      <DocsSection
        number="01"
        title="Variants"
        description="Six visual variants are available to communicate different meanings and levels of emphasis."
      >
        <DocsPreview
          title="Badge variants"
          description="Choose a variant based on the meaning and context of the information."
        >
          <div className="infinity-doc-badge-grid">
            {variants.map((variant) => (
              <div
                className="infinity-doc-badge-example"
                key={variant}
              >
                <Badge variant={variant}>
                  {variant}
                </Badge>

                <span>{variant}</span>
              </div>
            ))}
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 02 - Sizes */}
      <DocsSection
        number="02"
        title="Sizes"
        description="Choose a size to suit the surrounding interface and visual hierarchy."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-badge-grid">
            <div className="infinity-doc-badge-example">
              <Badge size="sm">Small</Badge>
              <span>Small</span>
            </div>

            <div className="infinity-doc-badge-example">
              <Badge size="md">Medium</Badge>
              <span>Medium</span>
            </div>

            <div className="infinity-doc-badge-example">
              <Badge size="lg">Large</Badge>
              <span>Large</span>
            </div>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 03 - Shapes */}
      <DocsSection
        number="03"
        title="Shapes"
        description="Use the pill option for fully rounded badges, or keep the default shape for a more subtle appearance."
      >
        <DocsPreview title="Default and pill shapes">
          <div className="infinity-doc-badge-row">
            <Badge>Default shape</Badge>

            <Badge pill>
              Rounded pill
            </Badge>

            <Badge variant="primary" pill>
              Primary pill
            </Badge>

            <Badge variant="success" size="lg" pill>
              Large pill
            </Badge>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 04 - Dot indicator */}
      <DocsSection
        number="04"
        title="Dot indicator"
        description="Add a small indicator dot to communicate status alongside the badge text."
      >
        <DocsPreview title="Status indicators">
          <div className="infinity-doc-badge-row">
            <Badge variant="success" dot>
              Active
            </Badge>

            <Badge variant="warning" dot>
              Pending
            </Badge>

            <Badge variant="danger" dot>
              Offline
            </Badge>

            <Badge variant="info" dot>
              Processing
            </Badge>

            <Badge variant="neutral" dot>
              Unknown
            </Badge>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 05 - Combined options */}
      <DocsSection
        number="05"
        title="Combined options"
        description="Combine variants, sizes, pill shapes, and dot indicators to create different badge appearances."
      >
        <DocsPreview title="Combined badge options">
          <div className="infinity-doc-badge-row">
            <Badge
              variant="success"
              size="lg"
              pill
              dot
            >
              Active
            </Badge>

            <Badge
              variant="warning"
              size="sm"
              dot
            >
              Review required
            </Badge>

            <Badge
              variant="primary"
              size="lg"
              pill
            >
              Featured
            </Badge>

            <Badge
              variant="danger"
              pill
              dot
            >
              Unavailable
            </Badge>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 06 - Implementation */}
      <DocsSection
        number="06"
        title="Implementation"
        description="Import Badge from the Infinity UI package and use it directly in your React components."
      >
        <DocsCodeBlock
          title="BadgeExample.tsx"
          code={badgeExample}
        />
      </DocsSection>

      {/* 07 - API Reference */}
      <DocsSection
        number="07"
        title="API Reference"
        description="Properties available when using the Badge component."
      >
        <DocsPropsTable
          props={props}
          note="Badge also supports standard HTML span attributes, including id, title, onClick, aria-label, data attributes and other native properties."
        />

        <div className="infinity-doc-type-reference">
          <h3>BadgeVariant</h3>

          <div className="infinity-doc-type-list">
            {variants.map((variant) => (
              <code key={variant}>
                "{variant}"
              </code>
            ))}
          </div>

          <h3>BadgeSize</h3>

          <div className="infinity-doc-type-list">
            <code>"sm"</code>
            <code>"md"</code>
            <code>"lg"</code>
          </div>
        </div>
      </DocsSection>

      {/* 08 - Usage guidelines */}
      <DocsSection
        number="08"
        title="Usage guidelines"
        description="Recommendations for using badges effectively and consistently."
      >
        <ul className="infinity-doc-guidelines">
          <li>
            Keep badge text short and meaningful.
          </li>

          <li>
            Do not rely on color alone to communicate status; include descriptive text.
          </li>

          <li>
            Use badges as informational labels rather than interactive controls.
          </li>

          <li>
            Use the dot indicator as a visual supplement to the badge text.
          </li>

          <li>
            Choose variants consistently throughout your application.
          </li>
        </ul>
      </DocsSection>

      {/* Bottom navigation */}
      <div className="infinity-doc-bottom-nav">
        <div className="infinity-doc-bottom-nav__item">
          <span>PREVIOUS</span>
          <strong>Divider</strong>
        </div>

        <div className="infinity-doc-bottom-nav__item infinity-doc-bottom-nav__item--next">
          <span>NEXT COMPONENT</span>
          <strong>Avatar →</strong>
        </div>
      </div>
    </article>
  );
}
