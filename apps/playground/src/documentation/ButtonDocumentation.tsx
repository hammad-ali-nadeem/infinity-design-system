
import { Button } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const buttonExample = `import { Button } from "@infinity/ui";

export function ButtonExample() {
  return (
    <>
      <Button>Primary Button</Button>
      <Button variant="secondary">Secondary Button</Button>
      <Button variant="outline">Outline Button</Button>
      <Button variant="ghost">Ghost Button</Button>
      <Button variant="destructive">Destructive Button</Button>
    </>
  );
}`;

const props: DocsProp[] = [
  {
    name: "variant",
    type: '"primary" | "secondary" | "outline" | "ghost" | "destructive"',
    defaultValue: '"primary"',
    description: "Controls the visual appearance of the button.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the button height and sizing.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a loading indicator and disables interaction.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Makes the button fill the available container width.",
  },
  {
    name: "leadingIcon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Displays content before the button label.",
  },
  {
    name: "trailingIcon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Displays content after the button label.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the button using the native button attribute.",
  },
  {
    name: "type",
    type: '"button" | "submit" | "reset"',
    defaultValue: '"button"',
    description: "Specifies the native HTML button type.",
  },
];

export default function ButtonDocumentation() {
  return (
    <article className="infinity-doc-page">
      <DocsPageHeader
        category="GENERAL COMPONENTS"
        title="Button"
        description="Buttons allow users to trigger actions, submit information and navigate through an application."
        tag="Component"
        metadata={[
          "Package: @infinity/ui",
          "TypeScript supported",
          "Keyboard accessible",
        ]}
      />

      {/* 01 - Variants */}
      <DocsSection
        number="01"
        title="Variants"
        description="Five visual variants cover common action priorities and interaction contexts."
      >
        <DocsPreview
          title="Button variants"
          description="Choose a variant based on the importance and meaning of the action."
        >
          <div className="infinity-doc-button-row">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 02 - Sizes */}
      <DocsSection
        number="02"
        title="Sizes"
        description="Use the available sizes to match the visual hierarchy and density of your interface."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-button-row">
            <Button size="sm">Small Button</Button>
            <Button size="md">Medium Button</Button>
            <Button size="lg">Large Button</Button>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 03 - States */}
      <DocsSection
        number="03"
        title="States"
        description="Communicate the current availability and activity of an action."
      >
        <DocsPreview title="Loading and disabled">
          <div className="infinity-doc-button-row">
            <Button loading>Loading</Button>
            <Button disabled>Disabled</Button>
            <Button variant="secondary" disabled>
              Disabled Secondary
            </Button>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 04 - Icons */}
      <DocsSection
        number="04"
        title="Icons"
        description="Place supplementary visual content before or after the button label."
      >
        <DocsPreview title="Leading and trailing content">
          <div className="infinity-doc-button-row">
            <Button leadingIcon={<span aria-hidden="true">←</span>}>
              Go Back
            </Button>

            <Button trailingIcon={<span aria-hidden="true">→</span>}>
              Continue
            </Button>

            <Button
              variant="outline"
              leadingIcon={<span aria-hidden="true">＋</span>}
            >
              Add Item
            </Button>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 05 - Full width */}
      <DocsSection
        number="05"
        title="Full width"
        description="Expand the button to occupy the full available width of its parent container."
      >
        <DocsPreview title="Full-width button">
          <div className="infinity-doc-full-width">
            <Button fullWidth>Continue to Checkout</Button>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 06 - Implementation */}
      <DocsSection
        number="06"
        title="Implementation"
        description="Import Button from the Infinity UI package and use it directly in your React components."
      >
        <DocsCodeBlock
          title="ButtonExample.tsx"
          code={buttonExample}
        />
      </DocsSection>

      {/* 07 - API Reference */}
      <DocsSection
        number="07"
        title="API Reference"
        description="Properties supported by the Button component."
      >
        <DocsPropsTable
          props={props}
          note="Button also supports standard HTML button attributes, including onClick, name, value, form, aria-label and other native properties."
        />
      </DocsSection>

      {/* Bottom navigation */}
      <div className="infinity-doc-bottom-nav">
        <div className="infinity-doc-bottom-nav__item">
          <span>PREVIOUS</span>
          <strong>Introduction</strong>
        </div>

        <div className="infinity-doc-bottom-nav__item infinity-doc-bottom-nav__item--next">
          <span>NEXT COMPONENT</span>
          <strong>Icon Button →</strong>
        </div>
      </div>
    </article>
  );
}
