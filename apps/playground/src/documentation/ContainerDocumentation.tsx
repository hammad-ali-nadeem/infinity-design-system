
import { Container } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const containerProps: DocsProp[] = [
  {
    name: "as",
    type: "ElementType",
    defaultValue: '"div"',
    description: "Changes the underlying HTML element while preserving Container styling.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg" | "xl" | "2xl" | "fluid"',
    defaultValue: '"xl"',
    description: "Controls the maximum width preset.",
  },
  {
    name: "fluid",
    type: "boolean",
    defaultValue: "false",
    description: "Removes the preset maximum width and allows the container to use the available width.",
  },
  {
    name: "padded",
    type: "boolean",
    defaultValue: "true",
    description: "Controls horizontal internal padding.",
  },
  {
    name: "maxWidth",
    type: "number | string",
    defaultValue: "undefined",
    description: "Overrides the maximum width. Numeric values are interpreted as pixels.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Content rendered inside the container.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS classes applied to the container.",
  },
];

export default function ContainerDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Layout"
        title="Container"
        description="A responsive content wrapper that provides consistent horizontal spacing and maximum-width constraints for page layouts."
        metadata={["Responsive layout", "Width presets", "Semantic HTML"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Container centers content and applies the default maximum width and horizontal padding."
      >
        <DocsPreview title="Default container">
          <div className="infinity-doc-container-demo">
            <Container>
              <div className="infinity-doc-container-content">
                Default container content
              </div>
            </Container>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Container } from "@infinity/ui";

export function Example() {
  return (
    <Container>
      <h2>Welcome</h2>
      <p>
        Your page content goes here.
      </p>
    </Container>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Container sizes"
        description="Choose from predefined maximum-width presets to establish consistent content widths throughout your application."
      >
        <DocsPreview title="Available size presets">
          <div className="infinity-doc-container-sizes">
            {(["sm", "md", "lg", "xl", "2xl"] as const).map((size) => (
              <div className="infinity-doc-container-size-example" key={size}>
                <div className="infinity-doc-container-size-label">
                  <strong>{size.toUpperCase()}</strong>
                  <span>
                    {size === "sm" && "640px"}
                    {size === "md" && "768px"}
                    {size === "lg" && "1024px"}
                    {size === "xl" && "1200px"}
                    {size === "2xl" && "1400px"}
                  </span>
                </div>

                <Container size={size}>
                  <div className="infinity-doc-container-content">
                    {size} container
                  </div>
                </Container>
              </div>
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Container sizes"
          code={`<Container size="sm">
  Small content area
</Container>

<Container size="md">
  Medium content area
</Container>

<Container size="lg">
  Large content area
</Container>

<Container size="xl">
  Extra large content area
</Container>

<Container size="2xl">
  Maximum content area
</Container>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Fluid container"
        description="Use fluid when the container should expand to the available width instead of using a predefined maximum width."
      >
        <DocsPreview title="Fluid layout">
          <Container fluid>
            <div className="infinity-doc-container-content">
              Fluid container — uses available width
            </div>
          </Container>
        </DocsPreview>

        <DocsCodeBlock
          title="Fluid container"
          code={`<Container fluid>
  <h2>Full-width content</h2>
  <p>
    This container expands to the available width.
  </p>
</Container>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Padding"
        description="Control the horizontal internal spacing using the padded property."
      >
        <DocsPreview title="Padding enabled and disabled">
          <div className="infinity-doc-container-padding-examples">
            <div>
              <strong>With padding</strong>
              <Container padded>
                <div className="infinity-doc-container-content">
                  Horizontal padding enabled
                </div>
              </Container>
            </div>

            <div>
              <strong>Without padding</strong>
              <Container padded={false}>
                <div className="infinity-doc-container-content">
                  No horizontal padding
                </div>
              </Container>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Padding"
          code={`// Default: padding enabled
<Container>
  Content
</Container>

// Explicitly enable padding
<Container padded>
  Content
</Container>

// Disable horizontal padding
<Container padded={false}>
  Content
</Container>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom maximum width"
        description="Override the predefined width using a numeric pixel value or a CSS width string."
      >
        <DocsPreview title="Custom widths">
          <div className="infinity-doc-container-custom-width">
            <Container maxWidth={500}>
              <div className="infinity-doc-container-content">
                Custom width: 500px
              </div>
            </Container>

            <Container maxWidth="75%">
              <div className="infinity-doc-container-content">
                Custom width: 75%
              </div>
            </Container>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom maximum width"
          code={`// Numeric value is interpreted as pixels
<Container maxWidth={500}>
  Content
</Container>

// CSS width string
<Container maxWidth="75%">
  Content
</Container>

// Other CSS values
<Container maxWidth="60rem">
  Content
</Container>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Semantic HTML"
        description="Use the as property to render a different HTML element while retaining the container styling."
      >
        <DocsPreview title="Semantic elements">
          <div className="infinity-doc-container-semantic">
            <Container as="main">
              <div className="infinity-doc-container-content">
                Main content container
              </div>
            </Container>

            <Container as="section">
              <div className="infinity-doc-container-content">
                Section content container
              </div>
            </Container>

            <Container as="article">
              <div className="infinity-doc-container-content">
                Article content container
              </div>
            </Container>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Semantic HTML"
          code={`<Container as="main">
  Main page content
</Container>

<Container as="section">
  Section content
</Container>

<Container as="article">
  Article content
</Container>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Combined configuration"
        description="Combine container properties to create layouts with specific width, padding, and semantic requirements."
      >
        <DocsPreview title="Combined properties">
          <Container
            size="lg"
            padded
            as="section"
            className="infinity-doc-container-combined"
          >
            <div className="infinity-doc-container-content">
              <strong>Project overview</strong>
              <p>
                A responsive section using a large container with horizontal padding.
              </p>
            </div>
          </Container>
        </DocsPreview>

        <DocsCodeBlock
          title="Combined configuration"
          code={`<Container
  size="lg"
  padded
  as="section"
  className="project-section"
>
  <h2>Project overview</h2>
  <p>
    Responsive section content.
  </p>
</Container>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="API reference"
        description="Available properties supported by Container."
      >
        <DocsPropsTable props={containerProps} />
      </DocsSection>

      <DocsSection
        number="09"
        title="Usage guidelines"
        description="Recommended practices for building consistent responsive layouts."
      >
        <div className="infinity-doc-guidelines">
          <div>
            <strong>Use consistent width presets</strong>
            <p>Choose a suitable container size and reuse it across similar page layouts.</p>
          </div>

          <div>
            <strong>Use fluid layouts when appropriate</strong>
            <p>Choose fluid containers for layouts that need to occupy the available horizontal space.</p>
          </div>

          <div>
            <strong>Preserve readable content widths</strong>
            <p>Avoid unnecessarily wide text content that makes reading difficult.</p>
          </div>

          <div>
            <strong>Use semantic elements</strong>
            <p>Choose main, section, or article when those elements accurately describe the content.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
