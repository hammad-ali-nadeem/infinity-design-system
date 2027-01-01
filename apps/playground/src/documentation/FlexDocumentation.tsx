
import { Flex, FlexItem } from "@infinity/ui";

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

function FlexBox({ children }: { children: React.ReactNode }) {
  return <div style={itemStyle}>{children}</div>;
}

const flexProps: DocsProp[] = [
  {
    name: "as",
    type: "ElementType",
    defaultValue: '"div"',
    description: "HTML element or React component rendered as the flex container.",
  },
  {
    name: "direction",
    type: '"row" | "row-reverse" | "column" | "column-reverse"',
    defaultValue: '"row"',
    description: "Controls the main direction and ordering of flex items.",
  },
  {
    name: "wrap",
    type: 'boolean | "reverse"',
    defaultValue: "false",
    description: "Controls whether items wrap onto multiple lines and whether wrapped lines are reversed.",
  },
  {
    name: "inline",
    type: "boolean",
    defaultValue: "false",
    description: "Uses inline-flex behavior instead of a block-level flex container.",
  },
  {
    name: "gap",
    type: "number | string",
    defaultValue: "4",
    description: "Sets spacing between items. Numeric values are multiplied by 4px; string values are used directly.",
  },
  {
    name: "rowGap",
    type: "number | string",
    defaultValue: "undefined",
    description: "Overrides vertical spacing between flex rows.",
  },
  {
    name: "columnGap",
    type: "number | string",
    defaultValue: "undefined",
    description: "Overrides horizontal spacing between flex columns.",
  },
  {
    name: "align",
    type: '"start" | "center" | "end" | "stretch" | "baseline"',
    defaultValue: '"stretch"',
    description: "Controls cross-axis alignment of flex items.",
  },
  {
    name: "justify",
    type: '"start" | "center" | "end" | "between" | "around" | "evenly"',
    defaultValue: '"start"',
    description: "Controls distribution of items along the main axis.",
  },
  {
    name: "responsiveDirection",
    type: 'Partial<Record<"sm" | "md" | "lg" | "xl", FlexDirection>>',
    defaultValue: "undefined",
    description: "Changes flex direction at configured responsive breakpoints.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Content rendered inside the flex container.",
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

const flexItemProps: DocsProp[] = [
  {
    name: "as",
    type: "ElementType",
    defaultValue: '"div"',
    description: "HTML element or React component rendered as the flex item.",
  },
  {
    name: "grow",
    type: "number",
    defaultValue: "undefined",
    description: "Controls how much the item grows relative to other flex items.",
  },
  {
    name: "shrink",
    type: "number",
    defaultValue: "undefined",
    description: "Controls how much the item shrinks relative to other flex items.",
  },
  {
    name: "basis",
    type: "number | string",
    defaultValue: "undefined",
    description: "Sets the initial main size of the flex item. Numeric values are interpreted as pixels.",
  },
  {
    name: "alignSelf",
    type: '"auto" | "start" | "center" | "end" | "stretch" | "baseline"',
    defaultValue: '"auto"',
    description: "Overrides the container alignment for this individual item.",
  },
  {
    name: "order",
    type: "number",
    defaultValue: "undefined",
    description: "Controls the visual order of the flex item.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Content rendered inside the flex item.",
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

export default function FlexDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Layout"
        title="Flex"
        description="A flexible layout system for arranging content horizontally or vertically, distributing available space, controlling wrapping, and configuring individual flex items."
        metadata={["Flexbox layout", "Responsive direction", "FlexItem"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Flex creates a horizontal layout by default. Arrange children using the direction property."
      >
        <DocsPreview title="Horizontal layout">
          <Flex gap={3}>
            <FlexBox>Item 1</FlexBox>
            <FlexBox>Item 2</FlexBox>
            <FlexBox>Item 3</FlexBox>
          </Flex>
        </DocsPreview>

        <DocsPreview title="Vertical layout">
          <Flex direction="column" gap={3}>
            <FlexBox>Item 1</FlexBox>
            <FlexBox>Item 2</FlexBox>
            <FlexBox>Item 3</FlexBox>
          </Flex>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Flex"
          code={`import { Flex } from "@infinity/ui";

export function FlexExample() {
  return (
    <>
      <Flex direction="row" gap={3}>
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </Flex>

      <Flex direction="column" gap={3}>
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
      </Flex>
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Direction"
        description="Choose the direction and ordering of items using row, row-reverse, column, or column-reverse."
      >
        <DocsPreview title="Direction options">
          <div className="infinity-doc-flex-examples">
            {(
              ["row", "row-reverse", "column", "column-reverse"] as const
            ).map((direction) => (
              <div key={direction}>
                <p className="infinity-doc-example-label">{direction}</p>
                <Flex
                  direction={direction}
                  gap={2}
                  style={{
                    minHeight: direction.includes("column") ? "180px" : undefined,
                  }}
                >
                  <FlexBox>1</FlexBox>
                  <FlexBox>2</FlexBox>
                  <FlexBox>3</FlexBox>
                </Flex>
              </div>
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Flex direction"
          code={`<Flex direction="row" gap={3}>
  <div>Item 1</div>
  <div>Item 2</div>
</Flex>

<Flex direction="row-reverse" gap={3}>
  <div>Item 1</div>
  <div>Item 2</div>
</Flex>

<Flex direction="column" gap={3}>
  <div>Item 1</div>
  <div>Item 2</div>
</Flex>

<Flex direction="column-reverse" gap={3}>
  <div>Item 1</div>
  <div>Item 2</div>
</Flex>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Wrapping"
        description="Allow flex items to wrap onto additional lines when the available space is insufficient."
      >
        <DocsPreview title="Wrap options">
          <div className="infinity-doc-flex-examples">
            <div>
              <p className="infinity-doc-example-label">No wrapping</p>
              <Flex gap={2}>
                {Array.from({ length: 5 }, (_, index) => (
                  <div key={index} style={{ minWidth: "100px" }}>
                    <FlexBox>Item {index + 1}</FlexBox>
                  </div>
                ))}
              </Flex>
            </div>

            <div>
              <p className="infinity-doc-example-label">Wrap enabled</p>
              <Flex gap={2} wrap>
                {Array.from({ length: 5 }, (_, index) => (
                  <div key={index} style={{ minWidth: "100px" }}>
                    <FlexBox>Item {index + 1}</FlexBox>
                  </div>
                ))}
              </Flex>
            </div>

            <div>
              <p className="infinity-doc-example-label">Reverse wrapping</p>
              <Flex gap={2} wrap="reverse">
                {Array.from({ length: 5 }, (_, index) => (
                  <div key={index} style={{ minWidth: "100px" }}>
                    <FlexBox>Item {index + 1}</FlexBox>
                  </div>
                ))}
              </Flex>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Wrapping"
          code={`<Flex wrap={false} gap={3}>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Flex>

<Flex wrap gap={3}>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Flex>

<Flex wrap="reverse" gap={3}>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Flex>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Spacing"
        description="Set consistent spacing between items or customize row and column gaps independently."
      >
        <DocsPreview title="Spacing options">
          <div className="infinity-doc-flex-examples">
            <div>
              <p className="infinity-doc-example-label">Small gap</p>
              <Flex gap={1}>
                <FlexBox>One</FlexBox>
                <FlexBox>Two</FlexBox>
                <FlexBox>Three</FlexBox>
              </Flex>
            </div>

            <div>
              <p className="infinity-doc-example-label">Large gap</p>
              <Flex gap={6}>
                <FlexBox>One</FlexBox>
                <FlexBox>Two</FlexBox>
                <FlexBox>Three</FlexBox>
              </Flex>
            </div>

            <div>
              <p className="infinity-doc-example-label">Separate row and column gaps</p>
              <Flex
                wrap
                rowGap={5}
                columnGap={2}
                style={{ maxWidth: "360px" }}
              >
                {Array.from({ length: 6 }, (_, index) => (
                  <FlexBox key={index}>Item {index + 1}</FlexBox>
                ))}
              </Flex>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Flex spacing"
          code={`<Flex gap={4}>
  <div>Item 1</div>
  <div>Item 2</div>
</Flex>

<Flex
  wrap
  rowGap={5}
  columnGap={2}
>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Flex>

<Flex gap="24px">
  <div>Item 1</div>
  <div>Item 2</div>
</Flex>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Alignment"
        description="Control how flex items align along the cross axis."
      >
        <DocsPreview title="Alignment options">
          <div className="infinity-doc-flex-examples">
            {(["start", "center", "end", "stretch", "baseline"] as const).map(
              (alignment) => (
                <div key={alignment}>
                  <p className="infinity-doc-example-label">{alignment}</p>
                  <Flex
                    align={alignment}
                    gap={2}
                    style={{
                      minHeight: "110px",
                      padding: "12px",
                      border: "1px dashed var(--infinity-color-border, #cbd5e1)",
                      borderRadius: "8px",
                    }}
                  >
                    <FlexBox>Short</FlexBox>
                    <div
                      style={{
                        ...itemStyle,
                        paddingTop: "28px",
                        paddingBottom: "28px",
                      }}
                    >
                      Taller
                    </div>
                    <FlexBox>Short</FlexBox>
                  </Flex>
                </div>
              )
            )}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Alignment"
          code={`<Flex
  direction="row"
  align="center"
  gap={3}
>
  <div>Item 1</div>
  <div>Item 2</div>
  <div>Item 3</div>
</Flex>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Justification"
        description="Distribute available space between flex items along the main axis."
      >
        <DocsPreview title="Justification options">
          <div className="infinity-doc-flex-examples">
            {(
              ["start", "center", "end", "between", "around", "evenly"] as const
            ).map((justification) => (
              <div key={justification}>
                <p className="infinity-doc-example-label">{justification}</p>
                <Flex
                  justify={justification}
                  gap={2}
                  style={{
                    minHeight: "64px",
                    padding: "8px",
                    border: "1px dashed var(--infinity-color-border, #cbd5e1)",
                    borderRadius: "8px",
                  }}
                >
                  <FlexBox>One</FlexBox>
                  <FlexBox>Two</FlexBox>
                  <FlexBox>Three</FlexBox>
                </Flex>
              </div>
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Justification"
          code={`<Flex
  justify="between"
  align="center"
>
  <div>Start</div>
  <div>Middle</div>
  <div>End</div>
</Flex>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Inline flex"
        description="Use inline mode when the flex container should participate in inline layout rather than occupying a block-level row."
      >
        <DocsPreview title="Inline flex">
          <div style={{ lineHeight: 2.5 }}>
            Text before{" "}
            <Flex inline gap={2} align="center">
              <FlexBox>Inline 1</FlexBox>
              <FlexBox>Inline 2</FlexBox>
            </Flex>{" "}
            text after.
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Inline flex"
          code={`<p>
  Text before{" "}
  <Flex inline gap={2} align="center">
    <span>Inline item 1</span>
    <span>Inline item 2</span>
  </Flex>{" "}
  text after.
</p>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Responsive direction"
        description="Configure different flex directions at responsive breakpoints."
      >
        <DocsPreview
          title="Responsive flex"
          description="The example starts as a column and changes to a row at the medium breakpoint."
        >
          <Flex
            direction="column"
            responsiveDirection={{
              md: "row",
              lg: "row",
            }}
            gap={3}
          >
            <FlexBox>Navigation</FlexBox>
            <FlexItem grow={1}>
              <FlexBox>Main content</FlexBox>
            </FlexItem>
            <FlexBox>Sidebar</FlexBox>
          </Flex>
        </DocsPreview>

        <DocsCodeBlock
          title="Responsive direction"
          code={`<Flex
  direction="column"
  responsiveDirection={{
    sm: "column",
    md: "row",
    lg: "row",
    xl: "row",
  }}
  gap={3}
>
  <div>Navigation</div>
  <div>Main content</div>
  <div>Sidebar</div>
</Flex>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="FlexItem"
        description="Use FlexItem to control how individual children grow, shrink, align, and participate in the layout."
      >
        <DocsPreview title="Grow">
          <Flex gap={2}>
            <FlexItem grow={1}>
              <FlexBox>Grow 1</FlexBox>
            </FlexItem>
            <FlexItem grow={2}>
              <FlexBox>Grow 2</FlexBox>
            </FlexItem>
            <FlexItem grow={1}>
              <FlexBox>Grow 1</FlexBox>
            </FlexItem>
          </Flex>
        </DocsPreview>

        <DocsPreview title="Basis">
          <Flex gap={2}>
            <FlexItem basis="120px">
              <FlexBox>120px</FlexBox>
            </FlexItem>
            <FlexItem grow={1}>
              <FlexBox>Remaining space</FlexBox>
            </FlexItem>
          </Flex>
        </DocsPreview>

        <DocsPreview title="Order">
          <Flex gap={2}>
            <FlexItem order={3}>
              <FlexBox>Original 1</FlexBox>
            </FlexItem>
            <FlexItem order={1}>
              <FlexBox>Original 2</FlexBox>
            </FlexItem>
            <FlexItem order={2}>
              <FlexBox>Original 3</FlexBox>
            </FlexItem>
          </Flex>
        </DocsPreview>

        <DocsCodeBlock
          title="FlexItem properties"
          code={`import { Flex, FlexItem } from "@infinity/ui";

export function FlexItemExample() {
  return (
    <Flex gap={3}>
      <FlexItem grow={1}>
        <div>Flexible item</div>
      </FlexItem>

      <FlexItem grow={2}>
        <div>Twice the growth</div>
      </FlexItem>

      <FlexItem basis="120px">
        <div>Fixed basis</div>
      </FlexItem>
    </Flex>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Individual item alignment"
        description="Override the container's cross-axis alignment for an individual FlexItem."
      >
        <DocsPreview title="alignSelf">
          <Flex
            align="center"
            gap={2}
            style={{
              minHeight: "140px",
              padding: "12px",
              border: "1px dashed var(--infinity-color-border, #cbd5e1)",
              borderRadius: "8px",
            }}
          >
            <FlexItem alignSelf="start">
              <FlexBox>Start</FlexBox>
            </FlexItem>
            <FlexItem alignSelf="center">
              <FlexBox>Center</FlexBox>
            </FlexItem>
            <FlexItem alignSelf="end">
              <FlexBox>End</FlexBox>
            </FlexItem>
            <FlexItem alignSelf="stretch">
              <FlexBox>Stretch</FlexBox>
            </FlexItem>
          </Flex>
        </DocsPreview>

        <DocsCodeBlock
          title="Individual alignment"
          code={`<Flex align="center" gap={3}>
  <FlexItem alignSelf="start">
    <div>Start</div>
  </FlexItem>

  <FlexItem alignSelf="center">
    <div>Center</div>
  </FlexItem>

  <FlexItem alignSelf="end">
    <div>End</div>
  </FlexItem>
</Flex>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Semantic elements"
        description="Use the as property on Flex and FlexItem to render semantic HTML elements."
      >
        <DocsCodeBlock
          title="Semantic layout"
          code={`import { Flex, FlexItem } from "@infinity/ui";

export function SemanticFlex() {
  return (
    <Flex
      as="nav"
      direction="row"
      gap={3}
      aria-label="Main navigation"
    >
      <FlexItem as="a" href="/">
        Home
      </FlexItem>

      <FlexItem as="a" href="/products">
        Products
      </FlexItem>

      <FlexItem as="a" href="/contact">
        Contact
      </FlexItem>
    </Flex>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="API reference"
        description="Complete list of Flex and FlexItem properties."
      >
        <h3 className="infinity-doc-subheading">Flex props</h3>
        <DocsPropsTable
          props={flexProps}
          note="Flex supports standard HTML attributes through HTMLAttributes<HTMLElement> and forwards its ref to the rendered element."
        />

        <h3 className="infinity-doc-subheading">FlexItem props</h3>
        <DocsPropsTable
          props={flexItemProps}
          note="FlexItem also supports standard HTML attributes and forwards its ref to the rendered element."
        />
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage guidelines"
        description="Recommendations for building flexible and maintainable layouts."
      >
        <ul className="infinity-doc-guidelines">
          <li>Use Flex for one-dimensional layouts where items flow along a single main axis.</li>
          <li>Use Grid when you need more control over both rows and columns.</li>
          <li>Use wrap when items should move onto additional lines on smaller containers.</li>
          <li>Use rowGap and columnGap when horizontal and vertical spacing need different values.</li>
          <li>Use responsiveDirection to adapt the layout to different screen sizes.</li>
          <li>Use FlexItem grow and shrink to control how individual items respond to available space.</li>
          <li>Use basis to establish an initial item size.</li>
          <li>Use order carefully because visual order can differ from the document and keyboard navigation order.</li>
        </ul>
      </DocsSection>
    </div>
  );
}
