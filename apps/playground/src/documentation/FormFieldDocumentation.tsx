
import { useState } from "react";

import { FormField, Input } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const formFieldProps: DocsProp[] = [
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Label displayed above the child control.",
  },
  {
    name: "children",
    type: "ReactElement",
    defaultValue: "Required",
    description: "A single React element used as the form control.",
  },
  {
    name: "helperText",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Additional guidance displayed below the control.",
  },
  {
    name: "errorMessage",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Error content displayed below the control. A truthy value marks the control as invalid.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Passes the required attribute to the child and displays a required indicator beside the label.",
  },
  {
    name: "optional",
    type: "boolean",
    defaultValue: "false",
    description: "Displays an Optional indicator when the field is not required.",
  },
  {
    name: "controlId",
    type: "string",
    defaultValue: "Generated ID",
    description: "Custom ID assigned to the child control and used by the label.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the FormField wrapper.",
  },
];

export default function FormFieldDocumentation() {
  const [email, setEmail] = useState("");
  const [showError, setShowError] = useState(false);

  const emailInvalid = showError && !email.includes("@");

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Form Field"
        description="A reusable field wrapper that connects labels, controls, helper text, and validation messages with accessibility attributes."
        metadata={["Data Entry", "Form", "Accessibility"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="FormField wraps one React element and provides a consistent structure for its label, control, helper text, and error message."
      >
        <DocsPreview
          title="Basic form field"
          description="A label and helper text associated with an input."
        >
          <div className="infinity-doc-form-field-preview">
            <FormField
              label="Full name"
              helperText="Enter your first and last name."
            >
              <Input placeholder="John Smith" />
            </FormField>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { FormField, Input } from "@infinity/ui";

export default function Example() {
  return (
    <FormField
      label="Full name"
      helperText="Enter your first and last name."
    >
      <Input placeholder="John Smith" />
    </FormField>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Required fields"
        description="Set required to true to display the required indicator and pass the required attribute to the child control."
      >
        <DocsPreview
          title="Required field"
          description="The asterisk is displayed beside the label."
        >
          <div className="infinity-doc-form-field-preview">
            <FormField
              label="Email address"
              required
              helperText="We will use this address to contact you."
            >
              <Input
                type="email"
                placeholder="name@example.com"
              />
            </FormField>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Required field"
          code={`<FormField
  label="Email address"
  required
  helperText="We will use this address to contact you."
>
  <Input
    type="email"
    placeholder="name@example.com"
  />
</FormField>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Optional fields"
        description="Set optional to true to display an Optional indicator. The indicator is hidden when required is also true."
      >
        <DocsPreview
          title="Optional field"
          description="Optional appears beside the field label."
        >
          <div className="infinity-doc-form-field-preview">
            <FormField
              label="Company name"
              optional
              helperText="You can leave this field empty."
            >
              <Input placeholder="Your company" />
            </FormField>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Optional field"
          code={`<FormField
  label="Company name"
  optional
  helperText="You can leave this field empty."
>
  <Input placeholder="Your company" />
</FormField>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Validation errors"
        description="Pass errorMessage to display an error below the control. FormField also sets aria-invalid and associates the error message with the child."
      >
        <DocsPreview
          title="Error state"
          description="An example of a field displaying a validation error."
        >
          <div className="infinity-doc-form-field-preview">
            <FormField
              label="Email address"
              required
              errorMessage="Please enter a valid email address."
            >
              <Input
                type="email"
                placeholder="name@example.com"
                defaultValue="invalid-email"
              />
            </FormField>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Error message"
          code={`<FormField
  label="Email address"
  required
  errorMessage="Please enter a valid email address."
>
  <Input
    type="email"
    placeholder="name@example.com"
  />
</FormField>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Interactive validation"
        description="Update the errorMessage based on your application's validation logic."
      >
        <DocsPreview
          title="Validate email"
          description="Enter an email address and test the validation."
        >
          <div className="infinity-doc-form-field-preview">
            <FormField
              label="Email address"
              required
              helperText="Enter a valid email address."
              errorMessage={
                emailInvalid
                  ? "Please enter a valid email address."
                  : undefined
              }
            >
              <Input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(value) => setEmail(String(value))}
              />
            </FormField>

            <div className="infinity-doc-form-field-actions">
              <button
                type="button"
                onClick={() => setShowError(true)}
              >
                Validate
              </button>

              <button
                type="button"
                className="secondary"
                onClick={() => {
                  setEmail("");
                  setShowError(false);
                }}
              >
                Reset
              </button>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Dynamic validation"
          code={`import { useState } from "react";
import { FormField, Input } from "@infinity/ui";

export default function Example() {
  const [email, setEmail] = useState("");
  const [showError, setShowError] = useState(false);

  const invalid = showError && !email.includes("@");

  return (
    <FormField
      label="Email address"
      required
      errorMessage={
        invalid ? "Please enter a valid email address." : undefined
      }
    >
      <Input
        type="email"
        value={email}
        onChange={setEmail}
      />
    </FormField>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Custom control ID"
        description="Use controlId to provide a specific ID for the child control. The label's htmlFor attribute uses the same ID."
      >
        <DocsPreview
          title="Custom ID"
          description="The child control receives the supplied ID."
        >
          <div className="infinity-doc-form-field-preview">
            <FormField
              label="Account username"
              controlId="account-username"
              helperText="Choose a unique username."
            >
              <Input placeholder="Username" />
            </FormField>

            <p className="infinity-doc-form-field-note">
              Control ID: <code>account-username</code>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom control ID"
          code={`<FormField
  label="Account username"
  controlId="account-username"
  helperText="Choose a unique username."
>
  <Input placeholder="Username" />
</FormField>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Combining field options"
        description="Required, helper text, and error messages can be combined. The required indicator takes precedence over the optional indicator."
      >
        <DocsPreview
          title="Complete field"
          description="A required field with helper text and a validation message."
        >
          <div className="infinity-doc-form-field-preview">
            <FormField
              label="Password"
              required
              optional
              helperText="Use at least 8 characters."
              errorMessage="Your password is too short."
            >
              <Input
                type="password"
                placeholder="Enter password"
              />
            </FormField>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Combined properties"
          code={`<FormField
  label="Password"
  required
  optional
  helperText="Use at least 8 characters."
  errorMessage="Your password is too short."
>
  <Input
    type="password"
    placeholder="Enter password"
  />
</FormField>`}
        />

        <div className="infinity-doc-api-note">
          When both required and optional are true, the required indicator
          is displayed and the Optional indicator is suppressed.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Accessibility"
        description="FormField generates IDs and connects the label and supporting messages to the child control."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Label association</strong>
            <p>
              The label uses htmlFor with the same ID assigned to the child
              control.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Helper text</strong>
            <p>
              The helper text receives an ID and is referenced through
              aria-describedby.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Error state</strong>
            <p>
              An error message is associated through aria-describedby, and
              the child receives aria-invalid when an error is present.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Error announcement</strong>
            <p>
              The error message uses role="alert".
            </p>
          </div>
        </div>

        <DocsCodeBlock
          title="Generated accessibility attributes"
          code={`// Child control receives:
id={controlId ?? generatedId}
required={required}
aria-describedby={helperId + " " + errorId}
aria-invalid={true}

// The label uses:
htmlFor={controlId ?? generatedId}`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="API reference"
        description="Properties supported by FormField."
      >
        <DocsPropsTable props={formFieldProps} />

        <div className="infinity-doc-api-note">
          FormField requires exactly one React element as its child. It clones
          that element and supplies its ID, required, aria-describedby, and
          aria-invalid properties.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Type definitions"
        description="The exported FormFieldProps interface."
      >
        <DocsCodeBlock
          title="FormFieldProps"
          code={`export interface FormFieldProps {
  label?: ReactNode;
  children: ReactElement;
  helperText?: ReactNode;
  errorMessage?: ReactNode;
  required?: boolean;
  optional?: boolean;
  controlId?: string;
  className?: string;
}`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Import"
        description="Import FormField from the Infinity UI package."
      >
        <DocsCodeBlock
          title="Import statement"
          code={`import { FormField } from "@infinity/ui";`}
        />
      </DocsSection>
    </div>
  );
}
