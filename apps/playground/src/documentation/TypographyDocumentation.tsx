
import {
  Text,
  Heading,
  Caption,
  Code,
  Blockquote,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const typographyProps: DocsProp[] = [
  {
    name: "size",
    type: '"xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl"',
    defaultValue: "md",
    description: "Controls the font size.",
  },
  {
    name: "weight",
    type: '"regular" | "medium" | "semibold" | "bold"',
    defaultValue: "regular",
    description: "Controls the font weight.",
  },
  {
    name: "color",
    type: '"default" | "secondary" | "muted" | "primary" | "success" | "warning" | "danger" | "info"',
    defaultValue: "default",
    description: "Sets the semantic text color.",
  },
  {
    name: "align",
    type: '"left" | "center" | "right"',
    defaultValue: "left",
    description: "Controls text alignment.",
  },
  {
    name: "transform",
    type: '"none" | "uppercase" | "lowercase" | "capitalize"',
    defaultValue: "none",
    description: "Transforms the text.",
  },
  {
    name: "italic",
    type: "boolean",
    defaultValue: "false",
    description: "Displays italic text.",
  },
  {
    name: "underline",
    type: "boolean",
    defaultValue: "false",
    description: "Underlines the text.",
  },
  {
    name: "truncate",
    type: "boolean",
    defaultValue: "false",
    description: "Truncates text with an ellipsis.",
  },
  {
    name: "lineClamp",
    type: "number",
    defaultValue: "undefined",
    description: "Limits text to a specified number of lines.",
  },
];

const headingProps: DocsProp[] = [
  {
    name: "level",
    type: "1 | 2 | 3 | 4 | 5 | 6",
    defaultValue: "2",
    description: "Sets the semantic heading level.",
  },
  ...typographyProps,
];

export default function TypographyDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="General"
        title="Typography"
        description="A consistent typography system for headings, body text, captions, code, and quotations. Built to establish clear visual hierarchy throughout your interface."
        metadata={["Text styles", "Semantic headings", "Geist font"]}
      />

      <DocsSection
        number="01"
        title="Text"
        description="Use Text for general content, paragraphs, descriptions, and supporting information."
      >
        <DocsPreview title="Text sizes">
          <div className="infinity-doc-typography-stack">
            <Text size="xs">Extra small text</Text>
            <Text size="sm">Small text</Text>
            <Text size="md">Medium text — the default body size</Text>
            <Text size="lg">Large text</Text>
            <Text size="xl">Extra large text</Text>
            <Text size="2xl">2XL text</Text>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Text sizes"
          code={`import { Text } from "@infinity/ui";

<Text size="xs">Extra small text</Text>
<Text size="sm">Small text</Text>
<Text size="md">Medium text</Text>
<Text size="lg">Large text</Text>
<Text size="xl">Extra large text</Text>
<Text size="2xl">2XL text</Text>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Headings"
        description="Use semantic heading levels to structure page content and maintain an accessible document hierarchy."
      >
        <DocsPreview title="Heading levels">
          <div className="infinity-doc-typography-stack">
            <Heading level={1}>Heading level 1</Heading>
            <Heading level={2}>Heading level 2</Heading>
            <Heading level={3}>Heading level 3</Heading>
            <Heading level={4}>Heading level 4</Heading>
            <Heading level={5}>Heading level 5</Heading>
            <Heading level={6}>Heading level 6</Heading>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Heading levels"
          code={`import { Heading } from "@infinity/ui";

<Heading level={1}>Page title</Heading>
<Heading level={2}>Section title</Heading>
<Heading level={3}>Subsection title</Heading>
<Heading level={4}>Heading level 4</Heading>
<Heading level={5}>Heading level 5</Heading>
<Heading level={6}>Heading level 6</Heading>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Font weights"
        description="Control the emphasis of text using the available font weights."
      >
        <DocsPreview title="Available weights">
          <div className="infinity-doc-typography-stack">
            <Text weight="regular">Regular — 400</Text>
            <Text weight="medium">Medium — 500</Text>
            <Text weight="semibold">Semibold — 600</Text>
            <Text weight="bold">Bold — 700</Text>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Font weights"
          code={`<Text weight="regular">Regular text</Text>
<Text weight="medium">Medium text</Text>
<Text weight="semibold">Semibold text</Text>
<Text weight="bold">Bold text</Text>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Text colors"
        description="Use semantic colors to communicate hierarchy, status, and emphasis."
      >
        <DocsPreview title="Color variants">
          <div className="infinity-doc-typography-stack">
            <Text color="default">Default text</Text>
            <Text color="secondary">Secondary text</Text>
            <Text color="muted">Muted text</Text>
            <Text color="primary">Primary text</Text>
            <Text color="success">Success text</Text>
            <Text color="warning">Warning text</Text>
            <Text color="danger">Danger text</Text>
            <Text color="info">Informational text</Text>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Text colors"
          code={`<Text color="default">Default</Text>
<Text color="secondary">Secondary</Text>
<Text color="muted">Muted</Text>
<Text color="primary">Primary</Text>
<Text color="success">Success</Text>
<Text color="warning">Warning</Text>
<Text color="danger">Danger</Text>
<Text color="info">Information</Text>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Text alignment and transformation"
        description="Control alignment and capitalization without creating custom CSS classes."
      >
        <DocsPreview title="Alignment">
          <div className="infinity-doc-typography-stack">
            <Text align="left">Left aligned text</Text>
            <Text align="center">Center aligned text</Text>
            <Text align="right">Right aligned text</Text>
          </div>
        </DocsPreview>

        <DocsPreview title="Text transformation">
          <div className="infinity-doc-typography-stack">
            <Text transform="uppercase">Uppercase text</Text>
            <Text transform="lowercase">LOWERCASE TEXT</Text>
            <Text transform="capitalize">capitalized text example</Text>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Alignment and transformation"
          code={`<Text align="left">Left aligned</Text>
<Text align="center">Center aligned</Text>
<Text align="right">Right aligned</Text>

<Text transform="uppercase">Uppercase text</Text>
<Text transform="lowercase">LOWERCASE TEXT</Text>
<Text transform="capitalize">capitalized text</Text>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Inline text styles"
        description="Apply additional emphasis and control how long text is displayed."
      >
        <DocsPreview title="Inline styles">
          <div className="infinity-doc-typography-stack">
            <Text italic>Italic text</Text>
            <Text underline>Underlined text</Text>
            <Text weight="bold" color="primary">
              Bold primary text
            </Text>
            <Text truncate>
              This is a long text example that will be truncated when it exceeds the available width.
            </Text>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Inline styles"
          code={`<Text italic>Italic text</Text>
<Text underline>Underlined text</Text>
<Text weight="bold" color="primary">
  Bold primary text
</Text>
<Text truncate>
  Long text that should be truncated...
</Text>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Caption"
        description="Use Caption for small supporting information, timestamps, hints, and metadata."
      >
        <DocsPreview title="Caption examples">
          <div className="infinity-doc-typography-stack">
            <Caption>Last updated 5 minutes ago</Caption>
            <Caption color="muted">Optional supporting information</Caption>
            <Caption color="success">Your changes have been saved.</Caption>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Caption"
          code={`import { Caption } from "@infinity/ui";

<Caption>Last updated 5 minutes ago</Caption>
<Caption color="muted">Supporting information</Caption>
<Caption color="success">
  Your changes have been saved.
</Caption>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Code"
        description="Display inline code snippets or block-level code content."
      >
        <DocsPreview title="Inline code">
          <Text>
            Install the package using <Code>pnpm install</Code> before running the project.
          </Text>
        </DocsPreview>

        <DocsPreview title="Block code">
          <Code block>
            {`import { Button } from "@infinity/ui";

export function Example() {
  return <Button>Continue</Button>;
}`}
          </Code>
        </DocsPreview>

        <DocsCodeBlock
          title="Code examples"
          code={`import { Code } from "@infinity/ui";

// Inline code
<Code>pnpm install</Code>

// Block code
<Code block>
  {"import { Button } from '@infinity/ui';"}
</Code>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Blockquote"
        description="Use Blockquote to highlight quotations, important statements, and referenced content."
      >
        <DocsPreview title="Default blockquote">
          <Blockquote>
            Good design is not just about how something looks. It is about how clearly and effectively it communicates.
          </Blockquote>
        </DocsPreview>

        <DocsPreview title="Blockquote with citation">
          <Blockquote cite="Design principle">
            Consistency creates familiarity, and familiarity makes interfaces easier to use.
          </Blockquote>
        </DocsPreview>

        <DocsCodeBlock
          title="Blockquote"
          code={`import { Blockquote } from "@infinity/ui";

<Blockquote>
  Good design communicates clearly.
</Blockquote>

<Blockquote cite="Design principle">
  Consistency creates familiarity.
</Blockquote>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="API reference"
        description="Available properties for the typography components."
      >
        <h3 className="infinity-doc-subheading">Text, Caption, Code and Blockquote</h3>
        <DocsPropsTable props={typographyProps} />

        <h3 className="infinity-doc-subheading">Heading</h3>
        <DocsPropsTable props={headingProps} />

        <h3 className="infinity-doc-subheading">Code-specific property</h3>
        <DocsPropsTable
          props={[
            {
              name: "block",
              type: "boolean",
              defaultValue: "false",
              description: "Displays code as a block instead of inline.",
            },
          ]}
        />

        <h3 className="infinity-doc-subheading">Blockquote-specific property</h3>
        <DocsPropsTable
          props={[
            {
              name: "cite",
              type: "string",
              defaultValue: "undefined",
              description: "Optional citation or source attribution.",
            },
          ]}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage guidelines"
        description="Recommended practices for maintaining readable and consistent typography."
      >
        <div className="infinity-doc-guidelines">
          <div>
            <strong>Use semantic headings</strong>
            <p>Choose heading levels according to document structure, not just visual size.</p>
          </div>
          <div>
            <strong>Keep body text readable</strong>
            <p>Use consistent sizes and weights for paragraphs and descriptions.</p>
          </div>
          <div>
            <strong>Use colors with meaning</strong>
            <p>Reserve success, warning, danger, and info colors for meaningful communication.</p>
          </div>
          <div>
            <strong>Use captions for supporting details</strong>
            <p>Keep secondary information visually distinct without competing with primary content.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
