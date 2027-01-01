import { useState } from "react";
import {
  DateTimePicker,
  type DateTimePickerProps,
} from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "../components/DocsPropsTable";

const dateTimePickerProps: DocsProp[] = [
  {
    name: "value",
    type: "string",
    defaultValue: "undefined",
    description: "Controlled date and time value.",
  },
  {
    name: "defaultValue",
    type: "string",
    defaultValue: '""',
    description: "Initial value for uncontrolled usage.",
  },
  {
    name: "onChange",
    type: "(event: ChangeEvent<HTMLInputElement>) => void",
    defaultValue: "undefined",
    description: "Native input change event callback.",
  },
  {
    name: "onValueChange",
    type: "(value: string) => void",
    defaultValue: "undefined",
    description: "Called with the updated date and time string.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Input label inherited from InputProps.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "undefined",
    description: "Helper text displayed below the input.",
  },
  {
    name: "errorMessage",
    type: "string",
    defaultValue: "undefined",
    description: "Validation error message.",
  },
  {
    name: "status",
    type: '"default" | "error" | "success"',
    defaultValue: '"default"',
    description: "Visual validation state inherited from InputProps.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Input size inherited from InputProps.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the date and time input.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Makes the input read-only.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Marks the input as required.",
  },
  {
    name: "min",
    type: "string",
    defaultValue: "undefined",
    description: "Earliest selectable date and time.",
  },
  {
    name: "max",
    type: "string",
    defaultValue: "undefined",
    description: "Latest selectable date and time.",
  },
  {
    name: "step",
    type: "number",
    defaultValue: "undefined",
    description: "Controls the selectable time interval in seconds.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Makes the input take the full available width.",
  },
];

function ControlledDateTimePickerExample() {
  const [dateTime, setDateTime] = useState("2027-01-01T10:30");

  return (
    <div className="infinity-doc-example-stack">
      <DateTimePicker
        label="Appointment date and time"
        value={dateTime}
        onValueChange={setDateTime}
        fullWidth
      />

      <p className="infinity-doc-example-label">
        Selected value: {dateTime || "No date and time selected"}
      </p>
    </div>
  );
}

function DateTimePickerDocumentation() {
  const [selectedDateTime, setSelectedDateTime] = useState("");

  return (
    <>
      <DocsPageHeader
        category="Data Entry"
        title="Date Time Picker"
        description="Date Time Picker allows users to select both a date and a time using the browser's native date and time selection interface."
        metadata={[
          "Native datetime-local input",
          "Controlled and uncontrolled",
          "Date and time constraints",
        ]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Use DateTimePicker to let users select a date and time."
      >
        <DocsPreview title="Basic date time picker">
          <div className="infinity-doc-example-stack">
            <DateTimePicker label="Select date and time" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { DateTimePicker } from "@infinity/ui";

export function Example() {
  return (
    <DateTimePicker
      label="Select date and time"
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Default value"
        description="Set an initial date and time with defaultValue when using the component in uncontrolled mode."
      >
        <DocsPreview title="Default date and time">
          <div className="infinity-doc-example-stack">
            <DateTimePicker
              label="Appointment"
              defaultValue="2027-01-01T10:30"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Default value"
          code={`<DateTimePicker
  label="Appointment"
  defaultValue="2027-01-01T10:30"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Controlled date time picker"
        description="Use value and onValueChange when the selected date and time needs to be managed by React state."
      >
        <DocsPreview title="Controlled example">
          <ControlledDateTimePickerExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled usage"
          code={`import { useState } from "react";
import { DateTimePicker } from "@infinity/ui";

export function Example() {
  const [dateTime, setDateTime] = useState(
    "2027-01-01T10:30"
  );

  return (
    <DateTimePicker
      label="Appointment date and time"
      value={dateTime}
      onValueChange={setDateTime}
      fullWidth
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Change callbacks"
        description="Use onValueChange for the updated string value, or onChange when you need the native input event."
      >
        <DocsPreview title="Value change callback">
          <div className="infinity-doc-example-stack">
            <DateTimePicker
              label="Choose a date and time"
              value={selectedDateTime}
              onValueChange={setSelectedDateTime}
              fullWidth
            />

            <p className="infinity-doc-example-label">
              {selectedDateTime
                ? `Selected: ${selectedDateTime}`
                : "Choose a date and time to see the value."}
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="onValueChange"
          code={`import { useState } from "react";
import { DateTimePicker } from "@infinity/ui";

export function Example() {
  const [dateTime, setDateTime] = useState("");

  return (
    <DateTimePicker
      label="Choose a date and time"
      value={dateTime}
      onValueChange={(value) => {
        setDateTime(value);
        console.log(value);
      }}
    />
  );
}`}
        />

        <DocsCodeBlock
          title="Native onChange event"
          code={`import { DateTimePicker } from "@infinity/ui";

export function Example() {
  return (
    <DateTimePicker
      label="Appointment"
      onChange={(event) => {
        console.log(event.target.value);
      }}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Minimum and maximum date time"
        description="Use min and max to constrain the date and time values users can select."
      >
        <DocsPreview title="Date and time constraints">
          <div className="infinity-doc-example-stack">
            <DateTimePicker
              label="Available appointment"
              min="2027-01-01T09:00"
              max="2027-01-31T17:00"
              helperText="Choose a date and time within January 2027."
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Minimum and maximum"
          code={`<DateTimePicker
  label="Available appointment"
  min="2027-01-01T09:00"
  max="2027-01-31T17:00"
  helperText="Choose a date and time within January 2027."
  fullWidth
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Input sizes"
        description="DateTimePicker inherits the available input sizes."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-example-stack">
            <DateTimePicker
              label="Small"
              size="sm"
              fullWidth
            />
            <DateTimePicker
              label="Medium"
              size="md"
              fullWidth
            />
            <DateTimePicker
              label="Large"
              size="lg"
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Sizes"
          code={`<DateTimePicker label="Small" size="sm" />
<DateTimePicker label="Medium" size="md" />
<DateTimePicker label="Large" size="lg" />`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Helper text and validation"
        description="Use helperText, errorMessage, and status to communicate input guidance and validation feedback."
      >
        <DocsPreview title="Validation states">
          <div className="infinity-doc-example-stack">
            <DateTimePicker
              label="Default"
              helperText="Select your preferred appointment time."
              fullWidth
            />
            <DateTimePicker
              label="Invalid appointment"
              status="error"
              errorMessage="Please select a valid appointment date and time."
              defaultValue="2027-01-01T08:00"
              fullWidth
            />
            <DateTimePicker
              label="Confirmed appointment"
              status="success"
              helperText="Your selected date and time is valid."
              defaultValue="2027-01-01T10:30"
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Validation"
          code={`<DateTimePicker
  label="Default"
  helperText="Select your preferred appointment time."
/>

<DateTimePicker
  label="Invalid appointment"
  status="error"
  errorMessage="Please select a valid appointment date and time."
/>

<DateTimePicker
  label="Confirmed appointment"
  status="success"
  helperText="Your selected date and time is valid."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Disabled and read-only"
        description="Use disabled to prevent interaction or readOnly to display a value that cannot be edited."
      >
        <DocsPreview title="Disabled and read-only states">
          <div className="infinity-doc-example-stack">
            <DateTimePicker
              label="Disabled"
              defaultValue="2027-01-01T10:30"
              disabled
              fullWidth
            />
            <DateTimePicker
              label="Read only"
              defaultValue="2027-01-01T10:30"
              readOnly
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled and read-only"
          code={`<DateTimePicker
  label="Disabled"
  defaultValue="2027-01-01T10:30"
  disabled
/>

<DateTimePicker
  label="Read only"
  defaultValue="2027-01-01T10:30"
  readOnly
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Full width"
        description="Use fullWidth to make the date and time input fill the width of its parent container."
      >
        <DocsPreview title="Full-width input">
          <div style={{ width: "100%", maxWidth: 480 }}>
            <DateTimePicker
              label="Schedule date and time"
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Full width"
          code={`<DateTimePicker
  label="Schedule date and time"
  fullWidth
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="API reference"
        description="Properties supported by DateTimePicker."
      >
        <DocsPropsTable props={dateTimePickerProps} />

        <div className="infinity-doc-api-note">
          DateTimePicker inherits additional native input and InputProps
          attributes, including name, id, placeholder, autoComplete,
          aria attributes, and other supported HTML input properties.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage guidelines"
        description="Recommendations for using DateTimePicker effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use the correct value format</strong>
            <p>
              The native datetime-local input typically uses
              YYYY-MM-DDTHH:mm, for example 2027-01-01T10:30.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use controlled state when needed</strong>
            <p>
              Use value and onValueChange when the selected date and
              time needs to be stored, validated, or used elsewhere.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Set appropriate date and time limits</strong>
            <p>
              Use min and max to restrict the selectable date and time
              range when scheduling appointments or events.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Consider browser differences</strong>
            <p>
              The date and time selection interface is provided by the
              browser and operating system, so its appearance may vary.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Remember local time semantics</strong>
            <p>
              datetime-local does not include a timezone or UTC offset.
              Handle timezone conversion separately when your application
              needs to store or exchange timezone-aware timestamps.
            </p>
          </div>
        </div>
      </DocsSection>
    </>
  );
}

export default DateTimePickerDocumentation;