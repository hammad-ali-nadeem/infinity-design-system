import { useState, type FormEvent } from "react";

import { Form } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const formProps: DocsProp[] = [
  {
    name: "spacing",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the spacing variant exposed through the data-spacing attribute.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS class names applied to the form element.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "—",
    description: "The form's content, fields, and actions.",
  },
  {
    name: "ref",
    type: "Ref<HTMLFormElement>",
    defaultValue: "—",
    description: "Forwarded ref to the underlying native HTML form element.",
  },
  {
    name: "…native form props",
    type: "FormHTMLAttributes<HTMLFormElement>",
    defaultValue: "—",
    description:
      "Supports standard HTML form attributes and React form events, including onSubmit, onReset, action, method, and noValidate.",
  },
];

export default function FormDocumentation() {
  const [submitted, setSubmitted] = useState(false);
  const [spacing, setSpacing] = useState<"sm" | "md" | "lg">("md");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
  };

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Form"
        description="A lightweight form wrapper that provides consistent spacing while retaining native HTML form behavior and attributes."
        metadata={["Data Entry", "Layout", "Native HTML"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Form wraps native form content and provides a spacing variant. You can use standard HTML controls and your existing form components inside it."
      >
        <DocsPreview
          title="Basic form"
          description="A simple form using native HTML fields and actions."
        >
          <Form className="infinity-doc-form-demo">
            <label className="infinity-doc-form-field">
              <span>Name</span>
              <input type="text" placeholder="Enter your name" />
            </label>

            <label className="infinity-doc-form-field">
              <span>Email</span>
              <input type="email" placeholder="name@example.com" />
            </label>

            <div className="infinity-doc-form-actions">
              <button type="submit" className="infinity-button">Submit</button>
              <button type="reset" className="secondary">
                Reset
              </button>
            </div>
          </Form>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Form } from "@infinity/ui";

export default function Example() {
  return (
    <Form>
      <label>
        Name
        <input type="text" name="name" />
      </label>

      <label>
        Email
        <input type="email" name="email" />
      </label>

      <button type="submit">Submit</button>
    </Form>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Spacing"
        description="Use the spacing prop to select the form spacing variant: sm, md, or lg. The selected value is exposed as the data-spacing attribute."
      >
        <DocsPreview
          title="Spacing variants"
          description="Compare the available spacing settings."
        >
          <div className="infinity-doc-form-spacing-controls">
            {(["sm", "md", "lg"] as const).map((value) => (
              <button
                key={value}
                type="button"
                className={spacing === value ? "active" : ""}
                onClick={() => setSpacing(value)}
              >
                {value}
              </button>
            ))}
          </div>

          <Form
            spacing={spacing}
            className="infinity-doc-form-demo"
          >
            <label className="infinity-doc-form-field">
              <span>Full name</span>
              <input type="text" placeholder="Enter your name" />
            </label>

            <label className="infinity-doc-form-field">
              <span>Email address</span>
              <input type="email" placeholder="name@example.com" />
            </label>

            <label className="infinity-doc-form-field">
              <span>Message</span>
              <textarea placeholder="Write your message" rows={3} />
            </label>

            <button type="submit" className="infinity-button">Send message</button>
          </Form>

          <p className="infinity-doc-form-state">
            Current spacing: <strong>{spacing}</strong>
          </p>
        </DocsPreview>

        <DocsCodeBlock
          title="Spacing variants"
          code={`<Form spacing="sm">
  {/* Compact form content */}
</Form>

<Form spacing="md">
  {/* Default form content */}
</Form>

<Form spacing="lg">
  {/* More spacious form content */}
</Form>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Handling submission"
        description="Form supports the native onSubmit event. You can prevent the browser's default submission and handle the submitted values in your application."
      >
        <DocsPreview
          title="Interactive submission"
          description="Submit the example form to see a confirmation message."
        >
          <Form
            className="infinity-doc-form-demo"
            onSubmit={handleSubmit}
            onReset={handleReset}
          >
            <label className="infinity-doc-form-field">
              <span>Name</span>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                required
              />
            </label>

            <label className="infinity-doc-form-field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                placeholder="name@example.com"
                required
              />
            </label>

            <div className="infinity-doc-form-actions">
              <button type="submit"  className="infinity-button">Submit form</button>
              <button type="reset" className="infinity-button secondary">
                Reset
              </button>
            </div>

            {submitted && (
              <p className="infinity-doc-form-success" role="status">
                Form submitted successfully.
              </p>
            )}
          </Form>
        </DocsPreview>

        <DocsCodeBlock
          title="Submit handler"
          code={`import { useState, type FormEvent } from "react";
import { Form } from "@infinity/ui";

export default function Example() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    console.log(Object.fromEntries(formData.entries()));
    setSubmitted(true);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" required />
      </label>

      <button type="submit">Submit</button>

      {submitted && <p>Form submitted successfully.</p>}
    </Form>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Native HTML form features"
        description="Form does not replace browser form behavior. Native validation, field names, submission methods, reset behavior, and other standard attributes remain available."
      >
        <DocsPreview
          title="Native validation"
          description="Try submitting without completing the required fields."
        >
          <Form
            className="infinity-doc-form-demo"
            onSubmit={(event) => event.preventDefault()}
          >
            <label className="infinity-doc-form-field">
              <span>Username</span>
              <input
                type="text"
                name="username"
                placeholder="At least 3 characters"
                minLength={3}
                required
              />
            </label>

            <label className="infinity-doc-form-field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                placeholder="name@example.com"
                required
              />
            </label>

            <button type="submit" className="infinity-button">Validate form</button>
          </Form>
        </DocsPreview>

        <DocsCodeBlock
          title="Native validation"
          code={`<Form onSubmit={handleSubmit}>
  <label>
    Username
    <input
      type="text"
      name="username"
      minLength={3}
      required
    />
  </label>

  <label>
    Email
    <input
      type="email"
      name="email"
      required
    />
  </label>

  <button type="submit">Submit</button>
</Form>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom class names"
        description="Use className to add your own styling to the underlying form element. The component's ds-form class is retained."
      >
        <DocsCodeBlock
          title="Custom styling"
          code={`<Form
  className="checkout-form"
  spacing="lg"
  onSubmit={handleSubmit}
>
  {/* Form fields */}
</Form>`}
        />

        <div className="infinity-doc-api-note">
          The Form component does not provide built-in labels, field validation
          messages, layout columns, or submit buttons. Add those using native
          elements or your preferred form and input components.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="API reference"
        description="Properties supported by the Form component."
      >
        <DocsPropsTable props={formProps} />

        <div className="infinity-doc-api-note">
          Form extends React's{" "}
          <code>FormHTMLAttributes&lt;HTMLFormElement&gt;</code>, so standard
          HTML form attributes and event handlers are also supported.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Type definitions"
        description="The exported spacing type and component props."
      >
        <DocsCodeBlock
          title="Form types"
          code={`export type FormSpacing = "sm" | "md" | "lg";

export interface FormProps
  extends FormHTMLAttributes<HTMLFormElement> {
  spacing?: FormSpacing;
}`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Import"
        description="Import Form from the Infinity UI package."
      >
        <DocsCodeBlock
          title="Import statement"
          code={`import { Form } from "@infinity/ui";`}
        />
      </DocsSection>
    </div>
  );
}