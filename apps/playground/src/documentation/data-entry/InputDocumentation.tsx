import { useState } from "react";
import { Input } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const inputProps: DocsProp[] = [
  {
    name: "label",
    type: "string",
    defaultValue: "—",
    description: "Label displayed above the input.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "—",
    description: "Supporting text displayed below the input when there is no error.",
  },
  {
    name: "errorMessage",
    type: "string",
    defaultValue: "—",
    description: "Error message displayed below the input.",
  },
  {
    name: "status",
    type: '"default" | "error" | "success"',
    defaultValue: '"default"',
    description: "Visual validation state of the input.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the input's size.",
  },
  {
    name: "leadingContent",
    type: "ReactNode",
    defaultValue: "—",
    description: "Content displayed inside the input before the value.",
  },
  {
    name: "trailingContent",
    type: "ReactNode",
    defaultValue: "—",
    description: "Content displayed inside the input after the value.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "true",
    description: "Makes the input fill the available width.",
  },
  {
    name: "passwordToggle",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a visibility toggle when type is password.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Marks the input as required.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the input.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents the input value from being edited.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional class name applied to the input wrapper.",
  },
  {
    name: "aria-describedby",
    type: "string",
    defaultValue: "—",
    description: "Associates the input with additional descriptive content.",
  },
];

export default function InputDocumentation() {
  const [controlledValue, setControlledValue] = useState("Hello Infinity");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Input"
        description="Input fields allow users to enter and edit text, numbers, passwords, email addresses, and other forms of information."
        metadata={["Form control", "Controlled and uncontrolled", "Accessible"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="The Input component provides a standard text field with an optional label and supporting text."
      >
        <DocsPreview title="Basic input">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Input label="Full name" placeholder="Enter your full name" />
            </div>
            <div className="infinity-doc-demo-group">
              <Input
                label="Email address"
                type="email"
                placeholder="you@example.com"
                helperText="We will never share your email."
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic input example"
          code={`import { Input } from "@infinity/ui";

export function BasicInputExample() {
  return (
    <>
      <Input
        label="Full name"
        placeholder="Enter your full name"
      />

      <Input
        label="Email address"
        type="email"
        placeholder="you@example.com"
        helperText="We will never share your email."
      />
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Input Sizes"
        description="Use the size property to choose between small, medium, and large input fields."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Input size="sm" label="Small input" placeholder="Small size" />
            </div>
            <div className="infinity-doc-demo-group">
              <Input size="md" label="Medium input" placeholder="Medium size" />
            </div>
            <div className="infinity-doc-demo-group">
              <Input size="lg" label="Large input" placeholder="Large size" />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Input sizes"
          code={`<Input size="sm" label="Small input" placeholder="Small size" />

<Input size="md" label="Medium input" placeholder="Medium size" />

<Input size="lg" label="Large input" placeholder="Large size" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Validation States"
        description="Use status to communicate whether an input is in its default, error, or success state."
      >
        <DocsPreview title="Validation states">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Input
                label="Default"
                placeholder="Enter a value"
                status="default"
              />
            </div>
            <div className="infinity-doc-demo-group">
              <Input
                label="Error"
                placeholder="Enter a value"
                status="error"
                errorMessage="This field contains an invalid value."
              />
            </div>
            <div className="infinity-doc-demo-group">
              <Input
                label="Success"
                placeholder="Enter a value"
                status="success"
                helperText="The value has been accepted."
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Validation states"
          code={`<Input
  label="Default"
  placeholder="Enter a value"
  status="default"
/>

<Input
  label="Error"
  placeholder="Enter a value"
  status="error"
  errorMessage="This field contains an invalid value."
/>

<Input
  label="Success"
  placeholder="Enter a value"
  status="success"
  helperText="The value has been accepted."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Helper Text and Error Messages"
        description="Use helperText to provide additional guidance and errorMessage to explain validation problems."
      >
        <DocsPreview title="Supporting messages">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Input
                label="Username"
                placeholder="Choose a username"
                helperText="Use at least 5 characters."
              />
            </div>
            <div className="infinity-doc-demo-group">
              <Input
                label="Email"
                placeholder="Enter your email"
                status="error"
                errorMessage="Please enter a valid email address."
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Supporting messages"
          code={`<Input
  label="Username"
  placeholder="Choose a username"
  helperText="Use at least 5 characters."
/>

<Input
  label="Email"
  placeholder="Enter your email"
  status="error"
  errorMessage="Please enter a valid email address."
/>`}
        />

        <div className="infinity-doc-api-note">
          When the input has an error, its helper text is hidden. The error
          message is displayed when errorMessage is provided.
        </div>
      </DocsSection>

      <DocsSection
        number="05"
        title="Leading and Trailing Content"
        description="Add content before or after the input value to provide context, prefixes, suffixes, or actions."
      >
        <DocsPreview title="Input content slots">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Input
                label="Website"
                placeholder="yourwebsite.com"
                leadingContent={<span>https://</span>}
              />
            </div>
            <div className="infinity-doc-demo-group">
              <Input
                label="Price"
                type="number"
                placeholder="0.00"
                leadingContent={<span>$</span>}
                trailingContent={<span>USD</span>}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Leading and trailing content"
          code={`<Input
  label="Website"
  placeholder="yourwebsite.com"
  leadingContent={<span>https://</span>}
/>

<Input
  label="Price"
  type="number"
  placeholder="0.00"
  leadingContent={<span>$</span>}
  trailingContent={<span>USD</span>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Password Input"
        description="Set type to password and enable passwordToggle to allow users to show or hide their password."
      >
        <DocsPreview title="Password visibility">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Input
                label="Password"
                type="password"
                passwordToggle
                placeholder="Enter your password"
                helperText="Use a strong password."
              />
            </div>
            <div className="infinity-doc-demo-group">
              <Input
                label="Password without toggle"
                type="password"
                placeholder="Enter your password"
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Password input"
          code={`<Input
  label="Password"
  type="password"
  passwordToggle
  placeholder="Enter your password"
  helperText="Use a strong password."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Controlled Input"
        description="Use React state and the native onChange event to control the input value."
      >
        <DocsPreview title="Controlled input">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Input
                label="Your message"
                value={controlledValue}
                onChange={(event) => setControlledValue(event.target.value)}
                placeholder="Type something..."
              />
              <p className="infinity-doc-example-label">
                Current value: {controlledValue || "Empty"}
              </p>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled input example"
          code={`import { useState } from "react";
import { Input } from "@infinity/ui";

export function ControlledInputExample() {
  const [value, setValue] = useState("Hello Infinity");

  return (
    <Input
      label="Your message"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      placeholder="Type something..."
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Disabled and Read-Only"
        description="Use disabled to prevent interaction, or readOnly to allow users to focus and select the value without editing it."
      >
        <DocsPreview title="Disabled and read-only states">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Input
                label="Disabled input"
                value="This field is disabled"
                disabled
              />
            </div>
            <div className="infinity-doc-demo-group">
              <Input
                label="Read-only input"
                value="This value cannot be edited"
                readOnly
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled and read-only"
          code={`<Input
  label="Disabled input"
  value="This field is disabled"
  disabled
/>

<Input
  label="Read-only input"
  value="This value cannot be edited"
  readOnly
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Width Control"
        description="Inputs fill their available width by default. Set fullWidth to false when you need an input that uses its natural or parent-controlled width."
      >
        <DocsPreview title="Full-width and constrained inputs">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Input
                label="Full width"
                placeholder="Fills the available width"
                fullWidth
              />
            </div>
            <div className="infinity-doc-demo-group">
              <Input
                label="Not full width"
                placeholder="Custom width"
                fullWidth={false}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Width control"
          code={`<Input
  label="Full width"
  placeholder="Fills the available width"
  fullWidth
/>

<Input
  label="Not full width"
  placeholder="Custom width"
  fullWidth={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Form Example"
        description="Combine multiple Input components to build a simple form."
      >
        <DocsPreview title="Example contact form">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Input
                label="Email address"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                required
              />
              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                passwordToggle
                required
              />
              <p className="infinity-doc-example-label">
                {email && password
                  ? "Both fields have values."
                  : "Enter an email address and password."}
              </p>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Form example"
          code={`import { useState } from "react";
import { Input } from "@infinity/ui";

export function LoginFormExample() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <>
      <Input
        label="Email address"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="you@example.com"
        required
      />

      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        placeholder="Enter your password"
        passwordToggle
        required
      />
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="API Reference"
        description="The following table documents the Input component's custom properties. Standard HTML input attributes are also supported."
      >
        <DocsPropsTable props={inputProps} />

        <div className="infinity-doc-api-note">
          Input extends native HTML input attributes, except for the native
          size property, which is replaced by the component's "sm", "md", and
          "lg" size options. Its onChange handler receives the standard React
          change event.
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="Usage Guidelines"
        description="Follow these recommendations to keep input fields clear, accessible, and consistent."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use clear labels</strong>
            <p>
              Give every input a meaningful label so users understand what
              information is expected.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide helpful guidance</strong>
            <p>
              Use helperText to explain formatting requirements or provide
              additional context.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Make errors understandable</strong>
            <p>
              Use specific error messages that explain what went wrong and
              how users can correct it.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use the correct input type</strong>
            <p>
              Choose appropriate native types such as email, password, number,
              and tel where applicable.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Preserve accessibility</strong>
            <p>
              Keep labels descriptive and associate additional instructions
              with aria-describedby when needed.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}