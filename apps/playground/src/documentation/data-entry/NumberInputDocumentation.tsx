
import { useState } from "react";
import { NumberInput } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const numberInputProps: DocsProp[] = [
  {
    name: "value",
    type: "number | string",
    defaultValue: "—",
    description: "Controls the current input value.",
  },
  {
    name: "defaultValue",
    type: "number | string",
    defaultValue: '""',
    description: "Sets the initial value for an uncontrolled input.",
  },
  {
    name: "step",
    type: "number",
    defaultValue: "1",
    description: "Defines the amount added or subtracted by the increment and decrement buttons. Invalid or non-positive values use 1.",
  },
  {
    name: "min",
    type: "number",
    defaultValue: "—",
    description: "Sets the minimum permitted value for increment and decrement operations.",
  },
  {
    name: "max",
    type: "number",
    defaultValue: "—",
    description: "Sets the maximum permitted value for increment and decrement operations.",
  },
  {
    name: "onChange",
    type: "ChangeEventHandler<HTMLInputElement>",
    defaultValue: "—",
    description: "Called when the user edits the input directly.",
  },
  {
    name: "onValueChange",
    type: "(value: number | null) => void",
    defaultValue: "—",
    description: "Called with the parsed numeric value, or null when the input is empty.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the input and increment/decrement controls.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents editing and disables increment/decrement controls.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "—",
    description: "Inherited from Input. Displays an input label.",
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
    description: "Inherited from Input. Controls the validation appearance.",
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
    description: "Additional class name applied to the NumberInput wrapper.",
  },
];

function ControlledNumberExample() {
  const [quantity, setQuantity] = useState<number | null>(5);

  return (
    <div className="infinity-doc-demo-stack">
      <NumberInput
        label="Quantity"
        value={quantity ?? ""}
        onValueChange={setQuantity}
        min={0}
        max={100}
        fullWidth
      />
      <p className="infinity-doc-demo-caption">
        Current value: {quantity === null ? "Empty" : quantity}
      </p>
    </div>
  );
}

function NumberInputDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Number Input"
        description="A numeric input with built-in increment and decrement controls, configurable step values, and minimum and maximum limits."
        metadata={["Data Entry", "Input", "Numeric"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="NumberInput provides numeric entry with built-in buttons for increasing and decreasing the value."
      >
        <DocsPreview title="Basic number input">
          <div className="infinity-doc-demo-stack">
            <NumberInput
              label="Quantity"
              defaultValue={5}
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Number Input"
          code={`import { NumberInput } from "@infinity/ui";

export function Example() {
  return (
    <NumberInput
      label="Quantity"
      defaultValue={5}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Sizes"
        description="NumberInput inherits the available size options from Input."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-demo-stack">
            <NumberInput size="sm" defaultValue={10} />
            <NumberInput size="md" defaultValue={20} />
            <NumberInput size="lg" defaultValue={30} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Number Input Sizes"
          code={`<NumberInput size="sm" defaultValue={10} />
<NumberInput size="md" defaultValue={20} />
<NumberInput size="lg" defaultValue={30} />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Minimum and Maximum Values"
        description="Use min and max to constrain values entered through the increment and decrement controls."
      >
        <DocsPreview title="Value limits">
          <div className="infinity-doc-demo-stack">
            <NumberInput
              label="Quantity (1–10)"
              defaultValue={5}
              min={1}
              max={10}
              fullWidth
            />
            <NumberInput
              label="Minimum value"
              defaultValue={1}
              min={1}
              fullWidth
            />
            <NumberInput
              label="Maximum value"
              defaultValue={10}
              max={10}
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Minimum and Maximum"
          code={`<NumberInput
  label="Quantity (1–10)"
  defaultValue={5}
  min={1}
  max={10}
/>

<NumberInput
  label="Minimum value"
  defaultValue={1}
  min={1}
/>

<NumberInput
  label="Maximum value"
  defaultValue={10}
  max={10}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Step Values"
        description="Configure how much the value changes when the increment or decrement button is clicked."
      >
        <DocsPreview title="Different step values">
          <div className="infinity-doc-demo-stack">
            <NumberInput
              label="Step 1"
              defaultValue={5}
              step={1}
              fullWidth
            />
            <NumberInput
              label="Step 5"
              defaultValue={10}
              step={5}
              fullWidth
            />
            <NumberInput
              label="Step 0.5"
              defaultValue={1}
              step={0.5}
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Step Configuration"
          code={`<NumberInput
  label="Step 1"
  defaultValue={5}
  step={1}
/>

<NumberInput
  label="Step 5"
  defaultValue={10}
  step={5}
/>

<NumberInput
  label="Step 0.5"
  defaultValue={1}
  step={0.5}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Controlled Number Input"
        description="Use value and onValueChange to manage the numeric value in the parent component."
      >
        <DocsPreview title="Controlled example">
          <ControlledNumberExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled Number Input"
          code={`import { useState } from "react";
import { NumberInput } from "@infinity/ui";

export function ControlledNumber() {
  const [quantity, setQuantity] = useState<number | null>(5);

  return (
    <NumberInput
      label="Quantity"
      value={quantity ?? ""}
      onValueChange={setQuantity}
      min={0}
      max={100}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Uncontrolled Number Input"
        description="Use defaultValue when the component should manage its own input value."
      >
        <DocsPreview title="Uncontrolled example">
          <div className="infinity-doc-demo-stack">
            <NumberInput
              label="Product quantity"
              defaultValue={10}
              min={0}
              max={100}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Uncontrolled Number Input"
          code={`<NumberInput
  label="Product quantity"
  defaultValue={10}
  min={0}
  max={100}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Value Change Callback"
        description="Use onValueChange to receive parsed numeric values. It receives null when the input is cleared."
      >
        <DocsPreview title="Numeric value callback">
          <div className="infinity-doc-demo-stack">
            <NumberInput
              label="Enter an amount"
              defaultValue={250}
              onValueChange={(value) => {
                console.log("Numeric value:", value);
              }}
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="onValueChange"
          code={`<NumberInput
  label="Enter an amount"
  defaultValue={250}
  onValueChange={(value) => {
    console.log("Numeric value:", value);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Disabled and Read-Only States"
        description="Disabled and read-only inputs prevent editing and disable the increment/decrement controls."
      >
        <DocsPreview title="Disabled and read-only">
          <div className="infinity-doc-demo-stack">
            <NumberInput
              label="Disabled"
              defaultValue={25}
              disabled
              fullWidth
            />
            <NumberInput
              label="Read only"
              defaultValue={50}
              readOnly
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled and Read-Only"
          code={`<NumberInput
  label="Disabled"
  defaultValue={25}
  disabled
/>

<NumberInput
  label="Read only"
  defaultValue={50}
  readOnly
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Helper Text and Validation"
        description="NumberInput inherits the label, helper text, and validation features of Input."
      >
        <DocsPreview title="Helper and error messages">
          <div className="infinity-doc-demo-stack">
            <NumberInput
              label="Age"
              defaultValue={25}
              helperText="Enter your age in years."
              min={1}
              max={120}
              fullWidth
            />
            <NumberInput
              label="Quantity"
              defaultValue={-5}
              status="error"
              errorMessage="Please enter a valid quantity."
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Helper Text and Validation"
          code={`<NumberInput
  label="Age"
  defaultValue={25}
  helperText="Enter your age in years."
  min={1}
  max={120}
/>

<NumberInput
  label="Quantity"
  defaultValue={-5}
  status="error"
  errorMessage="Please enter a valid quantity."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Full Width"
        description="Use fullWidth to make the numeric input fill its available container width."
      >
        <DocsPreview title="Full-width number input">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <NumberInput
              label="Order quantity"
              defaultValue={1}
              min={1}
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Full Width"
          code={`<NumberInput
  label="Order quantity"
  defaultValue={1}
  min={1}
  fullWidth
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="API Reference"
        description="NumberInput extends InputProps, excluding the native value, defaultValue, onChange, type, leadingContent, and trailingContent properties."
      >
        <DocsPropsTable props={numberInputProps} />

        <div className="infinity-doc-api-note">
          <strong>Important:</strong> onChange receives the native input
          change event, while onValueChange receives a parsed number or null.
          Increment and decrement operations call onValueChange but do not
          trigger onChange. Minimum and maximum constraints are applied by
          the increment and decrement controls; direct text entry is not
          automatically clamped.
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="Usage Guidelines"
        description="Recommended practices for using NumberInput in application interfaces."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Set meaningful limits</strong>
            <p>Use min and max when the application has valid numeric boundaries.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Choose an appropriate step</strong>
            <p>Use step to control the increment and decrement amount.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use onValueChange for numeric data</strong>
            <p>Use the parsed numeric callback when updating application state or calculations.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Handle empty values</strong>
            <p>Account for null when the user clears the input.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use readOnly for display-only values</strong>
            <p>Use readOnly when users should see a number without changing it.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default NumberInputDocumentation;
