
import { useState } from "react";
import { RichTextEditor } from "@infinity/ui";
import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicExample = `import { RichTextEditor } from "@infinity/ui";

function Example() {
  return (
    <RichTextEditor
      label="Article content"
      placeholder="Start writing your article..."
      helperText="Write and format your content."
      minHeight={220}
    />
  );
}`;

const controlledExample = `import { useState } from "react";
import { RichTextEditor } from "@infinity/ui";

function Example() {
  const [content, setContent] = useState("<p>Hello world!</p>");

  return (
    <RichTextEditor
      label="Content"
      value={content}
      onChange={setContent}
    />
  );
}`;

const formattingExample = `import { RichTextEditor } from "@infinity/ui";

function Example() {
  return (
    <RichTextEditor
      label="Formatted content"
      defaultValue="<h2>Welcome</h2><p>Start writing here.</p>"
      minHeight={240}
      maxHeight={420}
    />
  );
}`;

const statesExample = `import { RichTextEditor } from "@infinity/ui";

function Example() {
  return (
    <>
      <RichTextEditor
        label="Disabled editor"
        defaultValue="<p>This editor is disabled.</p>"
        disabled
      />

      <RichTextEditor
        label="Read-only editor"
        defaultValue="<p>This content cannot be edited.</p>"
        readOnly
      />

      <RichTextEditor
        label="Editor with error"
        errorMessage="Please provide valid content."
      />
    </>
  );
}`;

const props: DocsProp[] = [
  {
    name: "value",
    type: "string",
    defaultValue: "undefined",
    description: "Controlled editor content as an HTML string.",
  },
  {
    name: "defaultValue",
    type: "string",
    defaultValue: '""',
    description: "Initial HTML content for uncontrolled usage.",
  },
  {
    name: "onChange",
    type: "(value: string) => void",
    defaultValue: "undefined",
    description: "Called when editor content changes. Receives the editor HTML.",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: '"Start writing..."',
    description: "Placeholder displayed when the editor is empty.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Optional label displayed above the editor.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "undefined",
    description: "Optional helper message displayed below the editor.",
  },
  {
    name: "errorMessage",
    type: "string",
    defaultValue: "undefined",
    description: "Error message displayed below the editor.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents editing and disables toolbar actions.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents editing and hides the formatting toolbar.",
  },
  {
    name: "minHeight",
    type: "number | string",
    defaultValue: "180",
    description: "Minimum editor content height. Numbers are interpreted as pixels.",
  },
  {
    name: "maxHeight",
    type: "number | string",
    defaultValue: "undefined",
    description: "Optional maximum editor content height. Numbers are interpreted as pixels.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the editor wrapper.",
  },
  {
    name: "id",
    type: "string",
    defaultValue: "undefined",
    description: "ID passed to the editor content element and used for label and message associations.",
  },
  {
    name: "name",
    type: "string",
    defaultValue: "undefined",
    description: "Name exposed as a data-name attribute on the editor content element.",
  },
];

export default function RichTextEditorDocumentation() {
  const [content, setContent] = useState(
    "<h2>Welcome to Infinity Solution</h2><p>This is a <strong>rich text editor</strong>. Select text and use the toolbar to format it.</p>"
  );

  const [submittedContent, setSubmittedContent] = useState("");

  const handleSubmit = () => {
    setSubmittedContent(content);
  };

  return (
    <div className="documentation-page">
      <DocsPageHeader
        category="Data Entry"
        title="Rich Text Editor"
        description="A rich text editing component with formatting controls for headings, text styles, lists, links, alignment, undo, and redo."
        metadata={["Rich text", "HTML output", "Formatting toolbar"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="RichTextEditor provides an editable content area with a built-in formatting toolbar. It uses HTML strings for its initial content and change events."
      >
        <DocsPreview
          title="Basic editor"
          description="Try selecting text and applying different formatting options."
        >
          <div className="infinity-doc-rich-text-editor-preview">
            <RichTextEditor
              label="Article content"
              placeholder="Start writing your article..."
              helperText="Use the toolbar to format your content."
              minHeight={220}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Basic usage" code={basicExample} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Formatting toolbar"
        description="The toolbar provides common text formatting and editing operations."
      >
        <DocsPreview
          title="Available formatting"
          description="The editor supports the following formatting actions."
        >
          <div className="infinity-doc-rich-text-editor-preview">
            <RichTextEditor
              label="Try the formatting controls"
              defaultValue="<h2>Rich text formatting</h2><p>Select some text and experiment with <strong>bold</strong>, <em>italic</em>, and <u>underline</u>.</p><p>You can also create lists and change text alignment.</p>"
              minHeight={250}
            />
          </div>
        </DocsPreview>

        <div className="infinity-doc-rich-text-editor-feature-grid">
          <div className="infinity-doc-rich-text-editor-feature">
            <strong>Text styles</strong>
            <p>Bold, italic, underline, and strikethrough.</p>
          </div>
          <div className="infinity-doc-rich-text-editor-feature">
            <strong>Block formats</strong>
            <p>Paragraph and heading levels 1, 2, and 3.</p>
          </div>
          <div className="infinity-doc-rich-text-editor-feature">
            <strong>Lists and quotes</strong>
            <p>Bullet lists, numbered lists, and blockquotes.</p>
          </div>
          <div className="infinity-doc-rich-text-editor-feature">
            <strong>Text alignment</strong>
            <p>Left, center, right, and justified alignment.</p>
          </div>
          <div className="infinity-doc-rich-text-editor-feature">
            <strong>Links</strong>
            <p>Add, edit, and remove links from selected text.</p>
          </div>
          <div className="infinity-doc-rich-text-editor-feature">
            <strong>History</strong>
            <p>Undo and redo editing operations.</p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="03"
        title="Controlled editor"
        description="Use value and onChange when the editor content needs to be managed by React state."
      >
        <DocsPreview
          title="Controlled content"
          description="Edit the content and see the HTML value update below."
        >
          <div className="infinity-doc-rich-text-editor-preview">
            <RichTextEditor
              label="Editable content"
              value={content}
              onChange={setContent}
              minHeight={200}
            />
          </div>
          <div className="infinity-doc-rich-text-editor-output">
            <strong>Current HTML value</strong>
            <pre>{content}</pre>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Controlled usage" code={controlledExample} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Initial content"
        description="Use defaultValue to provide initial HTML content when you do not need to control the editor through React state."
      >
        <DocsPreview
          title="Editor with initial content"
          description="The initial content can include HTML headings, paragraphs, and inline formatting."
        >
          <div className="infinity-doc-rich-text-editor-preview">
            <RichTextEditor
              label="Article draft"
              defaultValue="<h2>My article</h2><p>This is an example of <strong>initial content</strong> with <em>formatted text</em>.</p><ul><li>First point</li><li>Second point</li></ul>"
              minHeight={240}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Using defaultValue" code={formattingExample} />
      </DocsSection>

      <DocsSection
        number="05"
        title="Disabled and read-only states"
        description="Use disabled to prevent editing while keeping the toolbar visible, or readOnly to display content without the toolbar."
      >
        <DocsPreview title="Editor states">
          <div className="infinity-doc-rich-text-editor-preview infinity-doc-rich-text-editor-state-list">
            <RichTextEditor
              label="Disabled editor"
              defaultValue="<p>This editor is disabled and cannot be edited.</p>"
              disabled
              minHeight={100}
            />

            <RichTextEditor
              label="Read-only editor"
              defaultValue="<h3>Read-only content</h3><p>This content can be viewed but not changed.</p>"
              readOnly
              minHeight={120}
            />

            <RichTextEditor
              label="Editor with validation error"
              defaultValue="<p>Example content</p>"
              errorMessage="Please review the content before continuing."
              minHeight={100}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Editor states" code={statesExample} />
      </DocsSection>

      <DocsSection
        number="06"
        title="Height configuration"
        description="Configure the minimum and maximum height of the editor content area using numbers or CSS length strings."
      >
        <DocsPreview
          title="Custom editor height"
          description="The first editor has a fixed minimum height. The second also has a maximum height."
        >
          <div className="infinity-doc-rich-text-editor-preview infinity-doc-rich-text-editor-state-list">
            <RichTextEditor
              label="Minimum height: 120px"
              placeholder="A compact editor..."
              minHeight={120}
            />

            <RichTextEditor
              label="Minimum height: 180px, maximum height: 280px"
              defaultValue="<p>Write some content here. The content area has a maximum height configured.</p>"
              minHeight={180}
              maxHeight={280}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Height configuration"
          code={`<RichTextEditor
  minHeight={120}
  maxHeight={280}
/>

// CSS length values are also supported.
<RichTextEditor
  minHeight="12rem"
  maxHeight="24rem"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Handling editor content"
        description="The onChange callback receives the editor content as an HTML string. You can store it, preview it, or process it when your form is submitted."
      >
        <DocsPreview
          title="Capture editor content"
          description="Edit the content and click the button to capture the current HTML value."
        >
          <div className="infinity-doc-rich-text-editor-preview">
            <RichTextEditor
              label="Content to submit"
              value={content}
              onChange={setContent}
              minHeight={180}
            />
            <button
              type="button"
              className="infinity-doc-rich-text-editor-submit"
              onClick={handleSubmit}
            >
              Capture content
            </button>
          </div>

          <div className="infinity-doc-rich-text-editor-output">
            <strong>Captured HTML</strong>
            {submittedContent ? (
              <pre>{submittedContent}</pre>
            ) : (
              <p>No content captured yet.</p>
            )}
          </div>
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="08"
        title="Props"
        description="Complete API reference for the RichTextEditor component."
      >
        <DocsPropsTable props={props} />
      </DocsSection>

      <DocsSection
        number="09"
        title="Implementation notes"
        description="Important behavior to understand when integrating the editor into forms and applications."
      >
        <ul className="infinity-doc-rich-text-editor-notes">
          <li>
            <strong>HTML content:</strong> The editor returns HTML through
            onChange. Handle and sanitize HTML appropriately before rendering
            content from untrusted sources.
          </li>
          <li>
            <strong>Controlled usage:</strong> When value is provided, the
            component synchronizes editor content when the value changes.
          </li>
          <li>
            <strong>Uncontrolled usage:</strong> defaultValue is used as the
            initial content. Changing defaultValue later does not reset the
            editor.
          </li>
          <li>
            <strong>Read-only behavior:</strong> The formatting toolbar is
            hidden when readOnly is enabled.
          </li>
          <li>
            <strong>Disabled behavior:</strong> Editing and toolbar actions
            are disabled when disabled is enabled.
          </li>
          <li>
            <strong>Links:</strong> Link creation uses a browser prompt. Links
            are configured to open in a new tab.
          </li>
          <li>
            <strong>Form integration:</strong> The name prop is exposed as a
            data-name attribute. The component does not render a native
            textarea or hidden form input.
          </li>
        </ul>
      </DocsSection>
    </div>
  );
}
