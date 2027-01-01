import { useState } from "react";
import {
  Autocomplete,
  type AutocompleteOption,
} from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "../components/DocsPropsTable";

const countries: AutocompleteOption[] = [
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

const autocompleteProps: DocsProp[] = [
  {
    name: "options",
    type: "AutocompleteOption[]",
    defaultValue: "Required",
    description: "Options displayed in the suggestion dropdown.",
  },
  {
    name: "value",
    type: "string",
    defaultValue: "undefined",
    description: "Controlled selected option value.",
  },
  {
    name: "defaultValue",
    type: "string",
    defaultValue: '""',
    description: "Initial selected value for uncontrolled usage.",
  },
  {
    name: "onValueChange",
    type: "(value: string) => void",
    defaultValue: "undefined",
    description: "Called when the selected value changes.",
  },
  {
    name: "onSelect",
    type: "(option: AutocompleteOption) => void",
    defaultValue: "undefined",
    description: "Called when an enabled option is selected.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the input size.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the loading message instead of options.",
  },
  {
    name: "clearable",
    type: "boolean",
    defaultValue: "true",
    description: "Displays a clear button when the input has text.",
  },
  {
    name: "filterOptions",
    type: "(options: AutocompleteOption[], query: string) => AutocompleteOption[]",
    defaultValue: "undefined",
    description: "Custom function for filtering the available options.",
  },
  {
    name: "emptyMessage",
    type: "string",
    defaultValue: '"No results found"',
    description: "Message displayed when filtering returns no options.",
  },
  {
    name: "loadingMessage",
    type: "string",
    defaultValue: '"Loading..."',
    description: "Message displayed while loading is true.",
  },
  {
    name: "dropdownClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class applied to the dropdown.",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: '"Search..."',
    description: "Placeholder displayed when the input is empty.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the input and prevents opening the dropdown.",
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

const autocompleteOptionProps: DocsProp[] = [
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

function BasicAutocompleteExample() {
  const [selectedCountry, setSelectedCountry] = useState("");

  return (
    <div className="infinity-doc-example-stack">
      <Autocomplete
        options={countries}
        placeholder="Search countries..."
        onValueChange={setSelectedCountry}
        aria-label="Select a country"
      />

      <p className="infinity-doc-example-label">
        Selected value: {selectedCountry || "None"}
      </p>
    </div>
  );
}

function ControlledAutocompleteExample() {
  const [country, setCountry] = useState("PK");

  return (
    <div className="infinity-doc-example-stack">
      <Autocomplete
        options={countries}
        value={country}
        onValueChange={setCountry}
        placeholder="Choose a country..."
        
      />

      <p className="infinity-doc-example-label">
        Selected country code: {country}
      </p>
    </div>
  );
}

function SelectionCallbackExample() {
  const [selected, setSelected] = useState("No option selected");

  return (
    <div className="infinity-doc-example-stack">
      <Autocomplete
        options={countries}
        placeholder="Select a country..."
        onSelect={(option) => {
          setSelected(`${option.label} (${option.value})`);
        }}
      />

      <p className="infinity-doc-example-label">
        {selected}
      </p>
    </div>
  );
}

function CustomFilterExample() {
  const [selected, setSelected] = useState("");

  const filterCountries = (
    options: AutocompleteOption[],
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
    <div className="infinity-doc-example-stack">
      <Autocomplete
        options={countries}
        placeholder="Search by country name..."
        filterOptions={filterCountries}
        onValueChange={setSelected}
        
      />

      <p className="infinity-doc-example-label">
        Selected value: {selected || "None"}
      </p>
    </div>
  );
}

function AutocompleteDocumentation() {
  return (
    <>
      <DocsPageHeader
        category="Data Entry"
        title="Autocomplete"
        description="Autocomplete helps users find and select an option from a list by typing into a searchable input with filtered suggestions."
        metadata={[
          "Searchable suggestions",
          "Keyboard navigation",
          "Custom filtering",
          "Controlled and uncontrolled",
        ]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Provide an options array to display searchable suggestions."
      >
        <DocsPreview title="Basic autocomplete">
          <BasicAutocompleteExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { useState } from "react";
import { Autocomplete } from "@infinity/ui";

const countries = [
  { label: "Pakistan", value: "PK" },
  { label: "United States", value: "US" },
  { label: "United Kingdom", value: "UK" },
];

export function Example() {
  const [selectedCountry, setSelectedCountry] = useState("");

  return (
    <Autocomplete
      options={countries}
      placeholder="Search countries..."
      onValueChange={setSelectedCountry}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Option descriptions"
        description="Add descriptions to provide additional context for each suggestion."
      >
        <DocsPreview title="Options with descriptions">
          <Autocomplete
            options={countries}
            placeholder="Search countries..."
            aria-label="Choose a country"
            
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

<Autocomplete
  options={countries}
  placeholder="Search countries..."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Input sizes"
        description="Choose between small, medium, and large input sizes."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-example-stack">
            <Autocomplete
              options={countries}
              size="sm"
              placeholder="Small autocomplete"
              
            />
            <Autocomplete
              options={countries}
              size="md"
              placeholder="Medium autocomplete"
              
            />
            <Autocomplete
              options={countries}
              size="lg"
              placeholder="Large autocomplete"
              
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Sizes"
          code={`<Autocomplete options={countries} size="sm" />
<Autocomplete options={countries} size="md" />
<Autocomplete options={countries} size="lg" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Controlled autocomplete"
        description="Use value and onValueChange to manage the selected option with React state."
      >
        <DocsPreview title="Controlled selection">
          <ControlledAutocompleteExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled usage"
          code={`import { useState } from "react";
import { Autocomplete } from "@infinity/ui";

export function Example() {
  const [country, setCountry] = useState("PK");

  return (
    <Autocomplete
      options={countries}
      value={country}
      onValueChange={setCountry}
      placeholder="Choose a country..."
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Selection callback"
        description="Use onSelect when you need the complete selected option object rather than only its value."
      >
        <DocsPreview title="Selected option">
          <SelectionCallbackExample />
        </DocsPreview>

        <DocsCodeBlock
          title="onSelect callback"
          code={`<Autocomplete
  options={countries}
  onSelect={(option) => {
    console.log(option.label);
    console.log(option.value);
    console.log(option.description);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Custom filtering"
        description="Provide filterOptions to replace the default matching behavior with your own filtering logic."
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

<Autocomplete
  options={countries}
  filterOptions={filterCountries}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled options"
        description="Individual options can be disabled while other options remain selectable."
      >
        <DocsPreview title="Disabled options">
          <Autocomplete
            options={[
              { label: "Basic Plan", value: "basic" },
              {
                label: "Professional Plan",
                value: "professional",
                description: "Currently unavailable",
                disabled: true,
              },
              { label: "Enterprise Plan", value: "enterprise" },
            ]}
            placeholder="Choose a plan..."
            
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled options"
          code={`const plans = [
  { label: "Basic Plan", value: "basic" },
  {
    label: "Professional Plan",
    value: "professional",
    description: "Currently unavailable",
    disabled: true,
  },
  { label: "Enterprise Plan", value: "enterprise" },
];

<Autocomplete
  options={plans}
  placeholder="Choose a plan..."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Loading and empty states"
        description="Use loading and custom messages to communicate the current suggestion state."
      >
        <DocsPreview title="Loading state">
          <Autocomplete
            options={[]}
            loading
            loadingMessage="Searching for suggestions..."
            placeholder="Search..."
            
          />
        </DocsPreview>

        <DocsPreview title="Empty state">
          <Autocomplete
            options={[]}
            emptyMessage="No matching products found"
            placeholder="Search products..."
            
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Loading and empty messages"
          code={`<Autocomplete
  options={[]}
  loading
  loadingMessage="Searching for suggestions..."
/>

<Autocomplete
  options={[]}
  emptyMessage="No matching products found"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Clearable and non-clearable"
        description="The clear button is enabled by default. Set clearable to false to hide it."
      >
        <DocsPreview title="Clear button enabled">
          <Autocomplete
            options={countries}
            defaultValue="PK"
            placeholder="Search countries..."
            clearable
            
          />
        </DocsPreview>

        <DocsPreview title="Clear button disabled">
          <Autocomplete
            options={countries}
            defaultValue="UK"
            placeholder="Search countries..."
            clearable={false}
            
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Clearable"
          code={`<Autocomplete
  options={countries}
  defaultValue="PK"
  clearable
/>

<Autocomplete
  options={countries}
  defaultValue="UK"
  clearable={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Disabled autocomplete"
        description="Use disabled to prevent typing, opening suggestions, and selecting options."
      >
        <DocsPreview title="Disabled input">
          <Autocomplete
            options={countries}
            defaultValue="PK"
            disabled
            
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled"
          code={`<Autocomplete
  options={countries}
  defaultValue="PK"
  disabled
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Keyboard navigation"
        description="Autocomplete supports keyboard interaction for navigating and selecting suggestions."
      >
        <DocsPreview title="Try keyboard navigation">
          <Autocomplete
            options={countries}
            placeholder="Focus and use arrow keys..."
            aria-label="Keyboard navigation example"
            
          />
          <p className="infinity-doc-example-label">
            Use Arrow Down and Arrow Up to move through enabled
            suggestions, Enter to select, Escape to close, and Tab
            to close the dropdown.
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
            <p>Selects the currently active option when the dropdown is open.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Escape</strong>
            <p>Closes the dropdown.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Tab</strong>
            <p>Closes the dropdown and allows normal focus navigation.</p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="API reference"
        description="Properties supported by Autocomplete."
      >
        <DocsPropsTable props={autocompleteProps} />

        <div className="infinity-doc-api-note">
          Autocomplete also inherits native HTML input attributes,
          including name, required, readOnly, maxLength, minLength,
          autoFocus, aria attributes, and other supported input
          properties. The component controls the input type,
          autoComplete, value, and change handling internally.
        </div>

        <h3>AutocompleteOption</h3>

        <DocsPropsTable props={autocompleteOptionProps} />
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage guidelines"
        description="Recommendations for implementing Autocomplete effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Provide clear option labels</strong>
            <p>
              Use recognizable labels so users can identify the
              correct suggestion quickly.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use descriptions when helpful</strong>
            <p>
              Add descriptions when options need extra context,
              such as a location, category, or short explanation.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use controlled values for application data</strong>
            <p>
              Use value and onValueChange when the selected option
              must stay synchronized with other application state.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use custom filtering for specialized searches</strong>
            <p>
              Provide filterOptions when the default matching by
              label, value, and description does not meet your needs.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep remote loading responsive</strong>
            <p>
              Use loading and loadingMessage when retrieving
              suggestions asynchronously. Supply updated options
              when the results become available.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Support keyboard interaction</strong>
            <p>
              Keep option labels meaningful and ensure users can
              navigate suggestions without relying only on a mouse.
            </p>
          </div>
        </div>
      </DocsSection>
    </>
  );
}

export default AutocompleteDocumentation;