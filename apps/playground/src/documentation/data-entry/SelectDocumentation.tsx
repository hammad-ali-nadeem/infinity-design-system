
import { useState } from "react";
import { Select, type SelectOption, type SelectValue } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const basicOptions: SelectOption[] = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Orange", value: "orange" },
  { label: "Mango", value: "mango" },
];

const countryOptions: SelectOption[] = [
  { label: "Pakistan", value: "pk" },
  { label: "United States", value: "us" },
  { label: "United Kingdom", value: "uk" },
  { label: "United Arab Emirates", value: "uae" },
  { label: "Canada", value: "ca" },
];

const departmentOptions: SelectOption[] = [
  { label: "Engineering", value: "engineering" },
  { label: "Design", value: "design" },
  { label: "Marketing", value: "marketing" },
  { label: "Human Resources", value: "hr" },
  { label: "Finance", value: "finance" },
];

const disabledOptions: SelectOption[] = [
  { label: "Available option", value: "available" },
  { label: "Disabled option", value: "disabled", disabled: true },
  { label: "Another available option", value: "another" },
];

const selectProps: DocsProp[] = [
  {
    name: "options",
    type: "SelectOption[]",
    defaultValue: "Required",
    description: "Available options. Each option contains a label, value, and optional disabled property.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Visible label displayed above the select field.",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: '"Select an option"',
    description: "Text displayed when no option is selected.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "undefined",
    description: "Supporting text displayed below the field.",
  },
  {
    name: "errorMessage",
    type: "string",
    defaultValue: "undefined",
    description: "Validation error displayed below the field. Also applies the error state.",
  },
  {
    name: "value",
    type: "SelectValue",
    defaultValue: "undefined",
    description: "Controlled selected value. Can be a string or an array of strings.",
  },
  {
    name: "defaultValue",
    type: "SelectValue",
    defaultValue: "undefined",
    description: "Initial value for uncontrolled usage.",
  },
  {
    name: "onValueChange",
    type: "(value: SelectValue) => void",
    defaultValue: "undefined",
    description: "Callback invoked whenever the selection changes.",
  },
  {
    name: "multiple",
    type: "boolean",
    defaultValue: "false",
    description: "Allows selecting multiple options.",
  },
  {
    name: "searchable",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a search field inside the dropdown.",
  },
  {
    name: "clearable",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a control for clearing the current selection.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the trigger while loading and displays a loading message if the dropdown is open.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the entire select component.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a required indicator and sets the accessible required state.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the dimensions of the select field.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "true",
    description: "Makes the select field fill its available width.",
  },
  {
    name: "id",
    type: "string",
    defaultValue: "Generated ID",
    description: "Accessible identifier for the select field.",
  },
  {
    name: "name",
    type: "string",
    defaultValue: "undefined",
    description: "HTML form field name. The component submits its selection through a hidden input.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class applied to the select trigger.",
  },
  {
    name: "emptyMessage",
    type: "string",
    defaultValue: '"No options found."',
    description: "Message displayed when no options match the search.",
  },
  {
    name: "searchPlaceholder",
    type: "string",
    defaultValue: '"Search options..."',
    description: "Accessible placeholder and label for the search field.",
  },
];

const optionProps: DocsProp[] = [
  {
    name: "label",
    type: "string",
    defaultValue: "Required",
    description: "Text displayed for the option.",
  },
  {
    name: "value",
    type: "string",
    defaultValue: "Required",
    description: "Unique value identifying the option.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents the option from being selected.",
  },
];

export default function SelectDocumentation() {
  const [singleValue, setSingleValue] = useState<SelectValue>("");
  const [multipleValue, setMultipleValue] = useState<SelectValue>([
    "engineering",
  ]);
  const [controlledValue, setControlledValue] = useState<SelectValue>("pk");
  const [formCountry, setFormCountry] = useState<SelectValue>("");

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Select"
        description="A customizable selection component for choosing one or multiple options. Supports searchable dropdowns, validation messages, disabled options, and controlled or uncontrolled usage."
        metadata={["Single & Multiple Selection", "Searchable", "Keyboard Accessible"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Use the Select component to present a list of available options. Provide an options array containing a label and value for each choice."
      >
        <DocsPreview title="Basic select">
          <div className="infinity-doc-demo-stack">
            <Select
              label="Choose a fruit"
              placeholder="Select a fruit"
              options={basicOptions}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BasicSelect.tsx"
          code={`import { Select } from "@infinity/ui";

const options = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Orange", value: "orange" },
];

export function BasicSelect() {
  return (
    <Select
      label="Choose a fruit"
      placeholder="Select a fruit"
      options={options}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Sizes"
        description="Choose between three predefined sizes to match the surrounding form controls and layout."
      >
        <DocsPreview title="Select sizes">
          <div className="infinity-doc-demo-stack">
            <Select
              label="Small"
              size="sm"
              options={basicOptions}
              placeholder="Small select"
            />
            <Select
              label="Medium"
              size="md"
              options={basicOptions}
              placeholder="Medium select"
            />
            <Select
              label="Large"
              size="lg"
              options={basicOptions}
              placeholder="Large select"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="SelectSizes.tsx"
          code={`<Select
  label="Small"
  size="sm"
  options={options}
/>

<Select
  label="Medium"
  size="md"
  options={options}
/>

<Select
  label="Large"
  size="lg"
  options={options}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Helper Text and Validation"
        description="Use helper text to provide additional guidance and error messages to communicate validation problems."
      >
        <DocsPreview title="Validation states">
          <div className="infinity-doc-demo-stack">
            <Select
              label="Country"
              options={countryOptions}
              placeholder="Select your country"
              helperText="Choose the country where you currently live."
            />
            <Select
              label="Country"
              options={countryOptions}
              placeholder="Select your country"
              errorMessage="Please select a country."
            />
            <Select
              label="Country"
              options={countryOptions}
              placeholder="Select your country"
              required
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="SelectValidation.tsx"
          code={`<Select
  label="Country"
  options={countryOptions}
  helperText="Choose your country."
/>

<Select
  label="Country"
  options={countryOptions}
  errorMessage="Please select a country."
/>

<Select
  label="Country"
  options={countryOptions}
  required
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Searchable Select"
        description="Enable searchable to display a search field inside the dropdown. Options are filtered by their labels as the user types."
      >
        <DocsPreview title="Search options">
          <div className="infinity-doc-demo-stack">
            <Select
              label="Select a country"
              options={countryOptions}
              placeholder="Choose a country"
              searchable
              searchPlaceholder="Find a country..."
              emptyMessage="No matching countries."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="SearchableSelect.tsx"
          code={`<Select
  label="Select a country"
  options={countryOptions}
  placeholder="Choose a country"
  searchable
  searchPlaceholder="Find a country..."
  emptyMessage="No matching countries."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Multiple Selection"
        description="Enable multiple to allow users to select more than one option. The selected field displays the number of selected options."
      >
        <DocsPreview title="Multiple select">
          <div className="infinity-doc-demo-stack">
            <Select
              label="Departments"
              options={departmentOptions}
              placeholder="Select departments"
              multiple
              defaultValue={["engineering", "design"]}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="MultipleSelect.tsx"
          code={`<Select
  label="Departments"
  options={departmentOptions}
  placeholder="Select departments"
  multiple
  defaultValue={["engineering", "design"]}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Clearable Selection"
        description="Enable clearable to display a clear-selection control when at least one option is selected."
      >
        <DocsPreview title="Clear selection">
          <div className="infinity-doc-demo-stack">
            <Select
              label="Select a fruit"
              options={basicOptions}
              defaultValue="banana"
              clearable
            />
            <Select
              label="Select multiple fruits"
              options={basicOptions}
              defaultValue={["apple", "orange"]}
              multiple
              clearable
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ClearableSelect.tsx"
          code={`<Select
  label="Select a fruit"
  options={options}
  defaultValue="banana"
  clearable
/>

<Select
  label="Select multiple fruits"
  options={options}
  defaultValue={["apple", "orange"]}
  multiple
  clearable
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled Options"
        description="Individual options can be disabled by setting disabled to true. Disabled options remain visible but cannot be selected."
      >
        <DocsPreview title="Disabled options">
          <div className="infinity-doc-demo-stack">
            <Select
              label="Choose an option"
              options={disabledOptions}
              placeholder="Select an option"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="DisabledOptions.tsx"
          code={`const options = [
  { label: "Available option", value: "available" },
  {
    label: "Disabled option",
    value: "disabled",
    disabled: true,
  },
  {
    label: "Another available option",
    value: "another",
  },
];

<Select
  label="Choose an option"
  options={options}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Controlled Select"
        description="Use value and onValueChange when the selected value needs to be managed by the parent component."
      >
        <DocsPreview title="Controlled selection">
          <div className="infinity-doc-demo-stack">
            <Select
              label="Controlled country"
              options={countryOptions}
              value={controlledValue}
              onValueChange={setControlledValue}
              clearable
            />
            <div className="infinity-doc-api-note">
              Selected value: {String(controlledValue || "None")}
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ControlledSelect.tsx"
          code={`import { useState } from "react";
import { Select, type SelectValue } from "@infinity/ui";

export function ControlledSelect() {
  const [value, setValue] = useState<SelectValue>("pk");

  return (
    <Select
      label="Controlled country"
      options={[
        { label: "Pakistan", value: "pk" },
        { label: "United States", value: "us" },
        { label: "United Kingdom", value: "uk" },
      ]}
      value={value}
      onValueChange={setValue}
      clearable
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Controlled Multiple Select"
        description="For multiple selection, manage an array of selected values in the parent component."
      >
        <DocsPreview title="Controlled multiple selection">
          <div className="infinity-doc-demo-stack">
            <Select
              label="Your departments"
              options={departmentOptions}
              multiple
              value={multipleValue}
              onValueChange={setMultipleValue}
              clearable
            />
            <div className="infinity-doc-api-note">
              Selected values:{" "}
              {Array.isArray(multipleValue)
                ? multipleValue.join(", ") || "None"
                : multipleValue}
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ControlledMultipleSelect.tsx"
          code={`import { useState } from "react";
import { Select, type SelectValue } from "@infinity/ui";

export function ControlledMultipleSelect() {
  const [values, setValues] = useState<SelectValue>([
    "engineering",
  ]);

  return (
    <Select
      label="Your departments"
      options={[
        { label: "Engineering", value: "engineering" },
        { label: "Design", value: "design" },
        { label: "Marketing", value: "marketing" },
      ]}
      multiple
      value={values}
      onValueChange={setValues}
      clearable
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Disabled and Loading States"
        description="Use disabled to prevent interaction with the entire component. Use loading to disable the trigger while options are loading."
      >
        <DocsPreview title="Disabled and loading">
          <div className="infinity-doc-demo-stack">
            <Select
              label="Disabled select"
              options={basicOptions}
              defaultValue="apple"
              disabled
            />
            <Select
              label="Loading options"
              options={[]}
              loading
              placeholder="Loading..."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="SelectStates.tsx"
          code={`<Select
  label="Disabled select"
  options={options}
  defaultValue="apple"
  disabled
/>

<Select
  label="Loading options"
  options={[]}
  loading
  placeholder="Loading..."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Custom Width"
        description="By default, the select fills its available width. Set fullWidth to false when a more compact field is needed."
      >
        <DocsPreview title="Width options">
          <div className="infinity-doc-demo-stack">
            <Select
              label="Full width"
              options={basicOptions}
              fullWidth
            />
            <Select
              label="Content width"
              options={basicOptions}
              fullWidth={false}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="SelectWidth.tsx"
          code={`<Select
  label="Full width"
  options={options}
  fullWidth
/>

<Select
  label="Content width"
  options={options}
  fullWidth={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="Form Example"
        description="Combine Select with other form fields and manage its value through state. The name prop provides a hidden form field containing the selected value."
      >
        <DocsPreview title="Example form">
          <form
            className="infinity-doc-demo-stack"
            onSubmit={(event) => {
              event.preventDefault();
              alert(`Selected country: ${String(formCountry || "None")}`);
            }}
          >
            <Select
              label="Country"
              name="country"
              options={countryOptions}
              placeholder="Select your country"
              value={formCountry}
              onValueChange={setFormCountry}
              required
              searchable
              clearable
              helperText="Choose your country of residence."
            />
            <button
              type="submit"
              className="infinity-doc-demo-button"
            >
              Submit
            </button>
          </form>
        </DocsPreview>

        <DocsCodeBlock
          title="SelectForm.tsx"
          code={`import { useState } from "react";
import { Select, type SelectValue } from "@infinity/ui";

export function SelectForm() {
  const [country, setCountry] = useState<SelectValue>("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log("Selected country:", country);
  }

  return (
    <form onSubmit={handleSubmit}>
      <Select
        label="Country"
        name="country"
        options={[
          { label: "Pakistan", value: "pk" },
          { label: "United States", value: "us" },
          { label: "United Kingdom", value: "uk" },
        ]}
        placeholder="Select your country"
        value={country}
        onValueChange={setCountry}
        required
        searchable
        clearable
        helperText="Choose your country of residence."
      />

      <button type="submit">Submit</button>
    </form>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="13"
        title="API Reference"
        description="Complete list of supported Select properties."
      >
        <DocsPropsTable props={selectProps} />

        <div className="infinity-doc-api-note">
          <strong>SelectValue:</strong> string | string[]
          <br />
          <strong>SelectSize:</strong> "sm" | "md" | "lg"
        </div>
      </DocsSection>

      <DocsSection
        number="14"
        title="SelectOption Reference"
        description="Each option in the options array follows this structure."
      >
        <DocsPropsTable props={optionProps} />

        <DocsCodeBlock
          title="SelectOption.ts"
          code={`export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export type SelectValue = string | string[];

export type SelectSize = "sm" | "md" | "lg";`}
        />
      </DocsSection>

      <DocsSection
        number="15"
        title="Usage Guidelines"
        description="Recommendations for using Select consistently and accessibly."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use clear labels</strong>
            <p>Give each select field a descriptive label so users understand what they are choosing.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep option labels meaningful</strong>
            <p>Use concise and recognizable labels, and ensure each option has a unique value.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use search for longer lists</strong>
            <p>Enable searchable when users need to find an option in a larger collection.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose multiple selection carefully</strong>
            <p>Enable multiple only when users are expected to choose more than one option.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Explain validation errors</strong>
            <p>Use errorMessage to tell users what needs to be corrected.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use controlled state when necessary</strong>
            <p>Use value and onValueChange when the selection must be synchronized with other application state.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Consider keyboard interaction</strong>
            <p>The dropdown supports arrow navigation, Home, End, Enter, Space, and Escape keyboard controls.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
