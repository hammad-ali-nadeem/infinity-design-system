
import { Divider } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const orientationCode = `import { Divider } from "@infinity/ui";

export function DividerOrientationExample() {
  return (
    <>
      <p>Content above the divider</p>

      <Divider orientation="horizontal" />

      <p>Content below the divider</p>
    </>
  );
}`;

const variantsCode = `import { Divider } from "@infinity/ui";

export function DividerVariants() {
  return (
    <>
      <Divider variant="solid" />
      <Divider variant="dashed" />
      <Divider variant="dotted" />
    </>
  );
}`;

const spacingCode = `import { Divider } from "@infinity/ui";

export function DividerSpacing() {
  return (
    <>
      <Divider spacing="none" />
      <Divider spacing="sm" />
      <Divider spacing="md" />
      <Divider spacing="lg" />
    </>
  );
}`;

const contentCode = `import { Divider } from "@infinity/ui";

export function DividerWithContent() {
  return (
    <>
      <p>Account information</p>

      <Divider>OR</Divider>

      <p>Continue with another method</p>
    </>
  );
}`;

const verticalCode = `import { Divider } from "@infinity/ui";

export function VerticalDivider() {
  return (
    <div className="toolbar">
      <span>Home</span>
      <Divider orientation="vertical" />
      <span>Settings</span>
      <Divider orientation="vertical" />
      <span>Profile</span>
    </div>
  );
}`;

const accessibilityCode = `import { Divider } from "@infinity/ui";

// Semantic separator (default)
<Divider />

// Decorative divider, hidden from separator semantics
<Divider decorative />

// Custom HTML attributes are also supported
<Divider
  id="section-divider"
  aria-label="Section boundary"
/>`;

const dividerProps: DocsProp[] = [
  {
    name: "orientation",
    type: '"horizontal" | "vertical"',
    defaultValue: '"horizontal"',
    description: "Determines the direction of the divider.",
  },
  {
    name: "variant",
    type: '"solid" | "dashed" | "dotted"',
    defaultValue: '"solid"',
    description: "Controls the visual border style.",
  },
  {
    name: "spacing",
    type: '"none" | "sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the spacing around the divider.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description:
      "Optional content displayed in the center of a horizontal divider.",
  },
  {
    name: "decorative",
    type: "boolean",
    defaultValue: "false",
    description:
      'When true, sets role="presentation" and removes aria-orientation.',
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS classes applied to the divider.",
  },
];

function DividerDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="GENERAL COMPONENTS"
        title="Divider"
        description="A visual separator used to organize content, distinguish sections, and create clear boundaries between interface elements."
        tag="Component"
      />

      <DocsSection
        number="01"
        title="Orientation"
        description="Dividers support horizontal and vertical orientations."
      >
        <DocsPreview
          title="Horizontal divider"
          description="The default orientation separates vertically stacked content."
        >
          <div className="infinity-doc-divider-stack">
            <span>Content above the divider</span>
            <Divider />
            <span>Content below the divider</span>
          </div>
        </DocsPreview>

        <DocsPreview
          title="Vertical divider"
          description="Useful for separating items arranged in a row."
        >
          <div className="infinity-doc-divider-toolbar">
            <span>Home</span>
            <Divider orientation="vertical" />
            <span>Settings</span>
            <Divider orientation="vertical" />
            <span>Profile</span>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Orientation examples"
          code={orientationCode}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose between solid, dashed, and dotted divider styles."
      >
        <DocsPreview title="Available variants">
          <div className="infinity-doc-divider-variants">
            <div className="infinity-doc-divider-example">
              <span>Solid</span>
              <Divider variant="solid" />
            </div>

            <div className="infinity-doc-divider-example">
              <span>Dashed</span>
              <Divider variant="dashed" />
            </div>

            <div className="infinity-doc-divider-example">
              <span>Dotted</span>
              <Divider variant="dotted" />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={variantsCode}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Spacing"
        description="Control the surrounding spacing to match the density of your layout."
      >
        <DocsPreview
          title="Spacing options"
          description="Each divider uses its spacing property to control its surrounding layout."
        >
          <div className="infinity-doc-divider-spacing">
            {(["none", "sm", "md", "lg"] as const).map((spacing) => (
              <div
                className="infinity-doc-divider-spacing-example"
                key={spacing}
              >
                <span>{spacing}</span>
                <div className="infinity-doc-divider-spacing-content">
                  <span>Content above</span>
                  <Divider spacing={spacing} />
                  <span>Content below</span>
                </div>
              </div>
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Spacing examples"
          code={spacingCode}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Dividers with content"
        description="Add a label or other content to a horizontal divider to create a meaningful visual break."
      >
        <DocsPreview
          title="Content divider"
          description="Children are displayed in the center of horizontal dividers."
        >
          <div className="infinity-doc-divider-stack">
            <span>Continue using your account</span>

            <Divider>OR</Divider>

            <span>Continue with another method</span>

            <Divider>
              <span>Additional options</span>
            </Divider>

            <span>More account options</span>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Content example"
          code={contentCode}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Accessibility"
        description="Use semantic separators when the divider communicates a meaningful boundary. Use decorative mode when it is purely visual."
      >
        <DocsPreview
          title="Semantic and decorative dividers"
        >
          <div className="infinity-doc-divider-stack">
            <span>Semantic separator (default)</span>
            <Divider />
            <span>Decorative separator</span>
            <Divider decorative />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Accessibility examples"
          code={accessibilityCode}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Implementation"
        description="Combine dividers with other layout elements to structure navigation, toolbars, and content sections."
      >
        <DocsCodeBlock
          title="Toolbar example"
          code={verticalCode}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="API Reference"
        description="Properties available on the Divider component."
      >
        <DocsPropsTable
          props={dividerProps}
          note="Divider also supports standard HTML div attributes and forwards its ref to the underlying div element."
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Usage Guidelines"
        description="Use dividers thoughtfully to maintain clear visual hierarchy."
      >
        <ul className="infinity-doc-guidelines">
          <li>
            Use horizontal dividers to separate vertically stacked content
            sections.
          </li>
          <li>
            Use vertical dividers between items arranged horizontally, such as
            toolbar actions.
          </li>
          <li>
            Use dashed or dotted variants when a lighter visual separation is
            appropriate.
          </li>
          <li>
            Use content dividers for labels such as OR or other meaningful
            section separators.
          </li>
          <li>
            Avoid excessive dividers. Spacing and whitespace can often
            communicate separation more effectively.
          </li>
          <li>
            Use decorative mode when the divider is purely visual and does not
            communicate a meaningful semantic boundary.
          </li>
        </ul>
      </DocsSection>
    </div>
  );
}

export default DividerDocumentation;
