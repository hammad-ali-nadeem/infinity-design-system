
import { useState } from "react";
import { ColorPicker } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const basicCode = `import { ColorPicker } from "@infinity/ui";

export function Example() {
  return (
    <ColorPicker
      label="Brand color"
      defaultValue="#2563EB"
    />
  );
}`;

const controlledCode = `import { useState } from "react";
import { ColorPicker } from "@infinity/ui";

export function Example() {
  const [color, setColor] = useState("#2563EB");

  return (
    <ColorPicker
      label="Brand color"
      value={color}
      onChange={setColor}
    />
  );
}`;

const presetsCode = `import { ColorPicker } from "@infinity/ui";

const brandColors = [
  "#2563EB",
  "#7C3AED",
  "#DB2777",
  "#DC2626",
  "#16A34A",
];

export function Example() {
  return (
    <ColorPicker
      label="Choose a brand color"
      presets={brandColors}
    />
  );
}`;

const optionsCode = `import { ColorPicker } from "@infinity/ui";

export function Example() {
  return (
    <>
      <ColorPicker
        label="Without HEX input"
        showHexInput={false}
      />

      <ColorPicker
        label="Without preset colors"
        showPresets={false}
      />

      <ColorPicker
        label="Native picker only"
        showHexInput={false}
        showPresets={false}
      />
    </>
  );
}`;

const validationCode = `import { ColorPicker } from "@infinity/ui";

export function Example() {
  return (
    <ColorPicker
      label="Theme color"
      helperText="Choose a six-digit HEX color."
      required
    />
  );
}`;

const customCode = `import { ColorPicker } from "@infinity/ui";

export function Example() {
  return (
    <ColorPicker
      label="Custom HEX color"
      defaultValue="#7C3AED"
      allowCustom={false}
    />
  );
}`;

const props: DocsProp[] = [
  {
    name: "value",
    type: "string",
    defaultValue: "undefined",
    description: "Controlled color value in six-digit HEX format.",
  },
  {
    name: "defaultValue",
    type: "string",
    defaultValue: '"#2563EB"',
    description: "Initial color for uncontrolled usage. Invalid initial values fall back to the default color.",
  },
  {
    name: "onChange",
    type: "(color: string) => void",
    defaultValue: "undefined",
    description: "Called when a valid color is selected or entered. The emitted color is uppercase.",
  },
  {
    name: "onError",
    type: "(message: string) => void",
    defaultValue: "undefined",
    description: "Called when an invalid HEX value is entered.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Label displayed above the color picker.",
  },
  {
    name: "description",
    type: "string",
    defaultValue: "undefined",
    description: "Additional descriptive text below the label.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "undefined",
    description: "Helper text displayed when there is no active error.",
  },
  {
    name: "error",
    type: "string",
    defaultValue: "undefined",
    description: "Externally supplied error message. Takes precedence over the internal validation message.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the component size.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the native color input, HEX input, and preset buttons.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Marks the color input as required and displays an indicator when a label is provided.",
  },
  {
    name: "showHexInput",
    type: "boolean",
    defaultValue: "true",
    description: "Controls the visibility of the editable HEX input.",
  },
  {
    name: "showPresets",
    type: "boolean",
    defaultValue: "true",
    description: "Controls the visibility of preset color swatches.",
  },
  {
    name: "presets",
    type: "string[]",
    defaultValue: "DEFAULT_PRESETS",
    description: "Custom list of preset six-digit HEX colors.",
  },
  {
    name: "allowCustom",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether the HEX text input can be edited. Does not disable the native color picker.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class applied to the root element.",
  },
];

export default function ColorPickerDocumentation() {
  const [controlledColor, setControlledColor] = useState("#2563EB");
  const [selectedPreset, setSelectedPreset] = useState("#7C3AED");

  return (
    <div className="infinity-component-documentation">
      <DocsPageHeader
        category="Data Entry"
        title="Color Picker"
        description="A color selection component with native color controls, HEX input, preset swatches, and customizable validation."
        metadata={["Controlled and uncontrolled", "HEX colors", "Preset swatches"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Use ColorPicker to let users select a color using the native browser color control, HEX input, or preset swatches."
      >
        <DocsPreview title="Default color picker">
          <div className="infinity-doc-example">
            <ColorPicker
              label="Brand color"
              defaultValue="#2563EB"
              helperText="Choose a color for your brand."
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Basic example" code={basicCode} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Sizes"
        description="The component supports three predefined sizes."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-example infinity-doc-stack">
            <ColorPicker size="sm" label="Small" defaultValue="#2563EB" />
            <ColorPicker size="md" label="Medium" defaultValue="#7C3AED" />
            <ColorPicker size="lg" label="Large" defaultValue="#16A34A" />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Size variants"
          code={`<ColorPicker size="sm" label="Small" />
<ColorPicker size="md" label="Medium" />
<ColorPicker size="lg" label="Large" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Controlled color"
        description="Pass a value and update it through onChange when you need to manage the selected color in your application."
      >
        <DocsPreview title="Controlled example">
          <div className="infinity-doc-example infinity-doc-stack">
            <ColorPicker
              label="Select a color"
              value={controlledColor}
              onChange={setControlledColor}
            />
            <p>
              Selected color: <strong>{controlledColor}</strong>
            </p>
            <div
              style={{
                width: "100%",
                maxWidth: "220px",
                height: "64px",
                borderRadius: "8px",
                backgroundColor: controlledColor,
                border: "1px solid var(--infinity-border-color, #d1d5db)",
              }}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Controlled example" code={controlledCode} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Preset colors"
        description="Provide your own HEX color list to customize the available preset swatches."
      >
        <DocsPreview title="Custom preset colors">
          <div className="infinity-doc-example">
            <ColorPicker
              label="Choose a brand color"
              value={selectedPreset}
              onChange={setSelectedPreset}
              presets={[
                "#2563EB",
                "#7C3AED",
                "#DB2777",
                "#DC2626",
                "#16A34A",
              ]}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Custom presets" code={presetsCode} />
      </DocsSection>

      <DocsSection
        number="05"
        title="Show or hide controls"
        description="Use showHexInput and showPresets to configure which color selection controls are visible."
      >
        <DocsPreview title="Control visibility">
          <div className="infinity-doc-example infinity-doc-stack">
            <ColorPicker
              label="Without HEX input"
              showHexInput={false}
            />
            <ColorPicker
              label="Without preset colors"
              showPresets={false}
            />
            <ColorPicker
              label="Native picker only"
              showHexInput={false}
              showPresets={false}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Visibility options" code={optionsCode} />
      </DocsSection>

      <DocsSection
        number="06"
        title="Custom HEX input"
        description="The HEX field accepts six-digit HEX values. Set allowCustom to false to prevent manual editing while keeping the native color picker and preset selection available."
      >
        <DocsPreview title="HEX input behavior">
          <div className="infinity-doc-example infinity-doc-stack">
            <ColorPicker
              label="Editable HEX value"
              defaultValue="#7C3AED"
              allowCustom
            />
            <ColorPicker
              label="HEX input disabled"
              defaultValue="#16A34A"
              allowCustom={false}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Disable custom HEX editing" code={customCode} />
        <div className="infinity-doc-api-note">
          Only six-digit HEX values such as <code>#2563EB</code> are accepted.
          Three-digit HEX values, color names, and RGB strings are not supported.
          Invalid text is reported through onError and restored to the current
          color when the field loses focus.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Helper text and validation"
        description="Use helperText to provide guidance and error to display an externally managed validation message."
      >
        <DocsPreview title="Helper and error states">
          <div className="infinity-doc-example infinity-doc-stack">
            <ColorPicker
              label="Theme color"
              defaultValue="#2563EB"
              helperText="Choose a six-digit HEX color."
              required
            />
            <ColorPicker
              label="Invalid theme color"
              defaultValue="#DC2626"
              error="Please select an approved brand color."
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Validation example" code={validationCode} />
        <div className="infinity-doc-api-note">
          The component displays its internal HEX validation message when an
          invalid value is typed. A supplied error prop takes precedence.
          Helper text is hidden whenever an error is active.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Disabled state"
        description="The disabled prop prevents interaction with the native picker, HEX input, and preset swatches."
      >
        <DocsPreview title="Disabled color picker">
          <div className="infinity-doc-example">
            <ColorPicker
              label="Locked brand color"
              defaultValue="#2563EB"
              disabled
              helperText="This color cannot be changed."
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Disabled example"
          code={`<ColorPicker
  label="Locked brand color"
  defaultValue="#2563EB"
  disabled
  helperText="This color cannot be changed."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="API reference"
        description="Properties supported by the ColorPicker component."
      >
        <DocsPropsTable props={props} />
        <div className="infinity-doc-api-note">
          ColorPicker also accepts standard HTML div attributes, except
          onChange, defaultValue, and onError, which are defined by the
          component itself.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Usage guidelines"
        description="Recommendations for using ColorPicker consistently."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use HEX values</strong>
            <p>
              Use six-digit HEX strings for initial values, controlled values,
              presets, and application color data.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use controlled state when necessary</strong>
            <p>
              Use value and onChange when other parts of your interface need
              to react to the selected color.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keep preset colors relevant</strong>
            <p>
              Provide a focused preset palette when users should choose from
              an approved set of brand or theme colors.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Explain color requirements</strong>
            <p>
              Use helperText to tell users which colors or HEX formats are
              accepted.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Handle validation clearly</strong>
            <p>
              Use onError for invalid manual HEX entries and error for
              externally managed validation messages.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
