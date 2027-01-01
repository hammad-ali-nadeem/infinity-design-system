import { useState } from "react";
import { Checkbox, CheckboxGroup } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const checkboxProps: DocsProp[] = [
  {
    name: "label",
    type: "string",
    defaultValue: "—",
    description: "Text label displayed beside the checkbox.",
  },
  {
    name: "description",
    type: "string",
    defaultValue: "—",
    description: "Additional descriptive text displayed with the checkbox.",
  },
  {
    name: "errorMessage",
    type: "string",
    defaultValue: "—",
    description: "Validation error message displayed with the checkbox.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the size of the checkbox.",
  },
  {
    name: "indeterminate",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the checkbox in an indeterminate visual state.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Allows the checkbox to occupy the available width.",
  },
  {
    name: "checked",
    type: "boolean",
    defaultValue: "—",
    description: "Controls the checked state.",
  },
  {
    name: "defaultChecked",
    type: "boolean",
    defaultValue: "false",
    description: "Sets the initial checked state for an uncontrolled checkbox.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables checkbox interaction.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents the checkbox from being changed.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Marks the checkbox as required.",
  },
];

const checkboxGroupProps: DocsProp[] = [
  {
    name: "options",
    type: "CheckboxGroupOption[]",
    defaultValue: "—",
    description: "Options displayed inside the checkbox group.",
  },
  {
    name: "value",
    type: "string[]",
    defaultValue: "—",
    description: "Currently selected option values for controlled usage.",
  },
  {
    name: "defaultValue",
    type: "string[]",
    defaultValue: "—",
    description: "Initial selected values for uncontrolled usage.",
  },
  {
    name: "onValueChange",
    type: "(value: string[]) => void",
    defaultValue: "—",
    description: "Callback invoked when the selected values change.",
  },
  {
    name: "orientation",
    type: '"horizontal" | "vertical"',
    defaultValue: '"vertical"',
    description: "Controls the layout direction of the options.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Sets the size of the checkboxes in the group.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables all options in the group.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents selection changes in the group.",
  },
  {
    name: "minSelected",
    type: "number",
    defaultValue: "—",
    description: "Minimum number of options that must be selected.",
  },
  {
    name: "maxSelected",
    type: "number",
    defaultValue: "—",
    description: "Maximum number of options that can be selected.",
  },
];

const checkboxGroupOptions = [
  {
    label: "React",
    value: "react",
    description: "Build user interfaces with React.",
  },
  {
    label: "Next.js",
    value: "nextjs",
    description: "Build full-stack React applications.",
  },
  {
    label: "TypeScript",
    value: "typescript",
    description: "Add static typing to JavaScript.",
  },
  {
    label: "Vue",
    value: "vue",
    description: "Build interfaces with Vue.",
  },
];

export default function CheckboxDocumentation() {
  const [checked, setChecked] = useState(true);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "react",
    "nextjs",
  ]);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Checkbox"
        description="Checkboxes allow users to select one or more options from a list. Use Checkbox for individual selections and CheckboxGroup to manage related options together."
        metadata={["Form control", "Single and multiple selection", "Accessible"]}
      />

      <DocsSection
        number="01"
        title="Basic Checkbox"
        description="Use Checkbox to provide a single selectable option."
      >
        <DocsPreview title="Basic checkbox">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Checkbox label="Accept terms and conditions" />
              <Checkbox label="Subscribe to newsletter" />
              <Checkbox label="Remember me" defaultChecked />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic checkbox example"
          code={`import { Checkbox } from "@infinity/ui";

export function BasicCheckboxExample() {
  return (
    <>
      <Checkbox label="Accept terms and conditions" />

      <Checkbox label="Subscribe to newsletter" />

      <Checkbox
        label="Remember me"
        defaultChecked
      />
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Checkbox Sizes"
        description="Use the size property to choose between small, medium, and large checkboxes."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Checkbox size="sm" label="Small checkbox" />
              <Checkbox size="md" label="Medium checkbox" />
              <Checkbox size="lg" label="Large checkbox" />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Checkbox sizes"
          code={`<Checkbox size="sm" label="Small checkbox" />

<Checkbox size="md" label="Medium checkbox" />

<Checkbox size="lg" label="Large checkbox" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Checkbox with Description"
        description="Use description to provide additional information about an option."
      >
        <DocsPreview title="Checkbox descriptions">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Checkbox
                label="Email notifications"
                description="Receive updates and announcements by email."
              />

              <Checkbox
                label="Product updates"
                description="Get information about new features and improvements."
              />

              <Checkbox
                label="Marketing communications"
                description="Receive promotional offers and relevant news."
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Checkbox with description"
          code={`<Checkbox
  label="Email notifications"
  description="Receive updates and announcements by email."
/>

<Checkbox
  label="Product updates"
  description="Get information about new features and improvements."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Disabled and Error States"
        description="Use disabled to prevent interaction and errorMessage to communicate a validation problem."
      >
        <DocsPreview title="Disabled and error states">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Checkbox
                label="Disabled unchecked"
                disabled
              />

              <Checkbox
                label="Disabled checked"
                defaultChecked
                disabled
              />

              <Checkbox
                label="Checkbox with an error"
                errorMessage="You must accept this option to continue."
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled and error states"
          code={`<Checkbox
  label="Disabled unchecked"
  disabled
/>

<Checkbox
  label="Disabled checked"
  defaultChecked
  disabled
/>

<Checkbox
  label="Checkbox with an error"
  errorMessage="You must accept this option to continue."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Indeterminate State"
        description="The indeterminate state represents a partially selected group of options. It is commonly used for parent checkboxes."
      >
        <DocsPreview title="Indeterminate checkbox">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Checkbox
                label="Select all permissions"
                indeterminate
              />

              <Checkbox
                label="All permissions selected"
                defaultChecked
              />

              <Checkbox label="No permissions selected" />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Indeterminate checkbox"
          code={`<Checkbox
  label="Select all permissions"
  indeterminate
/>`}
        />

        <div className="infinity-doc-api-note">
          Indeterminate is a visual state commonly used to represent partial
          selection. Manage the actual selected values in your application
          state.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Controlled Checkbox"
        description="Use checked and onChange to manage the checkbox state through React."
      >
        <DocsPreview title="Controlled checkbox">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <Checkbox
                label="Enable notifications"
                checked={checked}
                onChange={(event) => setChecked(event.target.checked)}
              />

              <p className="infinity-doc-example-label">
                Current state: {checked ? "Checked" : "Unchecked"}
              </p>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled checkbox example"
          code={`import { useState } from "react";
import { Checkbox } from "@infinity/ui";

export function ControlledCheckboxExample() {
  const [checked, setChecked] = useState(true);

  return (
    <Checkbox
      label="Enable notifications"
      checked={checked}
      onChange={(event) => setChecked(event.target.checked)}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Basic Checkbox Group"
        description="Use CheckboxGroup to display and manage multiple related checkbox options."
      >
        <DocsPreview title="Basic checkbox group">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <CheckboxGroup
                options={checkboxGroupOptions}
                defaultValue={["react"]}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic checkbox group"
          code={`import { CheckboxGroup } from "@infinity/ui";

const options = [
  {
    label: "React",
    value: "react",
  },
  {
    label: "Next.js",
    value: "nextjs",
  },
  {
    label: "TypeScript",
    value: "typescript",
  },
  {
    label: "Vue",
    value: "vue",
  },
];

export function BasicCheckboxGroupExample() {
  return (
    <CheckboxGroup
      options={options}
      defaultValue={["react"]}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Group Orientation and Sizes"
        description="Use orientation to arrange options horizontally or vertically, and size to control checkbox dimensions."
      >
        <DocsPreview title="Group orientation">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <p className="infinity-doc-example-label">
                Vertical orientation
              </p>

              <CheckboxGroup
                options={checkboxGroupOptions}
                defaultValue={["react"]}
                orientation="vertical"
                size="md"
              />
            </div>

            <div className="infinity-doc-demo-group">
              <p className="infinity-doc-example-label">
                Horizontal orientation
              </p>

              <CheckboxGroup
                options={checkboxGroupOptions}
                defaultValue={["nextjs"]}
                orientation="horizontal"
                size="sm"
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Orientation and size"
          code={`<CheckboxGroup
  options={options}
  defaultValue={["react"]}
  orientation="vertical"
  size="md"
/>

<CheckboxGroup
  options={options}
  defaultValue={["nextjs"]}
  orientation="horizontal"
  size="sm"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Controlled Checkbox Group"
        description="Use value and onValueChange to control the selected options with React state."
      >
        <DocsPreview title="Controlled group">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <CheckboxGroup
                options={checkboxGroupOptions}
                value={selectedSkills}
                onValueChange={setSelectedSkills}
                orientation="vertical"
              />

              <p className="infinity-doc-example-label">
                Selected values:{" "}
                {selectedSkills.length > 0
                  ? selectedSkills.join(", ")
                  : "None"}
              </p>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled checkbox group"
          code={`import { useState } from "react";
import { CheckboxGroup } from "@infinity/ui";

const options = [
  { label: "React", value: "react" },
  { label: "Next.js", value: "nextjs" },
  { label: "TypeScript", value: "typescript" },
  { label: "Vue", value: "vue" },
];

export function ControlledCheckboxGroupExample() {
  const [selectedSkills, setSelectedSkills] = useState<string[]>([
    "react",
    "nextjs",
  ]);

  return (
    <CheckboxGroup
      options={options}
      value={selectedSkills}
      onValueChange={setSelectedSkills}
      orientation="vertical"
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Selection Limits"
        description="Use minSelected and maxSelected to define how many options users must or can select."
      >
        <DocsPreview title="Minimum and maximum selections">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <p className="infinity-doc-example-label">
                Select between 1 and 2 technologies
              </p>

              <CheckboxGroup
                options={checkboxGroupOptions}
                defaultValue={["react"]}
                minSelected={1}
                maxSelected={2}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Selection limits"
          code={`<CheckboxGroup
  options={options}
  defaultValue={["react"]}
  minSelected={1}
  maxSelected={2}
/>`}
        />

        <div className="infinity-doc-api-note">
          The group applies the configured minimum and maximum selection
          limits when users change their selections.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Disabled and Read-Only Groups"
        description="Use disabled to prevent interaction with the group, or readOnly to display its current selection without allowing changes."
      >
        <DocsPreview title="Disabled and read-only groups">
          <div className="infinity-doc-demo-grid">
            <div className="infinity-doc-demo-group">
              <p className="infinity-doc-example-label">
                Disabled group
              </p>

              <CheckboxGroup
                options={checkboxGroupOptions}
                defaultValue={["react", "typescript"]}
                disabled
              />
            </div>

            <div className="infinity-doc-demo-group">
              <p className="infinity-doc-example-label">
                Read-only group
              </p>

              <CheckboxGroup
                options={checkboxGroupOptions}
                defaultValue={["nextjs", "vue"]}
                readOnly
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled and read-only groups"
          code={`<CheckboxGroup
  options={options}
  defaultValue={["react", "typescript"]}
  disabled
/>

<CheckboxGroup
  options={options}
  defaultValue={["nextjs", "vue"]}
  readOnly
/>`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="Checkbox API Reference"
        description="Properties supported by the individual Checkbox component."
      >
        <DocsPropsTable props={checkboxProps} />

        <div className="infinity-doc-api-note">
          Checkbox also supports standard native HTML checkbox attributes,
          including name, value, required, disabled, and readOnly.
        </div>
      </DocsSection>

      <DocsSection
        number="13"
        title="CheckboxGroup API Reference"
        description="Properties supported by CheckboxGroup."
      >
        <DocsPropsTable props={checkboxGroupProps} />

        <div className="infinity-doc-api-note">
          The group uses string values to identify selected options.
          onValueChange receives the updated array of selected values.
        </div>
      </DocsSection>

      <DocsSection
        number="14"
        title="Usage Guidelines"
        description="Follow these recommendations to make checkbox interactions clear and accessible."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use clear option labels</strong>
            <p>
              Each checkbox should have a concise label that explains exactly
              what the user is selecting.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Group related options</strong>
            <p>
              Use CheckboxGroup when multiple checkboxes belong to the same
              selection or form field.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide descriptions when needed</strong>
            <p>
              Use descriptions to explain the purpose or consequences of an
              option without making its label unnecessarily long.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use indeterminate for partial selection</strong>
            <p>
              Use the indeterminate state when a parent option represents a
              group in which only some child options are selected.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep selection limits understandable</strong>
            <p>
              When using minimum or maximum selection limits, explain those
              requirements to users near the group.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Preserve accessibility</strong>
            <p>
              Use meaningful labels and descriptions, and ensure disabled and
              read-only states are used appropriately.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}