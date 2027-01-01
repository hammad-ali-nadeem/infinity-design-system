
import { useState } from "react";
import { SearchInput } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const searchInputProps: DocsProp[] = [
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a loading spinner instead of the clear button.",
  },
  {
    name: "clearable",
    type: "boolean",
    defaultValue: "true",
    description: "Displays a clear button when the search input has a value.",
  },
  {
    name: "onSearch",
    type: "(value: string) => void",
    defaultValue: "—",
    description: "Called with the current search value when Enter is pressed.",
  },
  {
    name: "onClear",
    type: "() => void",
    defaultValue: "—",
    description: "Called when the clear button is activated.",
  },
  {
    name: "value",
    type: "string",
    defaultValue: "—",
    description: "Controls the current search value.",
  },
  {
    name: "defaultValue",
    type: "string",
    defaultValue: '""',
    description: "Sets the initial value for an uncontrolled search input.",
  },
  {
    name: "onChange",
    type: "ChangeEventHandler<HTMLInputElement>",
    defaultValue: "—",
    description: "Called when the input value changes or is cleared.",
  },
  {
    name: "onKeyDown",
    type: "KeyboardEventHandler<HTMLInputElement>",
    defaultValue: "—",
    description: "Handles keyboard events before the built-in Enter search behavior.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the input and prevents search and clear actions.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "—",
    description: "Inherited from Input. Displays an input label.",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: "—",
    description: "Inherited from Input. Displays placeholder text.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "—",
    description: "Inherited from Input. Displays supporting text.",
  },
  {
    name: "errorMessage",
    type: "string",
    defaultValue: "—",
    description: "Inherited from Input. Displays an error message.",
  },
  {
    name: "status",
    type: '"default" | "error" | "success"',
    defaultValue: '"default"',
    description: "Inherited from Input. Controls the input validation appearance.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Inherited from Input. Controls the input size.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Inherited from Input. Makes the input fill its available width.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional class name applied to the SearchInput wrapper.",
  },
];

function ControlledSearchExample() {
  const [query, setQuery] = useState("");

  return (
    <div className="infinity-doc-demo-stack">
      <SearchInput
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search products..."
        onSearch={(value) => alert(`Searching for: ${value}`)}
        onClear={() => console.log("Search cleared")}
        fullWidth
      />
      <p className="infinity-doc-demo-caption">
        Current value: {query || "Empty"}
      </p>
    </div>
  );
}

function SearchInputDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Search Input"
        description="A search-focused input with a built-in search icon, optional clear button, loading indicator, and Enter-key search handling."
        metadata={["Data Entry", "Input", "Search"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="SearchInput provides a search icon and supports submitting a search by pressing Enter."
      >
        <DocsPreview title="Basic search">
          <div className="infinity-doc-demo-stack">
            <SearchInput
              placeholder="Search anything..."
              onSearch={(value) => alert(`Searching for: ${value}`)}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Search Input"
          code={`import { SearchInput } from "@infinity/ui";

export function Example() {
  return (
    <SearchInput
      placeholder="Search anything..."
      onSearch={(value) => {
        console.log("Searching:", value);
      }}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Sizes"
        description="SearchInput inherits the three size options from the Input component."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-demo-stack">
            <SearchInput size="sm" placeholder="Small search" />
            <SearchInput size="md" placeholder="Medium search" />
            <SearchInput size="lg" placeholder="Large search" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Search Input Sizes"
          code={`<SearchInput size="sm" placeholder="Small search" />
<SearchInput size="md" placeholder="Medium search" />
<SearchInput size="lg" placeholder="Large search" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Clearable Search"
        description="The clear button appears when the input contains a value. Set clearable to false to hide it."
      >
        <DocsPreview title="Clear button">
          <div className="infinity-doc-demo-stack">
            <SearchInput
              defaultValue="React components"
              placeholder="Search..."
              onClear={() => console.log("Cleared")}
            />
            <SearchInput
              defaultValue="Cannot clear this search"
              clearable={false}
              placeholder="Search..."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Clearable and Non-clearable"
          code={`<SearchInput
  defaultValue="React components"
  placeholder="Search..."
  onClear={() => console.log("Cleared")}
/>

<SearchInput
  defaultValue="Cannot clear this search"
  clearable={false}
  placeholder="Search..."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Loading State"
        description="Use loading to display a spinner while a search operation is in progress. The clear button is replaced by the loading indicator."
      >
        <DocsPreview title="Loading indicator">
          <div className="infinity-doc-demo-stack">
            <SearchInput
              defaultValue="Searching products"
              loading
              placeholder="Search..."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Loading Search"
          code={`<SearchInput
  defaultValue="Searching products"
  loading
  placeholder="Search..."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Controlled Search Input"
        description="Use value and onChange when the parent component needs to control the search value."
      >
        <DocsPreview title="Controlled example">
          <ControlledSearchExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled Search"
          code={`import { useState } from "react";
import { SearchInput } from "@infinity/ui";

export function ControlledSearch() {
  const [query, setQuery] = useState("");

  return (
    <SearchInput
      value={query}
      onChange={(event) => setQuery(event.target.value)}
      placeholder="Search products..."
      onSearch={(value) => {
        console.log("Searching:", value);
      }}
      onClear={() => console.log("Search cleared")}
      fullWidth
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Uncontrolled Search Input"
        description="Use defaultValue when the component should manage its own value internally."
      >
        <DocsPreview title="Uncontrolled example">
          <div className="infinity-doc-demo-stack">
            <SearchInput
              defaultValue="Initial search"
              placeholder="Search..."
              onSearch={(value) => alert(`Searching for: ${value}`)}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Uncontrolled Search"
          code={`<SearchInput
  defaultValue="Initial search"
  placeholder="Search..."
  onSearch={(value) => {
    console.log("Searching:", value);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled State"
        description="A disabled SearchInput cannot be edited, cleared, or submitted through its built-in Enter-key handler."
      >
        <DocsPreview title="Disabled search">
          <div className="infinity-doc-demo-stack">
            <SearchInput
              placeholder="Disabled search"
              disabled
            />
            <SearchInput
              defaultValue="Existing search value"
              disabled
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled Search"
          code={`<SearchInput
  placeholder="Disabled search"
  disabled
/>

<SearchInput
  defaultValue="Existing search value"
  disabled
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Full Width"
        description="Use fullWidth to make the search input fill the available width of its container."
      >
        <DocsPreview title="Full-width search">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <SearchInput
              placeholder="Search the entire collection..."
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Full Width"
          code={`<SearchInput
  placeholder="Search the entire collection..."
  fullWidth
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Search with Validation and Helper Text"
        description="SearchInput inherits the label, helper text, error message, and validation appearance from Input."
      >
        <DocsPreview title="Inherited input features">
          <div className="infinity-doc-demo-stack">
            <SearchInput
              label="Search products"
              placeholder="Enter a product name"
              helperText="Search by product name or keyword."
              fullWidth
            />
            <SearchInput
              label="Search customers"
              placeholder="Enter customer name"
              status="error"
              errorMessage="Please enter a valid search term."
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Labels and Validation"
          code={`<SearchInput
  label="Search products"
  placeholder="Enter a product name"
  helperText="Search by product name or keyword."
  fullWidth
/>

<SearchInput
  label="Search customers"
  placeholder="Enter customer name"
  status="error"
  errorMessage="Please enter a valid search term."
  fullWidth
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="API Reference"
        description="SearchInput extends InputProps, excluding type, leadingContent, and trailingContent. Its search icon and trailing content are managed internally."
      >
        <DocsPropsTable props={searchInputProps} />

        <div className="infinity-doc-api-note">
          <strong>Search behavior:</strong> onSearch is called only when the
          Enter key is pressed, the input is enabled, loading is false, and
          the key event has not been prevented by an earlier onKeyDown handler.
          The clear action calls onChange with an empty value when onChange
          is provided, then calls onClear.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage Guidelines"
        description="Recommended practices for using SearchInput in application interfaces."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use clear placeholders</strong>
            <p>Describe what users can search for, such as products, customers, or documents.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use loading feedback</strong>
            <p>Set loading while an asynchronous search operation is in progress.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Handle search submission</strong>
            <p>Use onSearch to respond to Enter-key submissions. Typing alone does not trigger onSearch.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Choose controlled or uncontrolled usage</strong>
            <p>Use value and onChange for externally managed state, or defaultValue for internal state management.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keep clear actions predictable</strong>
            <p>Use onClear when the application needs to respond to the user clearing the search value.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default SearchInputDocumentation;
