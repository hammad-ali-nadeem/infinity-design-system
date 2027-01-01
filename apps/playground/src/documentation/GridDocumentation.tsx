import { Grid } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const gridItemStyle: React.CSSProperties = {
  padding: "20px",
  borderRadius: "8px",
  background: "var(--infinity-color-primary-subtle, #eef2ff)",
  color: "var(--infinity-color-text, #3730a3)",
  textAlign: "center",
  fontWeight: 600,
  border: "1px solid var(--infinity-color-border, #c7d2fe)",
};

function GridItem({ children }: { children: React.ReactNode }) {
  return <div style={gridItemStyle}>{children}</div>;
}

const gridProps: DocsProp[] = [
  {
    name: "as",
    type: "ElementType",
    defaultValue: '"div"',
    description: "Changes the HTML element or React component rendered by the Grid.",
  },
  {
    name: "columns",
    type: 'number | "auto"',
    defaultValue: "1",
    description: "Sets the number of columns, or uses automatic responsive column sizing.",
  },
  {
    name: "rows",
    type: "number",
    defaultValue: "undefined",
    description: "Sets the number of grid rows.",
  },
  {
    name: "gap",
    type: "number | string",
    defaultValue: "16",
    description: "Sets the default spacing between rows and columns. Numeric values are interpreted as pixels.",
  },
  {
    name: "rowGap",
    type: "number | string",
    defaultValue: "undefined",
    description: "Overrides the vertical spacing between rows.",
  },
  {
    name: "columnGap",
    type: "number | string",
    defaultValue: "undefined",
    description: "Overrides the horizontal spacing between columns.",
  },
  {
    name: "minColumnWidth",
    type: "number | string",
    defaultValue: '"220px"',
    description: "Sets the minimum width for columns when columns is set to auto.",
  },
  {
    name: "sm",
    type: 'number | "auto"',
    defaultValue: "undefined",
    description: "Sets the column configuration at the small responsive breakpoint.",
  },
  {
    name: "md",
    type: 'number | "auto"',
    defaultValue: "undefined",
    description: "Sets the column configuration at the medium responsive breakpoint.",
  },
  {
    name: "lg",
    type: 'number | "auto"',
    defaultValue: "undefined",
    description: "Sets the column configuration at the large responsive breakpoint.",
  },
  {
    name: "xl",
    type: 'number | "auto"',
    defaultValue: "undefined",
    description: "Sets the column configuration at the extra-large responsive breakpoint.",
  },
  {
    name: "alignItems",
    type: '"start" | "center" | "end" | "stretch"',
    defaultValue: '"stretch"',
    description: "Controls the alignment of grid items along the block axis.",
  },
  {
    name: "justifyItems",
    type: '"start" | "center" | "end" | "stretch"',
    defaultValue: '"stretch"',
    description: "Controls the alignment of items along the inline axis.",
  },
  {
    name: "justifyContent",
    type: '"start" | "center" | "end" | "between" | "around" | "evenly"',
    defaultValue: '"start"',
    description: "Controls how the grid tracks are distributed along the inline axis.",
  },
  {
    name: "autoFlow",
    type: '"row" | "column" | "dense" | "row dense" | "column dense"',
    defaultValue: '"row"',
    description: "Controls how automatically placed grid items flow.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "The content rendered inside the grid.",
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

export default function GridDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Layout"
        title="Grid"
        description="A flexible CSS Grid layout component for creating structured, responsive columns and rows with configurable spacing, alignment, and item flow."
        metadata={["Responsive layout", "CSS Grid", "Ref forwarding"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Create a grid by specifying the number of columns. Grid items are placed automatically in the available cells."
      >
        <DocsPreview title="Two-column grid">
          <Grid columns={2} gap={16}>
            <GridItem>Item 1</GridItem>
            <GridItem>Item 2</GridItem>
            <GridItem>Item 3</GridItem>
            <GridItem>Item 4</GridItem>
          </Grid>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic grid"
          code={`import { Grid } from "@infinity/ui";

export function GridExample() {
  return (
    <Grid columns={2} gap={16}>
      <div>Item 1</div>
      <div>Item 2</div>
      <div>Item 3</div>
      <div>Item 4</div>
    </Grid>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Column configurations"
        description="Use a fixed number of columns or let the grid automatically calculate the number of columns based on available space."
      >
        <DocsPreview title="Fixed columns">
          <div className="infinity-doc-grid-examples">
            <div>
              <p className="infinity-doc-example-label">Two columns</p>
              <Grid columns={2} gap={12}>
                <GridItem>1</GridItem>
                <GridItem>2</GridItem>
                <GridItem>3</GridItem>
                <GridItem>4</GridItem>
              </Grid>
            </div>

            <div>
              <p className="infinity-doc-example-label">Three columns</p>
              <Grid columns={3} gap={12}>
                <GridItem>1</GridItem>
                <GridItem>2</GridItem>
                <GridItem>3</GridItem>
                <GridItem>4</GridItem>
                <GridItem>5</GridItem>
                <GridItem>6</GridItem>
              </Grid>
            </div>

            <div>
              <p className="infinity-doc-example-label">Four columns</p>
              <Grid columns={4} gap={12}>
                <GridItem>1</GridItem>
                <GridItem>2</GridItem>
                <GridItem>3</GridItem>
                <GridItem>4</GridItem>
              </Grid>
            </div>
          </div>
        </DocsPreview>

        <DocsPreview
          title="Automatic columns"
          description="The auto configuration uses minColumnWidth to determine how many columns fit in the available space."
        >
          <Grid columns="auto" minColumnWidth="140px" gap={12}>
            <GridItem>Item 1</GridItem>
            <GridItem>Item 2</GridItem>
            <GridItem>Item 3</GridItem>
            <GridItem>Item 4</GridItem>
          </Grid>
        </DocsPreview>

        <DocsCodeBlock
          title="Column configurations"
          code={`import { Grid } from "@infinity/ui";

export function GridColumnsExample() {
  return (
    <>
      <Grid columns={2} gap={16}>
        <div>Item 1</div>
        <div>Item 2</div>
      </Grid>

      <Grid
        columns="auto"
        minColumnWidth="220px"
        gap={16}
      >
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
        <div>Item 4</div>
      </Grid>
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Responsive columns"
        description="Configure different column counts for small, medium, large, and extra-large responsive breakpoints."
      >
        <DocsPreview
          title="Responsive grid"
          description="Resize the preview area or browser to see the grid adapt to its configured breakpoints."
        >
          <Grid
            columns={1}
            sm={2}
            md={3}
            lg={4}
            gap={12}
          >
            <GridItem>Item 1</GridItem>
            <GridItem>Item 2</GridItem>
            <GridItem>Item 3</GridItem>
            <GridItem>Item 4</GridItem>
            <GridItem>Item 5</GridItem>
            <GridItem>Item 6</GridItem>
            <GridItem>Item 7</GridItem>
            <GridItem>Item 8</GridItem>
          </Grid>
        </DocsPreview>

        <DocsCodeBlock
          title="Responsive configuration"
          code={`import { Grid } from "@infinity/ui";

export function ResponsiveGrid() {
  return (
    <Grid
      columns={1}
      sm={2}
      md={3}
      lg={4}
      xl={4}
      gap={16}
    >
      <div>Item 1</div>
      <div>Item 2</div>
      <div>Item 3</div>
      <div>Item 4</div>
      <div>Item 5</div>
      <div>Item 6</div>
    </Grid>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Spacing"
        description="Control the space between grid items using a single gap value or separate row and column gaps."
      >
        <DocsPreview title="Different spacing configurations">
          <div className="infinity-doc-grid-examples">
            <div>
              <p className="infinity-doc-example-label">Default gap</p>
              <Grid columns={2}>
                <GridItem>1</GridItem>
                <GridItem>2</GridItem>
                <GridItem>3</GridItem>
                <GridItem>4</GridItem>
              </Grid>
            </div>

            <div>
              <p className="infinity-doc-example-label">Separate row and column gaps</p>
              <Grid columns={2} rowGap={24} columnGap={8}>
                <GridItem>1</GridItem>
                <GridItem>2</GridItem>
                <GridItem>3</GridItem>
                <GridItem>4</GridItem>
              </Grid>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Grid spacing"
          code={`import { Grid } from "@infinity/ui";

export function GridSpacing() {
  return (
    <>
      <Grid columns={2} gap={24}>
        <div>Item 1</div>
        <div>Item 2</div>
      </Grid>

      <Grid
        columns={2}
        rowGap={24}
        columnGap={12}
      >
        <div>Item 1</div>
        <div>Item 2</div>
        <div>Item 3</div>
        <div>Item 4</div>
      </Grid>
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Alignment"
        description="Configure how grid items are aligned inside their cells and how grid tracks are distributed within the container."
      >
        <DocsPreview title="Item alignment">
          <div className="infinity-doc-grid-examples">
            <div>
              <p className="infinity-doc-example-label">Center alignment</p>
              <Grid
                columns={2}
                gap={12}
                alignItems="center"
                justifyItems="center"
              >
                <GridItem>Short</GridItem>
                <GridItem>Item 2</GridItem>
                <GridItem>Item 3</GridItem>
                <GridItem>Item 4</GridItem>
              </Grid>
            </div>

            <div>
              <p className="infinity-doc-example-label">End alignment</p>
              <Grid
                columns={2}
                gap={12}
                alignItems="end"
                justifyItems="end"
              >
                <GridItem>Short</GridItem>
                <GridItem>Item 2</GridItem>
                <GridItem>Item 3</GridItem>
                <GridItem>Item 4</GridItem>
              </Grid>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Grid alignment"
          code={`import { Grid } from "@infinity/ui";

export function GridAlignment() {
  return (
    <Grid
      columns={3}
      gap={16}
      alignItems="center"
      justifyItems="center"
      justifyContent="center"
    >
      <div>Item 1</div>
      <div>Item 2</div>
      <div>Item 3</div>
    </Grid>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Rows and auto flow"
        description="Define a row configuration and control the direction in which automatically placed items fill the grid."
      >
        <DocsPreview title="Automatic item flow">
          <div className="infinity-doc-grid-examples">
            <div>
              <p className="infinity-doc-example-label">Row flow</p>
              <Grid columns={3} autoFlow="row" gap={8}>
                <GridItem>1</GridItem>
                <GridItem>2</GridItem>
                <GridItem>3</GridItem>
                <GridItem>4</GridItem>
                <GridItem>5</GridItem>
                <GridItem>6</GridItem>
              </Grid>
            </div>

            <div>
              <p className="infinity-doc-example-label">Column flow</p>
              <Grid columns={3} rows={2} autoFlow="column" gap={8}>
                <GridItem>1</GridItem>
                <GridItem>2</GridItem>
                <GridItem>3</GridItem>
                <GridItem>4</GridItem>
                <GridItem>5</GridItem>
                <GridItem>6</GridItem>
              </Grid>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Grid auto flow"
          code={`import { Grid } from "@infinity/ui";

export function GridFlow() {
  return (
    <Grid
      columns={3}
      rows={2}
      autoFlow="column"
      gap={16}
    >
      <div>Item 1</div>
      <div>Item 2</div>
      <div>Item 3</div>
      <div>Item 4</div>
      <div>Item 5</div>
      <div>Item 6</div>
    </Grid>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Custom element and styles"
        description="Use the as prop to render a semantic HTML element and pass custom styles or native HTML attributes."
      >
        <DocsCodeBlock
          title="Semantic grid"
          code={`import { Grid } from "@infinity/ui";

export function SemanticGrid() {
  return (
    <Grid
      as="section"
      columns={2}
      gap={20}
      className="custom-grid"
      aria-label="Product collection"
    >
      <article>Product 1</article>
      <article>Product 2</article>
      <article>Product 3</article>
      <article>Product 4</article>
    </Grid>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="API reference"
        description="Complete list of Grid component properties."
      >
        <DocsPropsTable
          props={gridProps}
          note="Grid also supports standard HTML attributes through HTMLAttributes<HTMLElement> and forwards its ref to the rendered element."
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Usage guidelines"
        description="Recommendations for building consistent and responsive layouts."
      >
        <ul className="infinity-doc-guidelines">
          <li>Use fixed columns when the layout requires a predictable number of columns.</li>
          <li>Use columns=&quot;auto&quot; when the layout should adapt naturally to available space.</li>
          <li>Set minColumnWidth when using automatic columns to control the minimum item width.</li>
          <li>Use responsive props when layouts need different column counts at different screen sizes.</li>
          <li>Use rowGap and columnGap when vertical and horizontal spacing need to differ.</li>
          <li>Choose semantic elements with the as prop when the grid represents a meaningful page section.</li>
          <li>Use autoFlow=&quot;dense&quot; only when filling available grid spaces is more important than preserving visual item order.</li>
        </ul>
      </DocsSection>
    </div>
  );
}