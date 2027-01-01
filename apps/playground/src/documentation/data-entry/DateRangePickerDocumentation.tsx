
import { useState } from "react";
import {
  DateRangePicker,
  type DateRangeValue,
} from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const dateRangePickerProps: DocsProp[] = [
  {
    name: "value",
    type: "DateRangeValue",
    defaultValue: "—",
    description: "Controls the selected start and end dates.",
  },
  {
    name: "defaultValue",
    type: "DateRangeValue",
    defaultValue: '{ startDate: "", endDate: "" }',
    description: "Sets the initial date range for an uncontrolled component.",
  },
  {
    name: "onValueChange",
    type: "(value: DateRangeValue) => void",
    defaultValue: "—",
    description: "Called whenever either date changes, receiving the complete date range.",
  },
  {
    name: "startLabel",
    type: "string",
    defaultValue: '"Start date"',
    description: "Label displayed for the start date field.",
  },
  {
    name: "endLabel",
    type: "string",
    defaultValue: '"End date"',
    description: "Label displayed for the end date field.",
  },
  {
    name: "min",
    type: "string",
    defaultValue: "—",
    description: "Sets the earliest allowed date for the range, using YYYY-MM-DD format.",
  },
  {
    name: "max",
    type: "string",
    defaultValue: "—",
    description: "Sets the latest allowed date for the range, using YYYY-MM-DD format.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables both date fields.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "—",
    description: "Inherited from DatePicker. Displays supporting text for both date fields.",
  },
  {
    name: "errorMessage",
    type: "string",
    defaultValue: "—",
    description: "Inherited from DatePicker. Displays an error message for both date fields.",
  },
  {
    name: "status",
    type: '"default" | "error" | "success"',
    defaultValue: '"default"',
    description: "Inherited from DatePicker. Controls the validation appearance of both fields.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Inherited from DatePicker. Controls the size of both date fields.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Inherited from DatePicker. Controls the width of each date field.",
  },
];

const dateRangeValueProps: DocsProp[] = [
  {
    name: "startDate",
    type: "string",
    defaultValue: '""',
    description: "The beginning of the selected date range in YYYY-MM-DD format.",
  },
  {
    name: "endDate",
    type: "string",
    defaultValue: '""',
    description: "The end of the selected date range in YYYY-MM-DD format.",
  },
];

function ControlledDateRangeExample() {
  const [range, setRange] = useState<DateRangeValue>({
    startDate: "2027-01-05",
    endDate: "2027-01-15",
  });

  return (
    <div className="infinity-doc-demo-stack">
      <DateRangePicker
        value={range}
        onValueChange={setRange}
      />
      <p className="infinity-doc-demo-caption">
        Start: {range.startDate || "Not selected"}
        {" | "}
        End: {range.endDate || "Not selected"}
      </p>
    </div>
  );
}

function DateRangePickerDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Date Range Picker"
        description="A paired date selection component for choosing start and end dates, with automatic date-range constraints and controlled or uncontrolled state support."
        metadata={["Data Entry", "Date", "Range"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="DateRangePicker provides two date fields for selecting the beginning and end of a date range."
      >
        <DocsPreview title="Basic date range">
          <DateRangePicker />
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Date Range Picker"
          code={`import { DateRangePicker } from "@infinity/ui";

export function Example() {
  return <DateRangePicker />;
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Default Value"
        description="Use defaultValue to provide an initial start and end date without managing the range externally."
      >
        <DocsPreview title="Preselected date range">
          <DateRangePicker
            defaultValue={{
              startDate: "2027-01-05",
              endDate: "2027-01-15",
            }}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Default Date Range"
          code={`<DateRangePicker
  defaultValue={{
    startDate: "2027-01-05",
    endDate: "2027-01-15",
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Controlled Date Range"
        description="Use value and onValueChange to manage both selected dates in the parent component."
      >
        <DocsPreview title="Controlled example">
          <ControlledDateRangeExample />
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled Date Range"
          code={`import { useState } from "react";
import {
  DateRangePicker,
  type DateRangeValue,
} from "@infinity/ui";

export function ControlledDateRange() {
  const [range, setRange] = useState<DateRangeValue>({
    startDate: "2027-01-05",
    endDate: "2027-01-15",
  });

  return (
    <DateRangePicker
      value={range}
      onValueChange={setRange}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Custom Labels"
        description="Use startLabel and endLabel to customize the labels displayed above the date fields."
      >
        <DocsPreview title="Custom field labels">
          <DateRangePicker
            startLabel="Check-in"
            endLabel="Check-out"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Custom Labels"
          code={`<DateRangePicker
  startLabel="Check-in"
  endLabel="Check-out"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Minimum and Maximum Dates"
        description="Use min and max to define the overall allowed date boundaries."
      >
        <DocsPreview title="Date boundaries">
          <DateRangePicker
            min="2027-01-01"
            max="2027-12-31"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Minimum and Maximum"
          code={`<DateRangePicker
  min="2027-01-01"
  max="2027-12-31"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Automatic Range Constraints"
        description="The component automatically adjusts the date boundaries of each field based on the other selected date."
      >
        <DocsPreview title="Range constraints">
          <DateRangePicker
            defaultValue={{
              startDate: "2027-01-10",
              endDate: "2027-01-20",
            }}
          />
          <p className="infinity-doc-demo-caption">
            The end date cannot be selected earlier than the start date
            through the native date picker. Selecting a start date later
            than the current end date clears the end date.
          </p>
        </DocsPreview>

        <DocsCodeBlock
          title="Automatic Date Constraints"
          code={`<DateRangePicker
  defaultValue={{
    startDate: "2027-01-10",
    endDate: "2027-01-20",
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Helper Text and Validation"
        description="DateRangePicker inherits the supporting text and validation appearance from DatePicker."
      >
        <DocsPreview title="Helper text and validation">
          <div className="infinity-doc-demo-stack">
            <DateRangePicker
              helperText="Choose your booking start and end dates."
            />
            <DateRangePicker
              status="error"
              errorMessage="Please review the selected date range."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Helper Text and Validation"
          code={`<DateRangePicker
  helperText="Choose your booking start and end dates."
/>

<DateRangePicker
  status="error"
  errorMessage="Please review the selected date range."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Disabled State"
        description="Use disabled to disable both date fields."
      >
        <DocsPreview title="Disabled date range">
          <DateRangePicker
            defaultValue={{
              startDate: "2027-01-05",
              endDate: "2027-01-15",
            }}
            disabled
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled Date Range"
          code={`<DateRangePicker
  defaultValue={{
    startDate: "2027-01-05",
    endDate: "2027-01-15",
  }}
  disabled
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Full Width"
        description="Use fullWidth to make both date fields fill the available width of their respective containers."
      >
        <DocsPreview title="Full-width date range">
          <DateRangePicker fullWidth />
        </DocsPreview>

        <DocsCodeBlock
          title="Full Width"
          code={`<DateRangePicker fullWidth />`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="API Reference"
        description="DateRangePicker extends DatePickerProps, excluding individual value, change, label, and date-boundary properties that it manages as a range."
      >
        <DocsPropsTable props={dateRangePickerProps} />

        <div className="infinity-doc-api-note">
          <strong>Range behavior:</strong> When a new start date is later
          than the currently selected end date, the end date is cleared.
          The end date field has a minimum based on the selected start date,
          and the start date field has a maximum based on the selected end
          date. The component does not automatically reject an end date
          entered directly before the start date through external controlled
          values.
        </div>

        <h3 className="infinity-doc-subheading">DateRangeValue</h3>
        <DocsPropsTable props={dateRangeValueProps} />
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage Guidelines"
        description="Recommended practices for using DateRangePicker in application interfaces."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use descriptive labels</strong>
            <p>Choose labels that communicate the purpose of each date, such as check-in and check-out.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Set appropriate boundaries</strong>
            <p>Use min and max to restrict the overall selectable date range.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use controlled state for external workflows</strong>
            <p>Use value and onValueChange when the selected range must be shared with other application components.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Handle incomplete ranges</strong>
            <p>Either date can be empty while the user is selecting a range. Validate completion when submitting a form.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use consistent date formats</strong>
            <p>Represent both dates using the YYYY-MM-DD format.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default DateRangePickerDocumentation;
