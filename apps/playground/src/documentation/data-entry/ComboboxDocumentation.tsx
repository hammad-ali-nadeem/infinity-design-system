import { useState } from "react";
import {
  Combobox,
  type ComboboxOption,
} from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "../components/DocsPropsTable";

const countries: ComboboxOption[] = [
  {
    label: "Pakistan",
    value: "PK",
    description: "South Asia",
  },
  {
    label: "United States",
    value: "US",
    description: "North America",
  },
  {
    label: "United Kingdom",
    value: "UK",
    description: "Europe",
  },
  {
    label: "United Arab Emirates",
    value: "AE",
    description: "Middle East",
  },
  {
    label: "Canada",
    value: "CA",
    description: "North America",
  },
  {
    label: "Australia",
    value: "AU",
    description: "Oceania",
  },
  {
    label: "Germany",
    value: "DE",
    description: "Europe",
  },
];

const comboboxProps: DocsProp[] = [
  {
    name: "options",
    type: "ComboboxOption[]",
    defaultValue: "Required",
    description: "Options available for selection.",
  },
  {
    name: "value",
    type: "string | string[]",
    defaultValue: "undefined",
    description: "Controlled selected value or array of selected values.",
  },
  {
    name: "defaultValue",
    type: "string | string[]",
    defaultValue: "undefined",
    description: "Initial selected value for uncontrolled usage.",
  },
  {
    name: "onValueChange",
    type: "(value: string | string[]) => void",
    defaultValue: "undefined",
    description: "Called when the selected value or values change.",
  },
  {
    name: "onSelect",
    type: "(option: ComboboxOption) => void",
    defaultValue: "undefined",
    description: "Called when an option is clicked or selected.",
  },
  {
    name: "multiple",
    type: "boolean",
    defaultValue: "false",
    description: "Enables multiple selection and selected-value tags.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the size of the combobox.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the loading message in the dropdown.",
  },
  {
    name: "clearable",
    type: "boolean",
    defaultValue: "true",
    description: "Displays a clear-selection button when values are selected.",
  },
  {
    name: "searchable",
    type: "boolean",
    defaultValue: "true",
    description: "Allows users to type and filter available options.",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: '"Select an option..."',
    description: "Placeholder displayed when there is no selected value.",
  },
  {
    name: "emptyMessage",
    type: "string",
    defaultValue: '"No options found."',
    description: "Message displayed when no options match the search.",
  },
  {
    name: "loadingMessage",
    type: "string",
    defaultValue: '"Loading..."',
    description: "Message displayed while loading is true.",
  },
  {
    name: "selectAllLabel",
    type: "string",
    defaultValue: '"Select all"',
    description: "Text displayed on the multiple-selection select-all action.",
  },
  {
    name: "clearAllLabel",
    type: "string",
    defaultValue: '"Clear all"',
    description: "Text displayed on the multiple-selection clear-all action.",
  },
  {
    name: "filterOptions",
    type: "(options: ComboboxOption[], query: string) => ComboboxOption[]",
    defaultValue: "undefined",
    description: "Custom function used to filter available options.",
  },
  {
    name: "dropdownClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class applied to the dropdown.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the combobox and prevents interaction.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class applied to the root element.",
  },
  {
    name: "id",
    type: "string",
    defaultValue: "Generated automatically",
    description: "Input ID. A unique ID is generated when omitted.",
  },
];

const comboboxOptionProps: DocsProp[] = [
  {
    name: "label",
    type: "string",
    defaultValue: "Required",
    description: "Visible text displayed for the option.",
  },
  {
    name: "value",
    type: "string",
    defaultValue: "Required",
    description: "Value associated with the option.",
  },
  {
    name: "description",
    type: "string",
    defaultValue: "undefined",
    description: "Optional secondary text displayed below the label.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents the option from being selected.",
  },
];

function BasicComboboxExample() {
  const [country, setCountry] = useState("");

  return (
    <div className="infinity-doc-example-stack">
      <Combobox
        options={countries}
        value={country}
        onValueChange={(value) => setCountry(value as string)}
        placeholder="Select a country..."
        aria-label="Select a country"
      />

      <p className="infinity-doc-example-label">
        Selected value: {country || "None"}
      </p>
    </div>
  );
}

function MultipleComboboxExample() {
  const [selectedCountries, setSelectedCountries] = useState<string[]>([
    "PK",
    "UK",
  ]);

  return (
    <div className="infinity-doc-example-stack">
      <Combobox
        options={countries}
        multiple
        value={selectedCountries}
        onValueChange={(value) =>
          setSelectedCountries(value as string[])
        }
        placeholder="Select countries..."
        aria-label="Select multiple countries"
      />

      <p className="infinity-doc-example-label">
        Selected values:{" "}
        {selectedCountries.length > 0
          ? selectedCountries.join(", ")
          : "None"}
      </p>
    </div>
  );
}

function UncontrolledComboboxExample() {
  return (
    <Combobox
      options={countries}
      defaultValue="PK"
      placeholder="Select a country..."
      aria-label="Uncontrolled country selection"
    />
  );
}

function SearchableComboboxExample() {
  return (
    <Combobox
      options={countries}
      searchable
      placeholder="Search countries..."
      aria-label="Search countries"
    />
  );
}

function NonSearchableComboboxExample() {
  return (
    <Combobox
      options={countries}
      searchable={false}
      placeholder="Choose a country..."
      aria-label="Choose a country"
    />
  );
}

function CustomFilterExample() {
  const filterCountries = (
    options: ComboboxOption[],
    query: string,
  ) => {
    const normalizedQuery = query.trim().toLowerCase();

    return options.filter((option) => {
      return (
        option.label.toLowerCase().startsWith(normalizedQuery) ||
        option.value.toLowerCase() === normalizedQuery
      );
    });
  };

  return (
    <Combobox
      options={countries}
      filterOptions={filterCountries}
      placeholder="Search by country name..."
      aria-label="Custom country search"
    />
  );
}

function SelectionActionsExample() {
  const [selected, setSelected] = useState<string[]>(["PK"]);

  return (
    <div className="infinity-doc-example-stack">
      <Combobox
        options={countries}
        multiple
        value={selected}
        onValueChange={(value) => setSelected(value as string[])}
        selectAllLabel="Select every country"
        clearAllLabel="Remove all"
        placeholder="Select countries..."
      />

      <p className="infinity-doc-example-label">
        {selected.length} selected
      </p>
    </div>
  );
}

function ComboboxDocumentation() {
  return (
    <>
      <DocsPageHeader
        category="Data Entry"
        title="Combobox"
        description="Combobox provides a searchable selection interface with support for single or multiple values, option descriptions, and keyboard navigation."
        metadata={[
          "Single and multiple selection",
          "Searchable options",
          "Select all and clear all",
          "Keyboard navigation",
        ]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Provide an options array and allow users to select one option."
      >
        <DocsPreview title="Basic combobox">
          <BasicComboboxExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { useState } from "react";
import { Combobox } from "@infinity/ui";

const countries = [
  { label: "Pakistan", value: "PK" },
  { label: "United States", value: "US" },
  { label: "United Kingdom", value: "UK" },
];

export function Example() {
  const [country, setCountry] = useState("");

  return (
    <Combobox
      options={countries}
      value={country}
      onValueChange={(value) => setCountry(value as string)}
      placeholder="Select a country..."
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Single selection"
        description="By default, Combobox allows users to select one option at a time."
      >
        <DocsPreview title="Single selection">
          <Combobox
            options={countries}
            defaultValue="UK"
            placeholder="Select a country..."
            aria-label="Single country selection"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Single selection"
          code={`<Combobox
  options={countries}
  defaultValue="UK"
  placeholder="Select a country..."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Multiple selection"
        description="Enable multiple to allow users to select more than one option. Selected values appear as removable tags."
      >
        <DocsPreview title="Multiple selection">
          <MultipleComboboxExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Multiple selection"
          code={`import { useState } from "react";
import { Combobox } from "@infinity/ui";

export function Example() {
  const [selected, setSelected] = useState(["PK", "UK"]);

  return (
    <Combobox
      options={countries}
      multiple
      value={selected}
      onValueChange={(value) => setSelected(value as string[])}
      placeholder="Select countries..."
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Controlled and uncontrolled"
        description="Use value with onValueChange for controlled state, or defaultValue for an initial uncontrolled selection."
      >
        <DocsPreview title="Uncontrolled example">
          <UncontrolledComboboxExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Uncontrolled usage"
          code={`<Combobox
  options={countries}
  defaultValue="PK"
  placeholder="Select a country..."
/>`}
        />

        <DocsCodeBlock
          title="Controlled usage"
          code={`const [country, setCountry] = useState("PK");

<Combobox
  options={countries}
  value={country}
  onValueChange={(value) => setCountry(value as string)}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Searchable and non-searchable"
        description="Searching is enabled by default. Set searchable to false when users should choose from the list without typing."
      >
        <DocsPreview title="Searchable">
          <SearchableComboboxExample />
        </DocsPreview>

        <DocsPreview title="Non-searchable">
          <NonSearchableComboboxExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Searchable and non-searchable"
          code={`<Combobox
  options={countries}
  searchable
  placeholder="Search countries..."
/>

<Combobox
  options={countries}
  searchable={false}
  placeholder="Choose a country..."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Option descriptions"
        description="Use descriptions to provide additional information about each available option."
      >
        <DocsPreview title="Options with descriptions">
          <Combobox
            options={countries}
            placeholder="Select a country..."
            aria-label="Countries with descriptions"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Option descriptions"
          code={`const countries = [
  {
    label: "Pakistan",
    value: "PK",
    description: "South Asia",
  },
  {
    label: "United States",
    value: "US",
    description: "North America",
  },
  {
    label: "United Kingdom",
    value: "UK",
    description: "Europe",
  },
];

<Combobox options={countries} />`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Input sizes"
        description="Choose between small, medium, and large combobox sizes."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-example-stack">
            <Combobox
              options={countries}
              size="sm"
              placeholder="Small combobox"
            />
            <Combobox
              options={countries}
              size="md"
              placeholder="Medium combobox"
            />
            <Combobox
              options={countries}
              size="lg"
              placeholder="Large combobox"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Sizes"
          code={`<Combobox options={countries} size="sm" />
<Combobox options={countries} size="md" />
<Combobox options={countries} size="lg" />`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Disabled options"
        description="Disable individual options to prevent users from selecting unavailable values."
      >
        <DocsPreview title="Disabled options">
          <Combobox
            options={[
              {
                label: "Basic Plan",
                value: "basic",
              },
              {
                label: "Professional Plan",
                value: "professional",
                description: "Currently unavailable",
                disabled: true,
              },
              {
                label: "Enterprise Plan",
                value: "enterprise",
              },
            ]}
            placeholder="Choose a plan..."
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled options"
          code={`const plans = [
  {
    label: "Basic Plan",
    value: "basic",
  },
  {
    label: "Professional Plan",
    value: "professional",
    description: "Currently unavailable",
    disabled: true,
  },
  {
    label: "Enterprise Plan",
    value: "enterprise",
  },
];

<Combobox options={plans} />`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Select all and clear all"
        description="In multiple-selection mode, users can select all currently available enabled options or clear the entire selection."
      >
        <DocsPreview title="Selection actions">
          <SelectionActionsExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Select all and clear all"
          code={`<Combobox
  options={countries}
  multiple
  selectAllLabel="Select every country"
  clearAllLabel="Remove all"
  placeholder="Select countries..."
/>`}
        />

        <div className="infinity-doc-api-note">
          Select all adds the currently filtered, enabled options to
          the existing selection. Clear all removes every selected
          value. These actions are only displayed in multiple-selection
          mode when there is at least one enabled option.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Custom filtering"
        description="Use filterOptions to provide your own search matching logic."
      >
        <DocsPreview title="Custom filtering">
          <CustomFilterExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Custom filter function"
          code={`const filterCountries = (options, query) => {
  const normalizedQuery = query.trim().toLowerCase();

  return options.filter((option) => {
    return (
      option.label.toLowerCase().startsWith(normalizedQuery) ||
      option.value.toLowerCase() === normalizedQuery
    );
  });
};

<Combobox
  options={countries}
  filterOptions={filterCountries}
/>`}
        />

        <div className="infinity-doc-api-note">
          The default filter matches option labels and descriptions.
          It does not search option values unless you provide a custom
          filterOptions function.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Loading and empty states"
        description="Display appropriate messages while loading options or when no options match the search."
      >
        <DocsPreview title="Loading state">
          <Combobox
            options={[]}
            loading
            loadingMessage="Loading available options..."
            placeholder="Select an option..."
          />
        </DocsPreview>

        <DocsPreview title="Empty state">
          <Combobox
            options={[]}
            emptyMessage="No matching options found."
            placeholder="Search options..."
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Loading and empty states"
          code={`<Combobox
  options={[]}
  loading
  loadingMessage="Loading available options..."
/>

<Combobox
  options={[]}
  emptyMessage="No matching options found."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="Clear selection"
        description="The clear button is enabled by default and removes the selected value or values."
      >
        <DocsPreview title="Clearable single selection">
          <Combobox
            options={countries}
            defaultValue="PK"
            clearable
            placeholder="Select a country..."
          />
        </DocsPreview>

        <DocsPreview title="Clearable multiple selection">
          <Combobox
            options={countries}
            defaultValue={["PK", "UK"]}
            multiple
            clearable
            placeholder="Select countries..."
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Clearable"
          code={`<Combobox
  options={countries}
  defaultValue="PK"
  clearable
/>

<Combobox
  options={countries}
  defaultValue={["PK", "UK"]}
  multiple
  clearable
/>`}
        />
      </DocsSection>

      <DocsSection
        number="13"
        title="Disabled combobox"
        description="Use disabled to prevent opening the dropdown and changing the selection."
      >
        <DocsPreview title="Disabled single selection">
          <Combobox
            options={countries}
            defaultValue="PK"
            disabled
          />
        </DocsPreview>

        <DocsPreview title="Disabled multiple selection">
          <Combobox
            options={countries}
            defaultValue={["PK", "UK"]}
            multiple
            disabled
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled"
          code={`<Combobox
  options={countries}
  defaultValue="PK"
  disabled
/>

<Combobox
  options={countries}
  defaultValue={["PK", "UK"]}
  multiple
  disabled
/>`}
        />
      </DocsSection>

      <DocsSection
        number="14"
        title="Keyboard navigation"
        description="Users can navigate and select options using the keyboard."
      >
        <DocsPreview title="Try keyboard navigation">
          <Combobox
            options={countries}
            placeholder="Focus and use arrow keys..."
            aria-label="Keyboard navigation example"
          />

          <p className="infinity-doc-example-label">
            Use Arrow Down and Arrow Up to navigate, Enter to select,
            Escape to close, and Tab to close the dropdown.
          </p>
        </DocsPreview>

        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Arrow Down</strong>
            <p>Opens the dropdown and moves to the next enabled option.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Arrow Up</strong>
            <p>Moves to the previous enabled option.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Enter</strong>
            <p>Selects the active option, or opens the dropdown if no option is active.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Escape</strong>
            <p>Closes the dropdown.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Backspace</strong>
            <p>
              In multiple-selection mode, removes the last selected
              value when the search query is empty.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Tab</strong>
            <p>Closes the dropdown and continues normal focus navigation.</p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="15"
        title="API reference"
        description="Properties supported by Combobox."
      >
        <DocsPropsTable props={comboboxProps} />

        <div className="infinity-doc-api-note">
          Combobox also inherits native HTML input attributes such as
          name, required, readOnly, autoFocus, maxLength, minLength,
          and ARIA attributes. The component manages its own input
          value and change handling.
        </div>

        <h3>ComboboxOption</h3>

        <DocsPropsTable props={comboboxOptionProps} />
      </DocsSection>

      <DocsSection
        number="16"
        title="Usage guidelines"
        description="Recommendations for implementing Combobox effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Choose the correct selection mode</strong>
            <p>
              Use single selection when only one value is allowed.
              Enable multiple when users need to choose several values.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep option labels understandable</strong>
            <p>
              Use clear labels and add descriptions when users need
              additional context to make a selection.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use controlled values for application state</strong>
            <p>
              Use value and onValueChange when selections need to stay
              synchronized with other parts of your application.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use custom filtering when necessary</strong>
            <p>
              Provide filterOptions when the default label and
              description matching does not meet your search needs.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Disable unavailable options</strong>
            <p>
              Use the disabled property on individual options to
              communicate that a choice cannot currently be selected.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep multiple selections manageable</strong>
            <p>
              Use meaningful option labels and the built-in selection
              actions when users may need to manage many selected values.
            </p>
          </div>
        </div>
      </DocsSection>
    </>
  );
}

export default ComboboxDocumentation;