
import { useState } from "react";
import { RadioGroup } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const planOptions = [
  { label: "Basic", value: "basic" },
  { label: "Professional", value: "professional" },
  { label: "Enterprise", value: "enterprise" },
];

const paymentOptions = [
  {
    label: "Credit Card",
    value: "card",
    description: "Pay securely using your credit or debit card.",
  },
  {
    label: "Bank Transfer",
    value: "bank",
    description: "Transfer payment directly from your bank account.",
  },
  {
    label: "Cash",
    value: "cash",
    description: "Pay in cash where this option is available.",
  },
];

const deliveryOptions = [
  { label: "Standard Delivery", value: "standard" },
  { label: "Express Delivery", value: "express" },
  {
    label: "International Delivery",
    value: "international",
    disabled: true,
  },
];

const radioGroupProps: DocsProp[] = [
  {
    name: "options",
    type: "RadioOption[]",
    defaultValue: "Required",
    description: "Available radio options. Each option has a label, value, and optional description and disabled state.",
  },
  {
    name: "value",
    type: "string",
    defaultValue: "undefined",
    description: "Currently selected value for controlled usage.",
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
    description: "Callback invoked when the selected option changes.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Group label displayed as the fieldset legend.",
  },
  {
    name: "description",
    type: "string",
    defaultValue: "undefined",
    description: "Additional descriptive text displayed below the group label.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "undefined",
    description: "Supporting text displayed below the radio options.",
  },
  {
    name: "errorMessage",
    type: "string",
    defaultValue: "undefined",
    description: "Validation error displayed below the options and applied to the group's error state.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Marks the radio inputs as required and displays a required indicator beside the group label.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the size of the radio controls and associated text.",
  },
  {
    name: "orientation",
    type: '"vertical" | "horizontal"',
    defaultValue: '"vertical"',
    description: "Controls the arrangement of radio options.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Makes the radio group use the available width.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the entire radio group.",
  },
  {
    name: "id",
    type: "string",
    defaultValue: "Generated ID",
    description: "Accessible identifier for the fieldset.",
  },
  {
    name: "name",
    type: "string",
    defaultValue: "Generated group ID",
    description: "HTML name shared by all radio inputs in the group.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the fieldset.",
  },
];

const optionProps: DocsProp[] = [
  {
    name: "label",
    type: "string",
    defaultValue: "Required",
    description: "Visible text for the radio option.",
  },
  {
    name: "value",
    type: "string",
    defaultValue: "Required",
    description: "Value associated with the radio option.",
  },
  {
    name: "description",
    type: "string",
    defaultValue: "undefined",
    description: "Optional supporting text displayed below the option label.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables this individual option.",
  },
];

export default function RadioGroupDocumentation() {
  const [selectedPlan, setSelectedPlan] = useState("professional");
  const [selectedPayment, setSelectedPayment] = useState("card");

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Radio Group"
        description="A grouped set of radio controls that allows users to select one option from a collection. Supports descriptions, validation, different layouts, and controlled or uncontrolled state."
        metadata={["Single Selection", "Accessible Fieldset", "Controlled State"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Provide an options array to render a group of radio buttons. Each option requires a label and a unique value."
      >
        <DocsPreview title="Basic radio group">
          <div className="infinity-doc-demo-stack">
            <RadioGroup
              label="Choose a subscription plan"
              options={planOptions}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BasicRadioGroup.tsx"
          code={`import { RadioGroup } from "@infinity/ui";

const options = [
  { label: "Basic", value: "basic" },
  { label: "Professional", value: "professional" },
  { label: "Enterprise", value: "enterprise" },
];

export function BasicRadioGroup() {
  return (
    <RadioGroup
      label="Choose a subscription plan"
      options={options}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Sizes"
        description="Choose between small, medium, and large radio controls to suit the density of your interface."
      >
        <DocsPreview title="Radio group sizes">
          <div className="infinity-doc-demo-stack">
            <RadioGroup
              label="Small"
              size="sm"
              options={planOptions}
              defaultValue="basic"
            />
            <RadioGroup
              label="Medium"
              size="md"
              options={planOptions}
              defaultValue="professional"
            />
            <RadioGroup
              label="Large"
              size="lg"
              options={planOptions}
              defaultValue="enterprise"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="RadioGroupSizes.tsx"
          code={`<RadioGroup
  label="Small"
  size="sm"
  options={options}
/>

<RadioGroup
  label="Medium"
  size="md"
  options={options}
/>

<RadioGroup
  label="Large"
  size="lg"
  options={options}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Orientation"
        description="Use vertical orientation for stacked choices or horizontal orientation when options fit comfortably in a row."
      >
        <DocsPreview title="Radio group orientations">
          <div className="infinity-doc-demo-stack">
            <RadioGroup
              label="Vertical layout"
              orientation="vertical"
              options={planOptions}
            />
            <RadioGroup
              label="Horizontal layout"
              orientation="horizontal"
              options={planOptions}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="RadioGroupOrientation.tsx"
          code={`<RadioGroup
  label="Vertical layout"
  orientation="vertical"
  options={options}
/>

<RadioGroup
  label="Horizontal layout"
  orientation="horizontal"
  options={options}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Group Description and Option Descriptions"
        description="Use the group description to explain the overall choice. Individual option descriptions provide additional context for each selection."
      >
        <DocsPreview title="Descriptive radio options">
          <div className="infinity-doc-demo-stack">
            <RadioGroup
              label="Payment method"
              description="Choose how you would like to pay for your order."
              options={paymentOptions}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="RadioGroupDescriptions.tsx"
          code={`const options = [
  {
    label: "Credit Card",
    value: "card",
    description: "Pay securely using your credit or debit card.",
  },
  {
    label: "Bank Transfer",
    value: "bank",
    description: "Transfer payment directly from your bank account.",
  },
  {
    label: "Cash",
    value: "cash",
    description: "Pay in cash where this option is available.",
  },
];

<RadioGroup
  label="Payment method"
  description="Choose how you would like to pay for your order."
  options={options}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Helper Text and Validation"
        description="Use helperText for additional guidance and errorMessage to communicate a validation problem."
      >
        <DocsPreview title="Helper and error messages">
          <div className="infinity-doc-demo-stack">
            <RadioGroup
              label="Delivery method"
              options={deliveryOptions}
              helperText="Choose the delivery method that works best for you."
            />
            <RadioGroup
              label="Delivery method"
              options={deliveryOptions}
              errorMessage="Please select a delivery method."
            />
            <RadioGroup
              label="Required selection"
              options={planOptions}
              required
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="RadioGroupValidation.tsx"
          code={`<RadioGroup
  label="Delivery method"
  options={options}
  helperText="Choose your preferred delivery method."
/>

<RadioGroup
  label="Delivery method"
  options={options}
  errorMessage="Please select a delivery method."
/>

<RadioGroup
  label="Required selection"
  options={options}
  required
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Disabled Options"
        description="Disable individual options when they are unavailable while keeping the remaining choices interactive."
      >
        <DocsPreview title="Individual disabled options">
          <div className="infinity-doc-demo-stack">
            <RadioGroup
              label="Delivery options"
              options={deliveryOptions}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="DisabledRadioOptions.tsx"
          code={`const options = [
  { label: "Standard Delivery", value: "standard" },
  { label: "Express Delivery", value: "express" },
  {
    label: "International Delivery",
    value: "international",
    disabled: true,
  },
];

<RadioGroup
  label="Delivery options"
  options={options}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled Group"
        description="Set disabled on the group to disable all radio options together."
      >
        <DocsPreview title="Disabled radio group">
          <div className="infinity-doc-demo-stack">
            <RadioGroup
              label="Subscription plan"
              options={planOptions}
              defaultValue="professional"
              disabled
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="DisabledRadioGroup.tsx"
          code={`<RadioGroup
  label="Subscription plan"
  options={options}
  defaultValue="professional"
  disabled
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Controlled Radio Group"
        description="Use value and onValueChange to manage the selected option through React state."
      >
        <DocsPreview title="Controlled selection">
          <div className="infinity-doc-demo-stack">
            <RadioGroup
              label="Choose a plan"
              options={planOptions}
              value={selectedPlan}
              onValueChange={setSelectedPlan}
              helperText="Your selection is managed by React state."
            />
            <div className="infinity-doc-api-note">
              Selected plan: <strong>{selectedPlan}</strong>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ControlledRadioGroup.tsx"
          code={`import { useState } from "react";
import { RadioGroup } from "@infinity/ui";

const options = [
  { label: "Basic", value: "basic" },
  { label: "Professional", value: "professional" },
  { label: "Enterprise", value: "enterprise" },
];

export function ControlledRadioGroup() {
  const [value, setValue] = useState("professional");

  return (
    <RadioGroup
      label="Choose a plan"
      options={options}
      value={value}
      onValueChange={setValue}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Uncontrolled Radio Group"
        description="Use defaultValue to provide an initial selection without managing the value in the parent component."
      >
        <DocsPreview title="Initial selection">
          <div className="infinity-doc-demo-stack">
            <RadioGroup
              label="Preferred payment method"
              options={paymentOptions}
              defaultValue="card"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="UncontrolledRadioGroup.tsx"
          code={`<RadioGroup
  label="Preferred payment method"
  options={paymentOptions}
  defaultValue="card"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Full Width"
        description="Enable fullWidth when the radio group should occupy the available width of its container."
      >
        <DocsPreview title="Width behaviour">
          <div className="infinity-doc-demo-stack">
            <RadioGroup
              label="Full width group"
              options={planOptions}
              fullWidth
            />
            <RadioGroup
              label="Default width group"
              options={planOptions}
              fullWidth={false}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="RadioGroupWidth.tsx"
          code={`<RadioGroup
  label="Full width group"
  options={options}
  fullWidth
/>

<RadioGroup
  label="Default width group"
  options={options}
  fullWidth={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Form Example"
        description="Use a radio group inside a form to collect a single choice. The name prop identifies the native radio input group during form submission."
      >
        <DocsPreview title="Payment form example">
          <form
            className="infinity-doc-demo-stack"
            onSubmit={(event) => {
              event.preventDefault();
              alert(`Selected payment method: ${selectedPayment}`);
            }}
          >
            <RadioGroup
              label="Payment method"
              name="paymentMethod"
              options={paymentOptions}
              value={selectedPayment}
              onValueChange={setSelectedPayment}
              required
              helperText="Select one payment method."
            />
            <button
              type="submit"
              className="infinity-doc-demo-button"
            >
              Continue
            </button>
          </form>
        </DocsPreview>

        <DocsCodeBlock
          title="RadioGroupForm.tsx"
          code={`import { useState } from "react";
import { RadioGroup } from "@infinity/ui";

export function RadioGroupForm() {
  const [payment, setPayment] = useState("card");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log("Payment method:", payment);
  }

  return (
    <form onSubmit={handleSubmit}>
      <RadioGroup
        label="Payment method"
        name="paymentMethod"
        options={[
          { label: "Credit Card", value: "card" },
          { label: "Bank Transfer", value: "bank" },
          { label: "Cash", value: "cash" },
        ]}
        value={payment}
        onValueChange={setPayment}
        required
      />

      <button type="submit">Continue</button>
    </form>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="API Reference"
        description="Complete list of supported RadioGroup properties."
      >
        <DocsPropsTable props={radioGroupProps} />

        <div className="infinity-doc-api-note">
          <strong>RadioGroupSize:</strong> "sm" | "md" | "lg"
          <br />
          <strong>RadioGroupOrientation:</strong> "vertical" | "horizontal"
        </div>
      </DocsSection>

      <DocsSection
        number="13"
        title="RadioOption Reference"
        description="Each entry in the options array follows this structure."
      >
        <DocsPropsTable props={optionProps} />

        <DocsCodeBlock
          title="RadioOption.ts"
          code={`export interface RadioOption {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
}`}
        />
      </DocsSection>

      <DocsSection
        number="14"
        title="Usage Guidelines"
        description="Recommendations for using radio groups consistently and accessibly."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use radio groups for single choices</strong>
            <p>Radio buttons are appropriate when users must choose exactly one option from a small set of alternatives.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide a clear group label</strong>
            <p>Use a descriptive label so users understand what the options represent.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep option labels distinct</strong>
            <p>Each option should have a recognizable label and a unique value.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use descriptions when necessary</strong>
            <p>Add option descriptions when users need extra information to make a decision.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose orientation based on space</strong>
            <p>Use vertical layouts for longer labels and horizontal layouts for short choices.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Explain validation errors</strong>
            <p>Use errorMessage to tell users why their selection needs attention.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use controlled state when needed</strong>
            <p>Use value and onValueChange when the selected option must be synchronized with other application state.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
