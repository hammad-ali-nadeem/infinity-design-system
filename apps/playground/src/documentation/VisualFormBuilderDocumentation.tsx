
import { useState } from "react";

import {
  VisualFormBuilder,
  type FormBuilderField,
  type FormBuilderValues,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const initialFields: FormBuilderField[] = [
  {
    name: "full_name",
    label: "Full Name",
    type: "text",
    placeholder: "Enter your full name",
    required: true,
    description: "Enter your first and last name.",
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    placeholder: "name@example.com",
    required: true,
  },
  {
    name: "department",
    label: "Department",
    type: "select",
    options: [
      { label: "Development", value: "development" },
      { label: "Design", value: "design" },
      { label: "Marketing", value: "marketing" },
    ],
  },
  {
    name: "message",
    label: "Message",
    type: "textarea",
    placeholder: "Write your message",
    rows: 4,
  },
  {
    name: "notifications",
    label: "Enable notifications",
    type: "switch",
    defaultValue: true,
  },
];

const visualFormBuilderProps: DocsProp[] = [
  {
    name: "initialFields",
    type: "FormBuilderField[]",
    defaultValue: "[]",
    description: "Initial field configuration used to populate the builder.",
  },
  {
    name: "onChange",
    type: "(fields: FormBuilderField[]) => void",
    defaultValue: "undefined",
    description: "Called whenever the field configuration changes.",
  },
  {
    name: "onSubmit",
    type: "(values: FormBuilderValues) => void | Promise<void>",
    defaultValue: "undefined",
    description: "Called when the generated preview form is submitted.",
  },
  {
    name: "onSchemaExport",
    type: "(schema: FormBuilderField[]) => void",
    defaultValue: "undefined",
    description: "Called when the schema export callback is triggered.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional class name applied to the builder wrapper.",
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

export default function VisualFormBuilderDocumentation() {
  const [fields, setFields] =
    useState<FormBuilderField[]>(initialFields);

  const [submittedValues, setSubmittedValues] =
    useState<FormBuilderValues | null>(null);

  const [exportedSchema, setExportedSchema] =
    useState<FormBuilderField[] | null>(null);

  const [changeCount, setChangeCount] = useState(0);

  const handleChange = (nextFields: FormBuilderField[]) => {
    setFields(nextFields);
    setChangeCount((count) => count + 1);
  };

  const handleSubmit = (values: FormBuilderValues) => {
    setSubmittedValues(values);
  };

  const handleExport = (schema: FormBuilderField[]) => {
    setExportedSchema(schema);
  };

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Visual Form Builder"
        description="An interactive form designer for creating, configuring, rearranging, previewing, and exporting form schemas visually."
        metadata={["Data Entry", "Form Builder", "Visual Editor"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="VisualFormBuilder provides a visual workspace where you can add fields, select and configure them, rearrange their order, preview the resulting form, and inspect its schema."
      >
        <DocsPreview
          title="Interactive form designer"
          description="Try adding fields, selecting them, changing their properties, and switching between Design, Preview, and Schema."
        >
          <div className="infinity-doc-visual-form-builder-preview">
            <VisualFormBuilder
              initialFields={initialFields}
              onChange={handleChange}
              onSubmit={handleSubmit}
              onSchemaExport={handleExport}
            />
          </div>
        </DocsPreview>

        <div className="infinity-doc-api-note">
          Changes made in this example are managed by the VisualFormBuilder
          component. The callbacks above also expose the updated configuration
          and submitted values to the documentation page.
        </div>
      </DocsSection>

      <DocsSection
        number="02"
        title="Design workspace"
        description="The Design tab contains three main areas: the field palette, the form canvas, and the field properties panel."
      >
        <div className="infinity-doc-visual-form-builder-features">
          <div className="infinity-doc-visual-form-builder-feature">
            <strong>Field palette</strong>
            <p>
              Add new controls from the available field types.
            </p>
          </div>

          <div className="infinity-doc-visual-form-builder-feature">
            <strong>Form canvas</strong>
            <p>
              Select, reorder, duplicate, and remove fields.
            </p>
          </div>

          <div className="infinity-doc-visual-form-builder-feature">
            <strong>Properties panel</strong>
            <p>
              Configure labels, names, descriptions, placeholders, options,
              and validation settings.
            </p>
          </div>
        </div>

        <DocsCodeBlock
          title="Initial fields"
          code={`const fields: FormBuilderField[] = [
  {
    name: "full_name",
    label: "Full Name",
    type: "text",
    required: true,
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    required: true,
  },
];

<VisualFormBuilder initialFields={fields} />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Supported field types"
        description="The field palette supports eleven field types."
      >
        <div className="infinity-doc-visual-form-builder-type-grid">
          {fieldTypes.map((type) => (
            <div
              key={type}
              className="infinity-doc-visual-form-builder-type"
            >
              <code>{type}</code>
            </div>
          ))}
        </div>

        <div className="infinity-doc-api-note">
          New fields are created with default settings. Select and radio
          fields receive two initial options, textarea fields receive four
          rows, and checkbox and switch fields start with false.
        </div>

        <DocsCodeBlock
          title="Adding initial fields"
          code={`const fields: FormBuilderField[] = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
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
    name: "notifications",
    label: "Notifications",
    type: "switch",
    defaultValue: true,
  },
];`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Field configuration"
        description="Select a field in the canvas to edit its available properties."
      >
        <div className="infinity-doc-visual-form-builder-features">
          <div className="infinity-doc-visual-form-builder-feature">
            <strong>General properties</strong>
            <p>Field label, field name, placeholder, and description.</p>
          </div>

          <div className="infinity-doc-visual-form-builder-feature">
            <strong>Choice options</strong>
            <p>
              Configure select and radio options using Label|value entries,
              one per line.
            </p>
          </div>

          <div className="infinity-doc-visual-form-builder-feature">
            <strong>Validation properties</strong>
            <p>
              Configure required status, disabled status, required message,
              minimum length, maximum length, and numeric bounds where
              supported.
            </p>
          </div>
        </div>

        <DocsCodeBlock
          title="Choice option format"
          code={`Development|development
Design|design
Marketing|marketing`}
        />

        <DocsCodeBlock
          title="Field configuration example"
          code={`{
  name: "username",
  label: "Username",
  type: "text",
  placeholder: "Enter username",
  required: true,
  minLength: 4,
  maxLength: 20,
  requiredMessage: "Username is required.",
  description: "Choose a unique username.",
}`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Reordering fields"
        description="Change the order of fields using drag-and-drop or the move-up and move-down controls."
      >
        <div className="infinity-doc-visual-form-builder-features">
          <div className="infinity-doc-visual-form-builder-feature">
            <strong>Drag and drop</strong>
            <p>
              Drag a field card and drop it onto another field to change
              its position.
            </p>
          </div>

          <div className="infinity-doc-visual-form-builder-feature">
            <strong>Move controls</strong>
            <p>
              Use the arrow controls to move a field one position up or down.
            </p>
          </div>
        </div>

        <DocsCodeBlock
          title="Reordering behavior"
          code={`// The field configuration is updated in its new order.
// The onChange callback receives the updated array.

<VisualFormBuilder
  initialFields={fields}
  onChange={(updatedFields) => {
    console.log(updatedFields);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Duplicate and delete"
        description="Duplicate an existing field or remove a field from the form canvas."
      >
        <div className="infinity-doc-visual-form-builder-features">
          <div className="infinity-doc-visual-form-builder-feature">
            <strong>Duplicate</strong>
            <p>
              Creates a copy after the original field, appending Copy to its
              label and generating a new field name.
            </p>
          </div>

          <div className="infinity-doc-visual-form-builder-feature">
            <strong>Delete</strong>
            <p>
              Removes the selected field and selects the first remaining
              field when necessary.
            </p>
          </div>
        </div>

        <div className="infinity-doc-api-note">
          Duplicated select and radio fields also receive copied option
          objects. Other field properties are copied from the original.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Preview"
        description="The Preview tab renders the configured fields using the FormBuilder component."
      >
        <DocsPreview
          title="Preview mode"
          description="Switch to Preview in the interactive builder above to try the generated form."
        >
          <div className="infinity-doc-visual-form-builder-preview">
            <VisualFormBuilder
              initialFields={initialFields}
              onSubmit={handleSubmit}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Preview submission"
          code={`<VisualFormBuilder
  initialFields={fields}
  onSubmit={async (values) => {
    console.log("Submitted values:", values);
  }}
/>`}
        />

        <div className="infinity-doc-api-note">
          The Preview tab uses FormBuilder's validation and submission
          behavior. If onSubmit is not provided, the preview form still
          renders, but no submission callback is performed.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Schema export"
        description="Inspect the generated field configuration in the Schema tab or receive it through the onSchemaExport callback."
      >
        <DocsPreview
          title="Export schema"
          description="Use Export Schema in the interactive builder to switch to the schema view."
        >
          <div className="infinity-doc-visual-form-builder-preview">
            <VisualFormBuilder
              initialFields={initialFields}
              onSchemaExport={handleExport}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Schema export callback"
          code={`<VisualFormBuilder
  initialFields={fields}
  onSchemaExport={(schema) => {
    console.log("Generated schema:", schema);
    saveSchema(schema);
  }}
/>`}
        />

        <div className="infinity-doc-api-note">
          The Export Schema button invokes the callback when provided and
          switches to the Schema tab. The Send Schema to Callback button
          in the Schema tab invokes the callback without changing tabs.
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Change tracking"
        description="Use onChange to receive the updated field configuration whenever the builder modifies its fields."
      >
        <DocsPreview
          title="Live change tracking"
          description="Modify the builder to see how many field configuration updates have occurred."
        >
          <div className="infinity-doc-visual-form-builder-preview">
            <VisualFormBuilder
              initialFields={initialFields}
              onChange={handleChange}
            />

            <p className="infinity-doc-visual-form-builder-state">
              Change callbacks received: <strong>{changeCount}</strong>
            </p>
            <p className="infinity-doc-visual-form-builder-state">
              Current configured fields: <strong>{fields.length}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Change callback"
          code={`<VisualFormBuilder
  initialFields={fields}
  onChange={(updatedFields) => {
    setFields(updatedFields);
  }}
/>`}
        />

        <div className="infinity-doc-api-note">
          The initialFields prop initializes internal state when the
          component mounts. Subsequent changes to the parent prop do not
          automatically replace the builder's internal fields.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Submitted values"
        description="The onSubmit callback receives the values collected by the generated preview form."
      >
        <DocsPreview
          title="Submission result"
          description="Submit the Preview tab in the interactive builder above to collect values."
        >
          <div className="infinity-doc-visual-form-builder-result">
            {submittedValues ? (
              <pre>{JSON.stringify(submittedValues, null, 2)}</pre>
            ) : (
              <p>No form submission received yet.</p>
            )}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Submission callback"
          code={`<VisualFormBuilder
  initialFields={fields}
  onSubmit={(values) => {
    console.log("Form values:", values);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="API reference"
        description="Properties supported by VisualFormBuilder."
      >
        <DocsPropsTable props={visualFormBuilderProps} />

        <div className="infinity-doc-api-note">
          VisualFormBuilder does not expose a columns property, disabled
          property, or externally controlled active tab. Its layout and
          editing behavior are managed internally.
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="Type definitions"
        description="The exported field type union and component props."
      >
        <DocsCodeBlock
          title="VisualFormBuilderFieldType"
          code={`export type VisualFormBuilderFieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "tel"
  | "url"
  | "textarea"
  | "select"
  | "radio"
  | "checkbox"
  | "switch";`}
        />

        <DocsCodeBlock
          title="VisualFormBuilderProps"
          code={`export interface VisualFormBuilderProps {
  initialFields?: FormBuilderField[];
  onChange?: (fields: FormBuilderField[]) => void;
  onSubmit?: (
    values: FormBuilderValues
  ) => void | Promise<void>;
  onSchemaExport?: (
    schema: FormBuilderField[]
  ) => void;
  className?: string;
}`}
        />
      </DocsSection>

      <DocsSection
        number="13"
        title="Import"
        description="Import the visual builder and its related types from Infinity UI."
      >
        <DocsCodeBlock
          title="Import statement"
          code={`import {
  VisualFormBuilder,
  type VisualFormBuilderProps,
  type VisualFormBuilderFieldType,
  type FormBuilderField,
  type FormBuilderValues,
} from "@infinity/ui";`}
        />
      </DocsSection>
    </div>
  );
}
