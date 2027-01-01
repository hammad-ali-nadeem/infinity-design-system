
import { Stack } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const itemStyle: React.CSSProperties = {
  padding: "16px 20px",
  borderRadius: "8px",
  background: "var(--infinity-color-primary-subtle, #eef2ff)",
  color: "var(--infinity-color-text, #3730a3)",
  border: "1px solid var(--infinity-color-border, #c7d2fe)",
  fontWeight: 600,
  textAlign: "center",
};

function StackItem({ children }: { children: React.ReactNode }) {
  return <div style={itemStyle}>{children}</div>;
}

const stackProps: DocsProp[] = [
  {
    name: "as",
    type: "ElementType",
    defaultValue: '"div"',
    description: "HTML element or React component rendered as the stack container.",
  },
  {
    name: "direction",
    type: '"row" | "column"',
    defaultValue: '"column"',
    description: "Controls the main direction of the stack.",
  },
  {
    name: "gap",
    type: "number | string",
    defaultValue: "4",
    description: "Sets spacing between children. Numeric values are multiplied by 4px; string values are used directly.",
  },
  {
    name: "align",
    type: '"start" | "center" | "end" | "stretch" | "baseline"',
    defaultValue: '"stretch"',
    description: "Controls cross-axis alignment of stack items.",
  },
  {
    name: "justify",
    type: '"start" | "center" | "end" | "between" | "around" | "evenly"',
    defaultValue: '"start"',
    description: "Controls how items are distributed along the main axis.",
  },
  {
    name: "wrap",
    type: "boolean",
    defaultValue: "false",
    description: "Allows items to wrap onto additional lines when space is insufficient.",
  },
  {
    name: "reverse",
    type: "boolean",
    defaultValue: "false",
    description: "Reverses the stack's item direction.",
  },
  {
    name: "divider",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Inserts divider content between consecutive children.",
  },
  {
    name: "responsiveDirection",
    type: 'Partial<Record<"sm" | "md" | "lg" | "xl", "row" | "column">>',
    defaultValue: "undefined",
    description: "Configures stack direction at responsive breakpoints.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Content rendered inside the stack.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class names.",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "undefined",
    description: "Additional inline styles.",
  },
];

export default function StackDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Layout"
        title="Stack"
        description="A flexible layout component for arranging elements horizontally or vertically with consistent spacing, alignment, dividers, and responsive direction changes."
        metadata={["Flex layout", "Responsive direction", "Ref forwarding"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Stack arranges its children vertically by default. Use direction to create horizontal layouts."
      >
        <DocsPreview title="Vertical stack">
          <Stack gap={3}>
            <StackItem>First item</StackItem>
            <StackItem>Second item</StackItem>
            <StackItem>Third item</StackItem>
          </Stack>
        </DocsPreview>

        <DocsPreview title="Horizontal stack">
          <Stack direction="row" gap={3}>
            <StackItem>First item</StackItem>
            <StackItem>Second item</StackItem>
            <StackItem>Third item</StackItem>
          </Stack>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic stack"
          code={`import { Stack } from "@infinity/ui";

export function StackExample() {
  return (
    <>
      <Stack direction="column" gap={3}>
        <div>First item</div>
        <div>Second item</div>
        <div>Third item</div>
      </Stack>

      <Stack direction="row" gap={3}>
        <div>First item</div>
        <div>Second item</div>
        <div>Third item</div>
      </Stack>
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Direction"
        description="Choose between row and column layouts depending on how the content should flow."
      >
        <DocsPreview title="Direction comparison">
          <div className="infinity-doc-stack-examples">
            <div>
              <p className="infinity-doc-example-label">Column</p>
              <Stack direction="column" gap={2}>
                <StackItem>Item 1</StackItem>
                <StackItem>Item 2</StackItem>
                <StackItem>Item 3</StackItem>
              </Stack>
            </div>

            <div>
              <p className="infinity-doc-example-label">Row</p>
              <Stack direction="row" gap={2} wrap>
                <StackItem>Item 1</StackItem>
                <StackItem>Item 2</StackItem>
                <StackItem>Item 3</StackItem>
              </Stack>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Direction"
          code={`<Stack direction="column" gap={3}>
  <div>Item 1</div>
  <div>Item 2</div>
</Stack>

<Stack direction="row" gap={3}>
  <div>Item 1</div>
  <div>Item 2</div>
</Stack>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Spacing"
        description="Set the distance between children using numeric spacing units or CSS size strings."
      >
        <DocsPreview title="Spacing options">
          <div className="infinity-doc-stack-examples">
            <div>
              <p className="infinity-doc-example-label">Small gap</p>
              <Stack direction="row" gap={1}>
                <StackItem>One</StackItem>
                <StackItem>Two</StackItem>
                <StackItem>Three</StackItem>
              </Stack>
            </div>

            <div>
              <p className="infinity-doc-example-label">Medium gap</p>
              <Stack direction="row" gap={4}>
                <StackItem>One</StackItem>
                <StackItem>Two</StackItem>
                <StackItem>Three</StackItem>
              </Stack>
            </div>

            <div>
              <p className="infinity-doc-example-label">Custom CSS gap</p>
              <Stack direction="row" gap="28px">
                <StackItem>One</StackItem>
                <StackItem>Two</StackItem>
                <StackItem>Three</StackItem>
              </Stack>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Spacing"
          code={`<Stack gap={2}>
  <div>Item 1</div>
  <div>Item 2</div>
</Stack>

<Stack gap="24px">
  <div>Item 1</div>
  <div>Item 2</div>
</Stack>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Alignment"
        description="Control how children align across the stack's cross axis."
      >
        <DocsPreview title="Alignment options">
          <div className="infinity-doc-stack-examples">
            {(["start", "center", "end", "stretch", "baseline"] as const).map(
              (alignment) => (
                <div key={alignment}>
                  <p className="infinity-doc-example-label">{alignment}</p>
                  <Stack
                    direction="row"
                    gap={2}
                    align={alignment}
                    style={{
                      minHeight: "100px",
                      padding: "12px",
                      border: "1px dashed var(--infinity-color-border, #cbd5e1)",
                      borderRadius: "8px",
                    }}
                  >
                    <StackItem>Short</StackItem>
                    <div
                      style={{
                        ...itemStyle,
                        paddingTop: "28px",
                        paddingBottom: "28px",
                      }}
                    >
                      Taller item
                    </div>
                    <StackItem>Short</StackItem>
                  </Stack>
                </div>
              )
            )}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Alignment"
          code={`<Stack
  direction="row"
  align="center"
  gap={3}
>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Stack>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Justification"
        description="Distribute available space between items along the main axis."
      >
        <DocsPreview title="Justification options">
          <div className="infinity-doc-stack-examples">
            {(
              ["start", "center", "end", "between", "around", "evenly"] as const
            ).map((justification) => (
              <div key={justification}>
                <p className="infinity-doc-example-label">{justification}</p>
                <Stack
                  direction="row"
                  justify={justification}
                  gap={2}
                  style={{
                    minHeight: "64px",
                    padding: "8px",
                    border: "1px dashed var(--infinity-color-border, #cbd5e1)",
                    borderRadius: "8px",
                  }}
                >
                  <StackItem>One</StackItem>
                  <StackItem>Two</StackItem>
                  <StackItem>Three</StackItem>
                </Stack>
              </div>
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Justification"
          code={`<Stack
  direction="row"
  justify="between"
  gap={3}
>
  <div>Start</div>
  <div>Middle</div>
  <div>End</div>
</Stack>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Wrapping and reverse"
        description="Allow items to wrap onto multiple lines or reverse their visual direction."
      >
        <DocsPreview title="Wrapping">
          <Stack
            direction="row"
            gap={2}
            wrap
            style={{
              padding: "12px",
              border: "1px dashed var(--infinity-color-border, #cbd5e1)",
              borderRadius: "8px",
            }}
          >
            {Array.from({ length: 8 }, (_, index) => (
              <div key={index} style={{ minWidth: "100px" }}>
                <StackItem>Item {index + 1}</StackItem>
              </div>
            ))}
          </Stack>
        </DocsPreview>

        <DocsPreview title="Reverse direction">
          <div className="infinity-doc-stack-examples">
            <div>
              <p className="infinity-doc-example-label">Normal order</p>
              <Stack direction="row" gap={2}>
                <StackItem>1</StackItem>
                <StackItem>2</StackItem>
                <StackItem>3</StackItem>
              </Stack>
            </div>

            <div>
              <p className="infinity-doc-example-label">Reverse order</p>
              <Stack direction="row" gap={2} reverse>
                <StackItem>1</StackItem>
                <StackItem>2</StackItem>
                <StackItem>3</StackItem>
              </Stack>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Wrapping and reverse"
          code={`<Stack direction="row" gap={2} wrap>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
  <div>Item 4</div>
</Stack>

<Stack direction="row" gap={2} reverse>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Stack>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Dividers"
        description="Insert content between consecutive children. Dividers are not added before the first or after the last child."
      >
        <DocsPreview title="Divider examples">
          <div className="infinity-doc-stack-examples">
            <div>
              <p className="infinity-doc-example-label">Horizontal divider</p>
              <Stack
                direction="column"
                gap={3}
                divider={<span className="infinity-doc-stack-divider-line" />}
              >
                <StackItem>First item</StackItem>
                <StackItem>Second item</StackItem>
                <StackItem>Third item</StackItem>
              </Stack>
            </div>

            <div>
              <p className="infinity-doc-example-label">Text divider</p>
              <Stack
                direction="row"
                gap={3}
                align="center"
                divider={<span className="infinity-doc-stack-divider-text">|</span>}
              >
                <strong>Home</strong>
                <strong>Products</strong>
                <strong>Contact</strong>
              </Stack>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Dividers"
          code={`<Stack
  direction="column"
  gap={3}
  divider={<hr />}
>
  <div>First item</div>
  <div>Second item</div>
  <div>Third item</div>
</Stack>

<Stack
  direction="row"
  gap={3}
  divider={<span>|</span>}
>
  <span>Home</span>
  <span>Products</span>
  <span>Contact</span>
</Stack>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Responsive direction"
        description="Change the stack direction at configured responsive breakpoints using responsiveDirection."
      >
        <DocsPreview
          title="Responsive stack"
          description="This example starts vertically and changes to a row at the configured breakpoints. Resize the browser to test it."
        >
          <Stack
            direction="column"
            gap={3}
            responsiveDirection={{
              sm: "column",
              md: "row",
              lg: "row",
            }}
          >
            <StackItem>Navigation</StackItem>
            <StackItem>Main content</StackItem>
            <StackItem>Sidebar</StackItem>
          </Stack>
        </DocsPreview>

        <DocsCodeBlock
          title="Responsive direction"
          code={`<Stack
  direction="column"
  gap={3}
  responsiveDirection={{
    sm: "column",
    md: "row",
    lg: "row",
    xl: "row",
  }}
>
  <div>Navigation</div>
  <div>Main content</div>
  <div>Sidebar</div>
</Stack>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Semantic element"
        description="Use the as prop to render an appropriate HTML element while retaining the Stack layout behavior."
      >
        <DocsCodeBlock
          title="Semantic stack"
          code={`import { Stack } from "@infinity/ui";

export function NavigationExample() {
  return (
    <Stack
      as="nav"
      direction="row"
      gap={3}
      aria-label="Main navigation"
    >
      <a href="/">Home</a>
      <a href="/products">Products</a>
      <a href="/contact">Contact</a>
    </Stack>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="API reference"
        description="Complete list of Stack component properties."
      >
        <DocsPropsTable
          props={stackProps}
          note="Stack supports standard HTML attributes through HTMLAttributes<HTMLElement> and forwards its ref to the rendered element."
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage guidelines"
        description="Recommendations for building consistent layouts with Stack."
      >
        <ul className="infinity-doc-guidelines">
          <li>Use column direction for vertically arranged content and row direction for horizontal groups.</li>
          <li>Use the numeric gap scale for consistent spacing across your application.</li>
          <li>Use string gap values when a specific CSS measurement is needed.</li>
          <li>Use justify to distribute available space along the main axis.</li>
          <li>Use align to control cross-axis positioning.</li>
          <li>Use wrap when horizontal items should flow onto additional lines.</li>
          <li>Use responsiveDirection to adapt layouts at different breakpoints.</li>
          <li>Use dividers for visual separation between adjacent children.</li>
        </ul>
      </DocsSection>
    </div>
  );
}
