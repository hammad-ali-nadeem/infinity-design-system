
import { useState } from "react";
import { TimePicker } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const timePickerProps: DocsProp[] = [
  {
    name: "value",
    type: "string",
    defaultValue: "—",
    description: "Controls the selected time, normally in HH:mm format.",
  },
  {
    name: "defaultValue",
    type: "string",
    defaultValue: '""',
    description: "Sets the initial time for an uncontrolled TimePicker.",
  },
  {
    name: "onChange",
    type: "ChangeEventHandler<HTMLInputElement>",
    defaultValue: "—",
    description: "Called with the native input change event when the selected time changes.",
  },
  {
    name: "onValueChange",
    type: "(value: string) => void",
    defaultValue: "—",
    description: "Called with the selected time string.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "—",
    description: "Inherited from Input. Displays a label above the time input.",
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
    description: "Inherited from Input. Disables time selection.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Inherited from Input. Makes the time input read-only.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Inherited from Input. Marks the time field as required.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Inherited from Input. Makes the time input fill its available width.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional class name applied to the TimePicker wrapper.",
  },
];

function ControlledTimeExample() {
  const [time, setTime] = useState("09:30");

  return (
    <div className="infinity-doc-demo-stack">
      <TimePicker
        label="Meeting time"
        value={time}
        onValueChange={setTime}
        fullWidth
      />
      <p className="infinity-doc-demo-caption">
        Selected time: {time || "No time selected"}
      </p>
    </div>
  );
}

function TimePickerDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Time Picker"
        description="A time selection input built on the native HTML time control, supporting controlled and uncontrolled values and inherited Input styling."
        metadata={["Data Entry", "Input", "Time"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Use TimePicker to allow users to select a time through the browser's native time selection interface."
      >
        <DocsPreview title="Basic time picker">
          <div className="infinity-doc-demo-stack">
            <TimePicker
              label="Select a time"
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Time Picker"
          code={`import { TimePicker } from "@infinity/ui";

export function Example() {
  return (
    <TimePicker label="Select a time" />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Default Value"
        description="Use defaultValue to provide an initial time without managing the value externally."
      >
        <DocsPreview title="Preselected times">
          <div className="infinity-doc-demo-stack">
            <TimePicker
              label="Start time"
              defaultValue="09:00"
              fullWidth
            />
            <TimePicker
              label="End time"
              defaultValue="17:30"
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Default Time"
          code={`<TimePicker
  label="Start time"
  defaultValue="09:00"
/>

<TimePicker
  label="End time"
  defaultValue="17:30"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Controlled Time Picker"
        description="Use value and onValueChange when the parent component needs to manage the selected time."
      >
        <DocsPreview title="Controlled example">
          <ControlledTimeExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled Time Picker"
          code={`import { useState } from "react";
import { TimePicker } from "@infinity/ui";

export function ControlledTimePicker() {
  const [time, setTime] = useState("09:30");

  return (
    <TimePicker
      label="Meeting time"
      value={time}
      onValueChange={setTime}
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
            <TimePicker
              label="Select a time"
              onChange={(event) => {
                console.log("Selected:", event.target.value);
              }}
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="onChange"
          code={`<TimePicker
  label="Select a time"
  onChange={(event) => {
    console.log("Selected:", event.target.value);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Time Value Callback"
        description="Use onValueChange to receive the selected time directly as a string."
      >
        <DocsPreview title="Time value callback">
          <div className="infinity-doc-demo-stack">
            <TimePicker
              label="Appointment time"
              onValueChange={(time) => {
                console.log("Selected time:", time);
              }}
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="onValueChange"
          code={`<TimePicker
  label="Appointment time"
  onValueChange={(time) => {
    console.log("Selected time:", time);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Helper Text and Validation"
        description="TimePicker inherits helper text, error messages, and validation appearance from Input."
      >
        <DocsPreview title="Helper and error messages">
          <div className="infinity-doc-demo-stack">
            <TimePicker
              label="Opening time"
              helperText="Select the business opening time."
              fullWidth
            />
            <TimePicker
              label="Closing time"
              status="error"
              errorMessage="Please select a valid closing time."
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Helper Text and Validation"
          code={`<TimePicker
  label="Opening time"
  helperText="Select the business opening time."
/>

<TimePicker
  label="Closing time"
  status="error"
  errorMessage="Please select a valid closing time."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled and Read-Only States"
        description="Use disabled to prevent interaction or readOnly to prevent changes."
      >
        <DocsPreview title="Disabled and read-only">
          <div className="infinity-doc-demo-stack">
            <TimePicker
              label="Disabled time"
              defaultValue="10:00"
              disabled
              fullWidth
            />
            <TimePicker
              label="Read-only time"
              defaultValue="14:30"
              readOnly
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled and Read-Only"
          code={`<TimePicker
  label="Disabled time"
  defaultValue="10:00"
  disabled
/>

<TimePicker
  label="Read-only time"
  defaultValue="14:30"
  readOnly
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Required Time"
        description="Use required to mark the time input as a required form field."
      >
        <DocsPreview title="Required field">
          <div className="infinity-doc-demo-stack">
            <TimePicker
              label="Appointment time"
              required
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Required Time"
          code={`<TimePicker
  label="Appointment time"
  required
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Full Width"
        description="Use fullWidth to make the time input fill its available container width."
      >
        <DocsPreview title="Full-width time picker">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <TimePicker
              label="Select a delivery time"
              fullWidth
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Full Width"
          code={`<TimePicker
  label="Select a delivery time"
  fullWidth
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="API Reference"
        description="TimePicker extends InputProps, excluding type, value, defaultValue, and onChange, and provides time-specific value handling."
      >
        <DocsPropsTable props={timePickerProps} />

        <div className="infinity-doc-api-note">
          <strong>Time format:</strong> TimePicker uses the native HTML time
          input. Its value is normally represented as HH:mm, or HH:mm:ss
          when seconds are enabled through supported native input attributes.
          Display format and the time selection interface depend on the
          browser and locale.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage Guidelines"
        description="Recommended practices for using TimePicker in application interfaces."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use clear labels</strong>
            <p>Describe the purpose of the time, such as meeting time or opening time.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use controlled state when needed</strong>
            <p>Use value and onValueChange when the selected time must be managed externally.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keep time values consistent</strong>
            <p>Use the native time value format when storing or exchanging selected times.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Account for browser differences</strong>
            <p>The native time selection interface and displayed format can vary by browser and locale.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default TimePickerDocumentation;
