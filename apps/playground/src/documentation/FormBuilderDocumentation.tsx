
import { useState } from "react";

import {
  FormBuilder,
  type FormBuilderField,
  type FormBuilderValues,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicFields: FormBuilderField[] = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    placeholder: "Enter your name",
    required: true,
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "name@example.com",
    required: true,
  },
  {
    name: "phone",
    label: "Phone number",
    type: "tel",
    placeholder: "Enter your phone number",
  },
];

const allFieldTypes: FormBuilderField[] = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    placeholder: "John Smith",
    required: true,
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "john@example.com",
    required: true,
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "Enter password",
    minLength: 8,
  },
  {
    name: "age",
    label: "Age",
    type: "number",
    min: 18,
    max: 100,
    placeholder: "Enter age",
  },
  {
    name: "phone",
    label: "Phone",
    type: "tel",
    placeholder: "+1 234 567 890",
  },
  {
    name: "website",
    label: "Website",
    type: "url",
    placeholder: "https://example.com",
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    placeholder: "Write your message",
    rows: 4,
  },
  {
    name: "country",
    label: "Country",
    type: "select",
    placeholder: "Choose a country",
    options: [
      { label: "Pakistan", value: "pk" },
      { label: "United States", value: "us" },
      { label: "United Kingdom", value: "uk" },
    ],
  },
  {
    name: "plan",
    label: "Subscription plan",
    type: "radio",
    options: [
      { label: "Basic", value: "basic" },
      { label: "Professional", value: "professional" },
      { label: "Enterprise", value: "enterprise" },
    ],
  },
  {
    name: "terms",
    label: "Accept terms and conditions",
    type: "checkbox",
    required: true,
  },
  {
    name: "notifications",
    label: "Enable notifications",
    type: "switch",
    defaultValue: true,
  },
];

const validationFields: FormBuilderField[] = [
  {
    name: "username",
    label: "Username",
    type: "text",
    placeholder: "At least 4 characters",
    required: true,
    minLength: 4,
    maxLength: 20,
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "name@example.com",
    required: true,
    requiredMessage: "Please provide your email address.",
  },
  {
    name: "age",
    label: "Age",
    type: "number",
    min: 18,
    max: 65,
    placeholder: "18 to 65",
  },
  {
    name: "website",
    label: "Website URL",
    type: "url",
    placeholder: "https://example.com",
  },
  {
    name: "phone",
    label: "Phone number",
    type: "text",
    placeholder: "Enter a 10-digit number",
    pattern: "^[0-9]{10}$",
    patternMessage: "Phone number must contain exactly 10 digits.",
  },
];

const formBuilderProps: DocsProp[] = [
  {
    name: "fields",
    type: "FormBuilderField[]",
    defaultValue: "Required",
    description: "Configuration array defining the fields rendered by the form.",
  },
  {
    name: "initialValues",
    type: "Partial<FormBuilderValues>",
    defaultValue: "undefined",
    description: "Initial values keyed by field name. These take precedence over field defaultValue.",
  },
  {
    name: "onSubmit",
    type: "(values: FormBuilderValues) => void | Promise<void>",
    defaultValue: "Required",
    description: "Called with validated form values when the form is submitted.",
  },
  {
    name: "onChange",
    type: "(values: FormBuilderValues) => void",
    defaultValue: "undefined",
    description: "Called whenever a field value changes.",
  },
  {
    name: "submitLabel",
    type: "string",
    defaultValue: '"Submit"',
    description: "Text displayed on the submit button when not submitting.",
  },
  {
    name: "submittingLabel",
    type: "string",
    defaultValue: '"Submitting..."',
    description: "Text displayed while the asynchronous submission is running.",
  },
  {
    name: "columns",
    type: "1 | 2 | 3",
    defaultValue: "1",
    description: "Number of columns used by the form layout.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the form controls and prevents submission.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional class name applied to the form element.",
  },
  {
    name: "footer",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Additional content rendered in the form footer before the submit button.",
  },
];

const fieldTypes = [
  "text",
  "email",
  "password",
  "number",
  "tel",
  "url",
  "textarea",
  "select",
  "radio",
  "checkbox",
  "switch",
];

export default function FormBuilderDocumentation() {
  const [submittedValues, setSubmittedValues] =
    useState<FormBuilderValues | null>(null);

  const [changedValues, setChangedValues] =
    useState<FormBuilderValues | null>(null);

  const [disabled, setDisabled] = useState(false);

  const handleSubmit = (values: FormBuilderValues) => {
    setSubmittedValues(values);
  };

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Form Builder"
        description="A configuration-driven form component with built-in field rendering, value management, validation, and submission handling."
        metadata={["Data Entry", "Forms", "Validation"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Define your fields using a configuration array. FormBuilder generates the controls and manages their values and validation."
      >
        <DocsPreview
          title="Basic form"
          description="A simple contact form generated from field definitions."
        >
          <div className="infinity-doc-form-builder-preview">
            <FormBuilder
              fields={basicFields}
              onSubmit={handleSubmit}
            />
            {submittedValues && (
              <pre className="infinity-doc-form-builder-output">
                {JSON.stringify(submittedValues, null, 2)}
              </pre>
            )}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import {
  FormBuilder,
  type FormBuilderField,
} from "@infinity/ui";

const fields: FormBuilderField[] = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    placeholder: "Enter your name",
    required: true,
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    required: true,
  },
];

export default function Example() {
  return (
    <FormBuilder
      fields={fields}
      onSubmit={(values) => {
        console.log(values);
      }}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Supported field types"
        description="FormBuilder supports text-based inputs, textarea, select, radio, checkbox, and switch fields."
      >
        <div className="infinity-doc-form-builder-type-grid">
          {fieldTypes.map((type) => (
            <div
              key={type}
              className="infinity-doc-form-builder-type"
            >
              <code>{type}</code>
            </div>
          ))}
        </div>

        <DocsPreview
          title="Field types example"
          description="An example containing the available field types."
        >
          <div className="infinity-doc-form-builder-preview">
            <FormBuilder
              fields={allFieldTypes}
              columns={2}
              submitLabel="Save details"
              onSubmit={handleSubmit}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Field configuration examples"
          code={`const fields: FormBuilderField[] = [
  {
    name: "name",
    label: "Full name",
    type: "text",
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
  },
  {
    name: "country",
    label: "Country",
    type: "select",
    options: [
      { label: "Pakistan", value: "pk" },
      { label: "United Kingdom", value: "uk" },
    ],
  },
  {
    name: "plan",
    label: "Plan",
    type: "radio",
    options: [
      { label: "Basic", value: "basic" },
      { label: "Pro", value: "pro" },
    ],
  },
  {
    name: "terms",
    label: "Accept terms",
    type: "checkbox",
  },
  {
    name: "notifications",
    label: "Notifications",
    type: "switch",
  },
];`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Column layouts"
        description="Use columns to select a one-, two-, or three-column field layout."
      >
        <DocsPreview
          title="Two-column layout"
          description="Fields are arranged using the configured column count."
        >
          <div className="infinity-doc-form-builder-preview">
            <FormBuilder
              fields={basicFields}
              columns={2}
              onSubmit={handleSubmit}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Column configuration"
          code={`<FormBuilder
  fields={fields}
  columns={1}
  onSubmit={handleSubmit}
/>

<FormBuilder
  fields={fields}
  columns={2}
  onSubmit={handleSubmit}
/>

<FormBuilder
  fields={fields}
  columns={3}
  onSubmit={handleSubmit}
/>`}
        />

        <div className="infinity-doc-api-note">
          The columns prop selects the layout class. The actual column
          presentation is controlled by FormBuilder.css.
        </div>
      </DocsSection>

      <DocsSection
        number="04"
        title="Initial values and defaults"
        description="Provide initialValues to populate the form. Values supplied there take precedence over individual field defaultValue properties."
      >
        <DocsPreview
          title="Pre-filled form"
          description="The form starts with the provided values."
        >
          <div className="infinity-doc-form-builder-preview">
            <FormBuilder
              fields={[
                {
                  name: "name",
                  label: "Full name",
                  type: "text",
                  defaultValue: "Alex Morgan",
                },
                {
                  name: "email",
                  label: "Email",
                  type: "email",
                  defaultValue: "alex@example.com",
                },
                {
                  name: "notifications",
                  label: "Notifications",
                  type: "switch",
                  defaultValue: true,
                },
              ]}
              initialValues={{
                name: "Jordan Smith",
              }}
              onSubmit={handleSubmit}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Initial values"
          code={`const fields: FormBuilderField[] = [
  {
    name: "name",
    label: "Full name",
    type: "text",
    defaultValue: "Alex Morgan",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
  },
];

<FormBuilder
  fields={fields}
  initialValues={{
    name: "Jordan Smith",
    email: "jordan@example.com",
  }}
  onSubmit={handleSubmit}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Validation"
        description="FormBuilder validates required fields, string lengths, email addresses, URLs, custom patterns, and numeric ranges."
      >
        <DocsPreview
          title="Validation example"
          description="Try submitting incomplete or invalid values to see the validation messages."
        >
          <div className="infinity-doc-form-builder-preview">
            <FormBuilder
              fields={validationFields}
              onSubmit={handleSubmit}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Validation configuration"
          code={`const fields: FormBuilderField[] = [
  {
    name: "username",
    label: "Username",
    type: "text",
    required: true,
    requiredMessage: "Username is required.",
    minLength: 4,
    maxLength: 20,
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    required: true,
  },
  {
    name: "age",
    label: "Age",
    type: "number",
    min: 18,
    max: 65,
  },
  {
    name: "phone",
    label: "Phone",
    type: "text",
    pattern: "^[0-9]{10}$",
    patternMessage: "Enter exactly 10 digits.",
  },
];`}
        />

        <div className="infinity-doc-api-note">
          Validation is performed when submitting. When a field with an
          existing error changes, its displayed error is cleared. The
          component uses noValidate and its own validation logic rather than
          native browser form validation.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Value changes"
        description="Use onChange to receive the complete values object whenever a field changes."
      >
        <DocsPreview
          title="Live form values"
          description="Change the fields to see the current values."
        >
          <div className="infinity-doc-form-builder-preview">
            <FormBuilder
              fields={basicFields}
              onSubmit={handleSubmit}
              onChange={setChangedValues}
            />

            <pre className="infinity-doc-form-builder-output">
              {JSON.stringify(changedValues ?? {}, null, 2)}
            </pre>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Listening to changes"
          code={`<FormBuilder
  fields={fields}
  onSubmit={(values) => {
    console.log("Submitted:", values);
  }}
  onChange={(values) => {
    console.log("Current values:", values);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Asynchronous submission"
        description="The onSubmit callback can return a Promise. FormBuilder displays the submitting label and disables controls while the Promise is pending."
      >
        <DocsPreview
          title="Async submit"
          description="Submit to see the temporary submitting state."
        >
          <div className="infinity-doc-form-builder-preview">
            <FormBuilder
              fields={[
                {
                  name: "email",
                  label: "Email address",
                  type: "email",
                  required: true,
                },
              ]}
              submitLabel="Send request"
              submittingLabel="Sending request..."
              onSubmit={async (values) => {
                await new Promise((resolve) =>
                  setTimeout(resolve, 1200)
                );
                setSubmittedValues(values);
              }}
            />

            {submittedValues && (
              <p className="infinity-doc-form-builder-success">
                Submission completed. Check the values displayed above
                in the documentation examples.
              </p>
            )}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Async submit handler"
          code={`<FormBuilder
  fields={fields}
  submitLabel="Send request"
  submittingLabel="Sending request..."
  onSubmit={async (values) => {
    await saveFormData(values);
    console.log("Saved successfully");
  }}
/>`}
        />

        <div className="infinity-doc-api-note">
          FormBuilder resets its submitting state in a finally block. It
          does not provide a built-in success or failure message. Handle
          those outcomes in your onSubmit callback.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Disabled state"
        description="Set disabled to disable the generated controls and prevent submission."
      >
        <DocsPreview
          title="Toggle disabled state"
          description="Switch between enabled and disabled form states."
        >
          <div className="infinity-doc-form-builder-preview">
            <label className="infinity-doc-form-builder-toggle">
              <input
                type="checkbox"
                checked={disabled}
                onChange={(event) => setDisabled(event.target.checked)}
              />
              Disable form
            </label>

            <FormBuilder
              fields={basicFields}
              disabled={disabled}
              onSubmit={handleSubmit}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled form"
          code={`<FormBuilder
  fields={fields}
  disabled
  onSubmit={handleSubmit}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Custom footer"
        description="Use footer to render additional content before the built-in submit button."
      >
        <DocsPreview
          title="Custom footer content"
          description="Add supplementary content or actions to the form footer."
        >
          <div className="infinity-doc-form-builder-preview">
            <FormBuilder
              fields={basicFields}
              footer={
                <span className="infinity-doc-form-builder-footer-note">
                  Your information will be kept private.
                </span>
              }
              onSubmit={handleSubmit}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Footer content"
          code={`<FormBuilder
  fields={fields}
  footer={
    <span>
      Your information will be kept private.
    </span>
  }
  onSubmit={handleSubmit}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Field configuration"
        description="Each field type has a base set of properties and additional properties for its specific control."
      >
        <DocsPropsTable
          props={[
            {
              name: "name",
              type: "string",
              defaultValue: "Required",
              description: "Unique field key used in the values object.",
            },
            {
              name: "label",
              type: "string",
              defaultValue: "Required",
              description: "Visible field label.",
            },
            {
              name: "type",
              type: "FormBuilderField type",
              defaultValue: "Required",
              description: "Selects the field control to render.",
            },
            {
              name: "description",
              type: "string",
              defaultValue: "undefined",
              description: "Additional field description shown below the control.",
            },
            {
              name: "placeholder",
              type: "string",
              defaultValue: "undefined",
              description: "Placeholder for supported text, textarea, and select controls.",
            },
            {
              name: "required",
              type: "boolean",
              defaultValue: "false",
              description: "Marks the field as required during component validation.",
            },
            {
              name: "disabled",
              type: "boolean",
              defaultValue: "false",
              description: "Disables the individual field.",
            },
            {
              name: "defaultValue",
              type: "FormBuilderValue",
              defaultValue: "undefined",
              description: "Initial value used when initialValues does not supply this field.",
            },
            {
              name: "requiredMessage",
              type: "string",
              defaultValue: "Generated message",
              description: "Custom message for a required field validation error.",
            },
          ]}
        />

        <DocsPreview
          title="Select and radio options"
          description="Options use a label and string value, with an optional disabled property."
        >
          <div className="infinity-doc-form-builder-preview">
            <FormBuilder
              fields={[
                {
                  name: "department",
                  label: "Department",
                  type: "select",
                  options: [
                    { label: "Development", value: "dev" },
                    { label: "Design", value: "design" },
                    {
                      label: "Management",
                      value: "management",
                      disabled: true,
                    },
                  ],
                },
                {
                  name: "priority",
                  label: "Priority",
                  type: "radio",
                  options: [
                    { label: "Low", value: "low" },
                    { label: "Medium", value: "medium" },
                    { label: "High", value: "high" },
                  ],
                },
              ]}
              onSubmit={handleSubmit}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Field-specific properties"
          code={`// Text and number fields
{
  name: "username",
  label: "Username",
  type: "text",
  minLength: 3,
  maxLength: 20,
  pattern: "^[a-zA-Z0-9]+$",
  patternMessage: "Use letters and numbers only.",
}

// Number fields
{
  name: "age",
  label: "Age",
  type: "number",
  min: 18,
  max: 100,
}

// Textarea fields
{
  name: "message",
  label: "Message",
  type: "textarea",
  rows: 5,
  minLength: 10,
  maxLength: 500,
}

// Select and radio fields
{
  name: "plan",
  label: "Plan",
  type: "select",
  options: [
    { label: "Basic", value: "basic" },
    { label: "Pro", value: "pro" },
    {
      label: "Enterprise",
      value: "enterprise",
      disabled: true,
    },
  ],
}`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Type definitions"
        description="Exported types for field values, options, and field configurations."
      >
        <DocsCodeBlock
          title="Value and option types"
          code={`export type FormBuilderValue =
  | string
  | number
  | boolean;

export type FormBuilderValues =
  Record<string, FormBuilderValue>;

export interface FormBuilderOption {
  label: string;
  value: string;
  disabled?: boolean;
}`}
        />

        <DocsCodeBlock
          title="Field types"
          code={`export interface FormBuilderTextField
  extends BaseFormField {
  type:
    | "text"
    | "email"
    | "password"
    | "number"
    | "tel"
    | "url";
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: string;
  patternMessage?: string;
}

export interface FormBuilderTextareaField
  extends BaseFormField {
  type: "textarea";
  rows?: number;
  minLength?: number;
  maxLength?: number;
}

export interface FormBuilderSelectField
  extends BaseFormField {
  type: "select";
  options: FormBuilderOption[];
}

export interface FormBuilderRadioField
  extends BaseFormField {
  type: "radio";
  options: FormBuilderOption[];
}

export interface FormBuilderCheckboxField
  extends BaseFormField {
  type: "checkbox" | "switch";
  defaultValue?: boolean;
}

export type FormBuilderField =
  | FormBuilderTextField
  | FormBuilderTextareaField
  | FormBuilderSelectField
  | FormBuilderRadioField
  | FormBuilderCheckboxField;`}
        />

        <DocsCodeBlock
          title="Component props"
          code={`export interface FormBuilderProps {
  fields: FormBuilderField[];
  initialValues?: Partial<FormBuilderValues>;
  onSubmit: (
    values: FormBuilderValues
  ) => void | Promise<void>;
  onChange?: (values: FormBuilderValues) => void;
  submitLabel?: string;
  submittingLabel?: string;
  columns?: 1 | 2 | 3;
  disabled?: boolean;
  className?: string;
  footer?: ReactNode;
}`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="API reference"
        description="Properties supported by the FormBuilder component."
      >
        <DocsPropsTable props={formBuilderProps} />

        <div className="infinity-doc-api-note">
          FormBuilder manages its own field state. Changing fields or
          initialValues after the component has mounted does not automatically
          reinitialize the internal values.
        </div>
      </DocsSection>

      <DocsSection
        number="13"
        title="Import"
        description="Import FormBuilder and the related types from Infinity UI."
      >
        <DocsCodeBlock
          title="Import statement"
          code={`import {
  FormBuilder,
  type FormBuilderProps,
  type FormBuilderField,
  type FormBuilderValues,
  type FormBuilderValue,
  type FormBuilderOption,
} from "@infinity/ui";`}
        />
      </DocsSection>
    </div>
  );
}
