
import { useState } from "react";
import { Textarea } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const textareaProps: DocsProp[] = [
  {
    name: "label",
    type: "string",
    defaultValue: "—",
    description: "Label displayed above the textarea.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "—",
    description: "Supporting information displayed below the textarea.",
  },
  {
    name: "errorMessage",
    type: "string",
    defaultValue: "—",
    description: "Error message displayed below the textarea. Overrides the status to error.",
  },
  {
    name: "status",
    type: '"default" | "error" | "success"',
    defaultValue: '"default"',
    description: "Controls the visual validation state.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the textarea size.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Makes the textarea fill the available width.",
  },
  {
    name: "showCharacterCount",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the current character count below the textarea.",
  },
  {
    name: "resize",
    type: '"none" | "vertical" | "horizontal" | "both"',
    defaultValue: '"vertical"',
    description: "Controls the directions in which the textarea can be resized.",
  },
  {
    name: "maxLength",
    type: "number",
    defaultValue: "—",
    description: "Sets the maximum number of characters allowed.",
  },
  {
    name: "value",
    type: "string | number | readonly string[]",
    defaultValue: "—",
    description: "Controls the textarea value.",
  },
  {
    name: "defaultValue",
    type: "string | number | readonly string[]",
    defaultValue: "—",
    description: "Sets the initial value for an uncontrolled textarea.",
  },
  {
    name: "onChange",
    type: "ChangeEventHandler<HTMLTextAreaElement>",
    defaultValue: "—",
    description: "Callback invoked when the textarea value changes.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the textarea.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents users from editing the textarea value.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Marks the textarea as required.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional class name applied to the textarea wrapper.",
  },
  {
    name: "id",
    type: "string",
    defaultValue: "auto-generated",
    description: "Unique textarea identifier. Generated automatically when omitted.",
  },
  {
    name: "aria-describedby",
    type: "string",
    defaultValue: "—",
    description: "Associates the textarea with additional descriptive elements.",
  },
];

export default function TextareaDocumentation() {
  const [message, setMessage] = useState("");
  const [feedback, setFeedback] = useState(
    "I really like the Infinity UI design system."
  );

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Textarea"
        description="Textarea provides a multi-line text input for longer user responses, descriptions, comments, messages, and other content."
        metadata={["Form control", "Multi-line input", "Character counting"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Use Textarea when users need to enter more than a single line of text."
      >
        <DocsPreview title="Basic textarea">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Textarea
                label="Description"
                placeholder="Write a description..."
              />

              <Textarea
                label="Additional comments"
                placeholder="Enter your comments..."
                helperText="Provide any additional information."
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic textarea example"
          code={`import { Textarea } from "@infinity/ui";

export function BasicTextareaExample() {
  return (
    <>
      <Textarea
        label="Description"
        placeholder="Write a description..."
      />

      <Textarea
        label="Additional comments"
        placeholder="Enter your comments..."
        helperText="Provide any additional information."
      />
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Textarea Sizes"
        description="Use size to choose between small, medium, and large textarea fields."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Textarea
                size="sm"
                label="Small textarea"
                placeholder="Small size..."
              />

              <Textarea
                size="md"
                label="Medium textarea"
                placeholder="Medium size..."
              />

              <Textarea
                size="lg"
                label="Large textarea"
                placeholder="Large size..."
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Textarea sizes"
          code={`<Textarea
  size="sm"
  label="Small textarea"
  placeholder="Small size..."
/>

<Textarea
  size="md"
  label="Medium textarea"
  placeholder="Medium size..."
/>

<Textarea
  size="lg"
  label="Large textarea"
  placeholder="Large size..."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Validation States"
        description="Use status to communicate the validation state of the textarea."
      >
        <DocsPreview title="Validation states">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Textarea
                label="Default"
                placeholder="Enter a description..."
                status="default"
              />

              <Textarea
                label="Error"
                placeholder="Enter a description..."
                status="error"
                errorMessage="Please provide a valid description."
              />

              <Textarea
                label="Success"
                placeholder="Enter a description..."
                status="success"
                helperText="Your description looks good."
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Validation states"
          code={`<Textarea
  label="Default"
  placeholder="Enter a description..."
  status="default"
/>

<Textarea
  label="Error"
  placeholder="Enter a description..."
  status="error"
  errorMessage="Please provide a valid description."
/>

<Textarea
  label="Success"
  placeholder="Enter a description..."
  status="success"
  helperText="Your description looks good."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Helper Text and Error Messages"
        description="Provide guidance below the textarea or explain validation problems with an error message."
      >
        <DocsPreview title="Supporting messages">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Textarea
                label="Project description"
                placeholder="Describe your project..."
                helperText="Explain the purpose and main features of your project."
              />

              <Textarea
                label="Feedback"
                placeholder="Write your feedback..."
                errorMessage="Please provide more detailed feedback."
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Helper text and errors"
          code={`<Textarea
  label="Project description"
  placeholder="Describe your project..."
  helperText="Explain the purpose and main features of your project."
/>

<Textarea
  label="Feedback"
  placeholder="Write your feedback..."
  errorMessage="Please provide more detailed feedback."
/>`}
        />

        <div className="infinity-doc-api-note">
          Providing errorMessage automatically changes the visual status to
          error and displays the error message instead of helper text.
        </div>
      </DocsSection>

      <DocsSection
        number="05"
        title="Character Count"
        description="Enable showCharacterCount to display the current number of characters. Combine it with maxLength to show the maximum allowed length."
      >
        <DocsPreview title="Character count">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Textarea
                label="Short description"
                placeholder="Write up to 150 characters..."
                maxLength={150}
                showCharacterCount
                fullWidth
              />

              <Textarea
                label="Message"
                placeholder="Write your message..."
                showCharacterCount
                fullWidth
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Character count example"
          code={`<Textarea
  label="Short description"
  placeholder="Write up to 150 characters..."
  maxLength={150}
  showCharacterCount
  fullWidth
/>

<Textarea
  label="Message"
  placeholder="Write your message..."
  showCharacterCount
/>`}
        />

        <div className="infinity-doc-api-note">
          maxLength restricts the number of characters entered. When maxLength
          is omitted, the counter displays only the current character count.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Resize Options"
        description="Use resize to control whether users can resize the textarea vertically, horizontally, in both directions, or not at all."
      >
        <DocsPreview title="Resize behavior">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Textarea
                label="No resizing"
                placeholder="This textarea cannot be resized..."
                resize="none"
              />

              <Textarea
                label="Vertical resizing"
                placeholder="Resize this textarea vertically..."
                resize="vertical"
              />

              <Textarea
                label="Horizontal resizing"
                placeholder="Resize this textarea horizontally..."
                resize="horizontal"
              />

              <Textarea
                label="Resize in both directions"
                placeholder="Resize this textarea in both directions..."
                resize="both"
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Resize options"
          code={`<Textarea
  label="No resizing"
  resize="none"
/>

<Textarea
  label="Vertical resizing"
  resize="vertical"
/>

<Textarea
  label="Horizontal resizing"
  resize="horizontal"
/>

<Textarea
  label="Resize in both directions"
  resize="both"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Controlled Textarea"
        description="Use React state, value, and onChange to control the textarea content."
      >
        <DocsPreview title="Controlled textarea">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Textarea
                label="Your message"
                placeholder="Start typing..."
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                showCharacterCount
                maxLength={300}
                fullWidth
              />

              <p className="infinity-doc-example-label">
                Current value: {message || "Empty"}
              </p>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled textarea example"
          code={`import { useState } from "react";
import { Textarea } from "@infinity/ui";

export function ControlledTextareaExample() {
  const [message, setMessage] = useState("");

  return (
    <Textarea
      label="Your message"
      placeholder="Start typing..."
      value={message}
      onChange={(event) => setMessage(event.target.value)}
      showCharacterCount
      maxLength={300}
      fullWidth
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Uncontrolled Textarea"
        description="Use defaultValue to provide an initial value without managing the field through React state."
      >
        <DocsPreview title="Uncontrolled textarea">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Textarea
                label="Project feedback"
                defaultValue="The project is progressing well. The interface is clean and easy to use."
                showCharacterCount
                fullWidth
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Uncontrolled textarea example"
          code={`<Textarea
  label="Project feedback"
  defaultValue="The project is progressing well. The interface is clean and easy to use."
  showCharacterCount
  fullWidth
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Disabled and Read-Only"
        description="Use disabled to prevent interaction or readOnly to allow users to view and select text without editing it."
      >
        <DocsPreview title="Disabled and read-only states">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Textarea
                label="Disabled textarea"
                value="This textarea is disabled."
                disabled
                fullWidth
              />

              <Textarea
                label="Read-only textarea"
                value="This content can be selected but cannot be edited."
                readOnly
                fullWidth
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled and read-only"
          code={`<Textarea
  label="Disabled textarea"
  value="This textarea is disabled."
  disabled
  fullWidth
/>

<Textarea
  label="Read-only textarea"
  value="This content can be selected but cannot be edited."
  readOnly
  fullWidth
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Width Control"
        description="Use fullWidth to make the textarea fill the available horizontal space."
      >
        <DocsPreview title="Width options">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Textarea
                label="Full-width textarea"
                placeholder="Uses the available width..."
                fullWidth
              />

              <Textarea
                label="Default width"
                placeholder="Uses its default width..."
                fullWidth={false}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Width control"
          code={`<Textarea
  label="Full-width textarea"
  placeholder="Uses the available width..."
  fullWidth
/>

<Textarea
  label="Default width"
  placeholder="Uses its default width..."
  fullWidth={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Complete Form Example"
        description="Combine Textarea with other form controls to collect longer user responses."
      >
        <DocsPreview title="Feedback form">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Textarea
                label="Your feedback"
                placeholder="Tell us about your experience..."
                defaultValue={feedback}
                onChange={(event) => setFeedback(event.target.value)}
                maxLength={500}
                showCharacterCount
                required
                fullWidth
              />

              <p className="infinity-doc-example-label">
                {feedback.trim()
                  ? "Feedback content entered."
                  : "Please enter your feedback."}
              </p>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Feedback form example"
          code={`import { useState } from "react";
import { Textarea } from "@infinity/ui";

export function FeedbackFormExample() {
  const [feedback, setFeedback] = useState("");

  return (
    <Textarea
      label="Your feedback"
      placeholder="Tell us about your experience..."
      value={feedback}
      onChange={(event) => setFeedback(event.target.value)}
      maxLength={500}
      showCharacterCount
      required
      fullWidth
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="API Reference"
        description="The following table documents the Textarea component properties."
      >
        <DocsPropsTable props={textareaProps} />

        <div className="infinity-doc-api-note">
          Textarea extends the native HTML textarea attributes, except for the
          size property. Standard attributes such as rows, cols, name,
          placeholder, autoComplete, and aria-label are also supported.
        </div>
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage Guidelines"
        description="Follow these recommendations to create clear and accessible multi-line input experiences."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use textarea for longer content</strong>
            <p>
              Use Textarea for messages, descriptions, comments, and other
              information that may require multiple lines.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide descriptive labels</strong>
            <p>
              Clearly explain what information users should enter.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Set appropriate character limits</strong>
            <p>
              Use maxLength when the application has a defined content limit.
              Enable the character counter when users benefit from seeing it.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose the appropriate resize behavior</strong>
            <p>
              Allow vertical resizing for longer content when additional
              writing space may be useful.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Make validation messages clear</strong>
            <p>
              Explain why content is invalid and what the user should change.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Preserve accessibility</strong>
            <p>
              Use labels, helper text, and descriptive error messages to make
              the textarea understandable to all users.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
