
import { useState } from "react";
import { SliderRange } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const basicExample = `import { SliderRange } from "@infinity/ui";

export function BasicSlider() {
  return <SliderRange />;
}`;

const controlledExample = `import { useState } from "react";
import { SliderRange } from "@infinity/ui";

export function ControlledSlider() {
  const [range, setRange] = useState<[number, number]>([20, 80]);

  return (
    <SliderRange
      value={range}
      onChange={setRange}
    />
  );
}`;

const boundsExample = `import { SliderRange } from "@infinity/ui";

export function CustomBounds() {
  return (
    <SliderRange
      min={0}
      max={500}
      defaultValue={[100, 400]}
    />
  );
}`;

const stepExample = `import { SliderRange } from "@infinity/ui";

export function SteppedSlider() {
  return (
    <SliderRange
      min={0}
      max={100}
      step={10}
      defaultValue={[20, 80]}
    />
  );
}`;

const minDistanceExample = `import { SliderRange } from "@infinity/ui";

export function MinimumDistanceSlider() {
  return (
    <SliderRange
      min={0}
      max={100}
      minDistance={20}
      defaultValue={[30, 70]}
    />
  );
}`;

const sizesExample = `import { SliderRange } from "@infinity/ui";

export function SliderSizes() {
  return (
    <div style={{ display: "grid", gap: 24 }}>
      <SliderRange size="sm" />
      <SliderRange size="md" />
      <SliderRange size="lg" />
    </div>
  );
}`;

const marksExample = `import { SliderRange } from "@infinity/ui";

export function SliderWithMarks() {
  return (
    <SliderRange
      min={0}
      max={100}
      defaultValue={[20, 80]}
      marks={[
        { value: 0, label: "0" },
        { value: 25, label: "25" },
        { value: 50, label: "50" },
        { value: 75, label: "75" },
        { value: 100, label: "100" },
      ]}
    />
  );
}`;

const formattingExample = `import { SliderRange } from "@infinity/ui";

export function FormattedSlider() {
  return (
    <SliderRange
      min={0}
      max={1000}
      defaultValue={[200, 800]}
      formatValue={(value) => \`$\${value}\`}
    />
  );
}`;

const labelsExample = `import { SliderRange } from "@infinity/ui";

export function CustomSliderLabels() {
  return (
    <SliderRange
      label="Price range"
      description="Choose your preferred price range."
      startLabel="Minimum price"
      endLabel="Maximum price"
      helperText="Select a range between $0 and $1,000."
      min={0}
      max={1000}
      defaultValue={[100, 700]}
      formatValue={(value) => \`$\${value}\`}
    />
  );
}`;

const visibilityExample = `import { SliderRange } from "@infinity/ui";

export function SliderValueVisibility() {
  return (
    <SliderRange
      showValues={false}
      defaultValue={[30, 70]}
    />
  );
}`;

const disabledExample = `import { SliderRange } from "@infinity/ui";

export function DisabledSlider() {
  return (
    <SliderRange
      disabled
      defaultValue={[25, 75]}
    />
  );
}`;

const props: DocsProp[] = [
  {
    name: "value",
    type: "[number, number]",
    defaultValue: "undefined",
    description: "Controlled range value represented by the lower and upper numbers.",
  },
  {
    name: "defaultValue",
    type: "[number, number]",
    defaultValue: "[25, 75]",
    description: "Initial range for uncontrolled usage.",
  },
  {
    name: "onChange",
    type: "(value: [number, number]) => void",
    defaultValue: "undefined",
    description: "Called when either slider thumb changes the range.",
  },
  {
    name: "min",
    type: "number",
    defaultValue: "0",
    description: "Minimum allowed slider value.",
  },
  {
    name: "max",
    type: "number",
    defaultValue: "100",
    description: "Maximum allowed slider value.",
  },
  {
    name: "step",
    type: "number",
    defaultValue: "1",
    description: "Increment between allowed values. Non-positive values fall back to 1.",
  },
  {
    name: "minDistance",
    type: "number",
    defaultValue: "0",
    description: "Minimum required distance between the lower and upper values.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables both slider controls.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the slider component size.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Optional label displayed above the slider.",
  },
  {
    name: "description",
    type: "string",
    defaultValue: "undefined",
    description: "Optional descriptive text displayed below the label.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "undefined",
    description: "Optional helper text displayed below the slider.",
  },
  {
    name: "showValues",
    type: "boolean",
    defaultValue: "true",
    description: "Controls visibility of the currently selected lower and upper values.",
  },
  {
    name: "marks",
    type: "SliderRangeMark[]",
    defaultValue: "[]",
    description: "Optional marks displayed along the slider track.",
  },
  {
    name: "formatValue",
    type: "(value: number) => string",
    defaultValue: "String(value)",
    description: "Formats displayed selected values and minimum/maximum limits.",
  },
  {
    name: "startLabel",
    type: "string",
    defaultValue: '"Minimum value"',
    description: "Accessible label for the lower slider thumb.",
  },
  {
    name: "endLabel",
    type: "string",
    defaultValue: '"Maximum value"',
    description: "Accessible label for the upper slider thumb.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the root element.",
  },
];

const markProps: DocsProp[] = [
  {
    name: "value",
    type: "number",
    defaultValue: "required",
    description: "Numeric position of the mark along the slider range.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Optional text displayed alongside the mark.",
  },
];

export default function SliderDocumentation() {
  const [range, setRange] = useState<[number, number]>([20, 80]);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Slider"
        description="A dual-thumb range slider for selecting minimum and maximum values within a configurable numeric range."
        metadata={["Range selection", "Custom steps", "Marks and formatting"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="The default slider allows users to select a lower and upper value between 0 and 100."
      >
        <DocsPreview title="Basic range slider">
          <div style={{ width: "100%", maxWidth: 520, padding: "12px 8px" }}>
            <SliderRange />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Basic usage" code={basicExample} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Controlled Slider"
        description="Use value and onChange to manage the selected range through React state."
      >
        <DocsPreview title="Controlled range">
          <div style={{ width: "100%", maxWidth: 520, display: "grid", gap: 16 }}>
            <SliderRange
              value={range}
              onChange={setRange}
            />
            <p style={{ fontSize: 13 }}>
              **Selected range:** {range[0]} – {range[1]}
            </p>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Controlled component" code={controlledExample} />
      </DocsSection>

      <DocsSection
        number="03"
        title="Custom Minimum and Maximum"
        description="Configure the numeric boundaries of the slider using min and max."
      >
        <DocsPreview title="Custom bounds">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <SliderRange
              min={0}
              max={500}
              defaultValue={[100, 400]}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Custom bounds" code={boundsExample} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Step Values"
        description="Use step to restrict slider values to specific increments."
      >
        <DocsPreview title="Step of 10">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <SliderRange
              min={0}
              max={100}
              step={10}
              defaultValue={[20, 80]}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Configure step" code={stepExample} />
      </DocsSection>

      <DocsSection
        number="05"
        title="Minimum Distance"
        description="Use minDistance to maintain a minimum gap between the lower and upper slider values."
      >
        <DocsPreview title="Minimum distance of 20">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <SliderRange
              min={0}
              max={100}
              minDistance={20}
              defaultValue={[30, 70]}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Minimum distance" code={minDistanceExample} />
      </DocsSection>

      <DocsSection
        number="06"
        title="Sizes"
        description="Choose between small, medium, and large slider sizes."
      >
        <DocsPreview title="Available sizes">
          <div style={{ width: "100%", maxWidth: 520, display: "grid", gap: 24 }}>
            <div>
              <p style={{ fontSize: 13, marginBottom: 12 }}>Small</p>
              <SliderRange size="sm" />
            </div>
            <div>
              <p style={{ fontSize: 13, marginBottom: 12 }}>Medium</p>
              <SliderRange size="md" />
            </div>
            <div>
              <p style={{ fontSize: 13, marginBottom: 12 }}>Large</p>
              <SliderRange size="lg" />
            </div>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Size variants" code={sizesExample} />
      </DocsSection>

      <DocsSection
        number="07"
        title="Slider Marks"
        description="Display reference points along the slider track using the marks property."
      >
        <DocsPreview title="Slider with marks">
          <div style={{ width: "100%", maxWidth: 520, paddingBottom: 32 }}>
            <SliderRange
              min={0}
              max={100}
              defaultValue={[20, 80]}
              marks={[
                { value: 0, label: "0" },
                { value: 25, label: "25" },
                { value: 50, label: "50" },
                { value: 75, label: "75" },
                { value: 100, label: "100" },
              ]}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Marks configuration" code={marksExample} />
      </DocsSection>

      <DocsSection
        number="08"
        title="Custom Value Formatting"
        description="Use formatValue to customize how selected values and slider limits are displayed."
      >
        <DocsPreview title="Currency formatting">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <SliderRange
              min={0}
              max={1000}
              defaultValue={[200, 800]}
              formatValue={(value) => `$${value}`}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Format displayed values" code={formattingExample} />
      </DocsSection>

      <DocsSection
        number="09"
        title="Labels and Helper Text"
        description="Add a label, description, and helper text to provide context for the selected range."
      >
        <DocsPreview title="Descriptive slider">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <SliderRange
              label="Price range"
              description="Choose your preferred price range."
              helperText="Select a range between $0 and $1,000."
              min={0}
              max={1000}
              defaultValue={[100, 700]}
              formatValue={(value) => `$${value}`}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Labels and descriptions" code={labelsExample} />
      </DocsSection>

      <DocsSection
        number="10"
        title="Hide Selected Values"
        description="Set showValues to false to hide the selected lower and upper values in the slider header."
      >
        <DocsPreview title="Values hidden">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <SliderRange
              showValues={false}
              defaultValue={[30, 70]}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Hide values" code={visibilityExample} />
      </DocsSection>

      <DocsSection
        number="11"
        title="Disabled State"
        description="Use disabled to prevent users from changing either slider thumb."
      >
        <DocsPreview title="Disabled slider">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <SliderRange
              disabled
              defaultValue={[25, 75]}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Disabled state" code={disabledExample} />
      </DocsSection>

      <DocsSection
        number="12"
        title="API Reference"
        description="Complete list of SliderRange properties."
      >
        <DocsPropsTable props={props} />

        <div style={{ marginTop: 24 }}>
          <h3>SliderRangeMark</h3>
          <DocsPropsTable props={markProps} />
        </div>

        <div className="infinity-doc-api-note">
          <strong>Value type</strong>
          <p>
            SliderRangeValue is a tuple containing two numbers:
            [minimumValue, maximumValue]. The lower value is always
            normalized to be less than or equal to the upper value.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage Guidelines"
        description="Recommendations for using the range slider effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Choose meaningful boundaries</strong>
            <p>
              Set min and max according to the actual values users
              need to select.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use appropriate step values</strong>
            <p>
              Choose increments that make sense for the data being
              selected.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Maintain sufficient distance</strong>
            <p>
              Use minDistance when the two selected values need
              to remain separated.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Format values clearly</strong>
            <p>
              Use formatValue for currencies, measurements, and
              other domain-specific values.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use accessible labels</strong>
            <p>
              Provide meaningful startLabel and endLabel values
              so assistive technologies can distinguish both controls.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
