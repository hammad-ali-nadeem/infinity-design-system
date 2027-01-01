
import { useState } from "react";
import { DatePicker } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const datePickerProps: DocsProp[] = [
  {
    name: "value",
    type: "string",
    defaultValue: "—",
    description: "Controls the selected date. Uses the YYYY-MM-DD format.",
  },
  {
    name: "defaultValue",
    type: "string",
    defaultValue: '""',
    description: "Sets the initial date for an uncontrolled DatePicker.",
  },
  {
    name: "onChange",
    type: "ChangeEventHandler<HTMLInputElement>",
    defaultValue: "—",
    description: "Called with the native input change event when the selected date changes.",
  },
  {
    name: "onValueChange",
    type: "(value: string) => void",
    defaultValue: "—",
    description: "Called with the selected date string in YYYY-MM-DD format.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "—",
    description: "Inherited from Input. Displays a label above the date input.",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: "—",
    description: "Inherited from Input. Native date inputs may not display custom placeholder text consistently.",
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
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Inherited from Input. Disables date selection.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Inherited from Input. Makes the date input read-only.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Inherited from Input. Marks the date field as required.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Inherited from Input. Makes the date input fill its available width.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional class name applied to the DatePicker wrapper.",
  },
];

function ControlledDateExample() {
  const [date, setDate] = useState("2027-01-01");

  return (
    <div className="infinity-doc-demo-stack">
      <DatePicker
        label="Select a date"
        value={date}
        onValueChange={setDate}
        fullWidth
      />
      <p className="infinity-doc-demo-caption">
        Selected date: {date || "No date selected"}
      </p>
    </div>
  );
}

function DatePickerDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Date Picker"
        description="A date selection input built on the native HTML date control, with controlled and uncontrolled state support and inherited Input styling."
        metadata={["Data Entry", "Input", "Date"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Use DatePicker to allow users to select a date using the browser's native date selection interface."
      >
        <DocsPreview title="Basic date picker">
          <div className="infinity-doc-demo-stack">
            <DatePicker label="Date of birth" fullWidth />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Date Picker"
          code={`import { DatePicker } from "@infinity/ui";

export function Example() {
  return (
    <DatePicker
      label="Date of birth"
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Default Value"
        description="Use defaultValue to provide an initial selected date without managing the value externally."
      >
        <DocsPreview title="Preselected dates">
          <div className="infinity-doc-demo-stack">
            <DatePicker
              label="Appointment date"
              defaultValue="2027-01-15"
              fullWidth
            />
            <DatePicker
              label="Project deadline"
              defaultValue="2027-02-01"
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Default Date"
          code={`<DatePicker
  label="Appointment date"
  defaultValue="2027-01-15"
/>

<DatePicker
  label="Project deadline"
  defaultValue="2027-02-01"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Controlled Date Picker"
        description="Use value and onValueChange when the parent component needs to manage the selected date."
      >
        <DocsPreview title="Controlled example">
          <ControlledDateExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled Date Picker"
          code={`import { useState } from "react";
import { DatePicker } from "@infinity/ui";

export function ControlledDatePicker() {
  const [date, setDate] = useState("2027-01-01");

  return (
    <DatePicker
      label="Select a date"
      value={date}
      onValueChange={setDate}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Native Change Event"
        description="Use onChange when you need access to the native HTML input change event."
      >
        <DocsPreview title="Native change handler">
          <div className="infinity-doc-demo-stack">
            <DatePicker
              label="Select a date"
              onChange={(event) => {
                console.log("Selected:", event.target.value);
              }}
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="onChange"
          code={`<DatePicker
  label="Select a date"
  onChange={(event) => {
    console.log("Selected:", event.target.value);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Date Value Callback"
        description="Use onValueChange to receive the selected date directly as a string."
      >
        <DocsPreview title="Date value callback">
          <div className="infinity-doc-demo-stack">
            <DatePicker
              label="Select an event date"
              onValueChange={(date) => {
                console.log("Selected date:", date);
              }}
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="onValueChange"
          code={`<DatePicker
  label="Select an event date"
  onValueChange={(date) => {
    console.log("Selected date:", date);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Helper Text and Validation"
        description="DatePicker inherits the helper text, error message, and validation appearance from Input."
      >
        <DocsPreview title="Helper and error messages">
          <div className="infinity-doc-demo-stack">
            <DatePicker
              label="Start date"
              helperText="Choose the date your project begins."
              fullWidth
            />
            <DatePicker
              label="Required date"
              status="error"
              errorMessage="Please select a valid date."
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Helper Text and Validation"
          code={`<DatePicker
  label="Start date"
  helperText="Choose the date your project begins."
/>

<DatePicker
  label="Required date"
  status="error"
  errorMessage="Please select a valid date."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled and Read-Only States"
        description="Use disabled to prevent interaction or readOnly to prevent changes while retaining the field's normal appearance."
      >
        <DocsPreview title="Disabled and read-only">
          <div className="infinity-doc-demo-stack">
            <DatePicker
              label="Disabled date"
              defaultValue="2027-01-15"
              disabled
              fullWidth
            />
            <DatePicker
              label="Read-only date"
              defaultValue="2027-01-20"
              readOnly
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled and Read-Only"
          code={`<DatePicker
  label="Disabled date"
  defaultValue="2027-01-15"
  disabled
/>

<DatePicker
  label="Read-only date"
  defaultValue="2027-01-20"
  readOnly
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Required Date"
        description="Use required to mark the date input as a required form field."
      >
        <DocsPreview title="Required field">
          <div className="infinity-doc-demo-stack">
            <DatePicker
              label="Booking date"
              required
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Required Date"
          code={`<DatePicker
  label="Booking date"
  required
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Full Width"
        description="Use fullWidth to make the date input fill the available width of its container."
      >
        <DocsPreview title="Full-width date picker">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <DatePicker
              label="Select a delivery date"
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Full Width"
          code={`<DatePicker
  label="Select a delivery date"
  fullWidth
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="API Reference"
        description="DatePicker extends InputProps, excluding type, value, defaultValue, and onChange, and provides date-specific value handling."
      >
        <DocsPropsTable props={datePickerProps} />

        <div className="infinity-doc-api-note">
          <strong>Date format:</strong> DatePicker uses the native HTML date
          input. Its value is represented as a string in YYYY-MM-DD format,
          regardless of the date display format used by the browser.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage Guidelines"
        description="Recommended practices for using DatePicker in application interfaces."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use the standard date format</strong>
            <p>Store and exchange date values using the YYYY-MM-DD format.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Choose controlled or uncontrolled usage</strong>
            <p>Use value and onValueChange for externally managed state, or defaultValue for internal state.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Provide meaningful labels</strong>
            <p>Describe the purpose of the selected date, such as booking date or deadline.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use validation feedback</strong>
            <p>Provide helper text or error messages when users need additional guidance.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Account for browser differences</strong>
            <p>The native calendar interface and displayed date format depend on the user's browser and locale.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default DatePickerDocumentation;
