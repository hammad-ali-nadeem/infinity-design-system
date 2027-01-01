
import { useState } from "react";

import { Progress, Button } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const progressProps: DocsProp[] = [
  {
    name: "value",
    type: "number",
    defaultValue: "0",
    description: "Current progress value. Values are constrained to the configured minimum and maximum.",
  },
  {
    name: "min",
    type: "number",
    defaultValue: "0",
    description: "Minimum value of the progress range.",
  },
  {
    name: "max",
    type: "number",
    defaultValue: "100",
    description: "Maximum value of the progress range. Invalid maximum values are replaced with min + 100.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg" | "xl"',
    defaultValue: '"md"',
    description: "Controls the progress bar size.",
  },
  {
    name: "variant",
    type: '"primary" | "success" | "warning" | "danger" | "info"',
    defaultValue: '"primary"',
    description: "Controls the progress indicator color variant.",
  },
  {
    name: "appearance",
    type: '"default" | "striped" | "rounded"',
    defaultValue: '"default"',
    description: "Controls the visual appearance of the progress bar.",
  },
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional label displayed above the progress track.",
  },
  {
    name: "helperText",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional supporting content displayed below the progress track.",
  },
  {
    name: "showLabel",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether the label is displayed.",
  },
  {
    name: "showValue",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the calculated percentage or formatted value in the header.",
  },
  {
    name: "indeterminate",
    type: "boolean",
    defaultValue: "false",
    description: "Displays an indeterminate progress animation without a specific completion value.",
  },
  {
    name: "valueFormatter",
    type: "(value: number, percentage: number) => ReactNode",
    defaultValue: "undefined",
    description: "Customizes the displayed value using the clamped value and calculated percentage.",
  },
  {
    name: "aria-label",
    type: "string",
    defaultValue: '"Progress" when no visible label exists',
    description: "Accessible label for the progress bar.",
  },
  {
    name: "aria-describedby",
    type: "string",
    defaultValue: "undefined",
    description: "Additional element IDs describing the progress bar.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class names.",
  },
];

export default function ProgressDocumentation() {
  const [interactiveValue, setInteractiveValue] = useState(45);

  return (
    <div className="infinity-component-doc">
      <DocsPageHeader
        category="Feedback"
        title="Progress"
        description="Display task completion, loading progress, and ongoing operations with a flexible progress indicator."
        metadata={["5 color variants", "4 sizes", "3 appearances"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Progress visually communicates how much of a task or operation has been completed."
      >
        <DocsPreview
          title="Basic progress"
          description="The value represents completion within the configured range."
        >
          <div className="infinity-doc-progress-list">
            <Progress value={25} />
            <Progress value={50} />
            <Progress value={75} />
            <Progress value={100} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Progress } from "@infinity/ui";

<Progress value={25} />
<Progress value={50} />
<Progress value={75} />
<Progress value={100} />`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose a color variant to communicate the meaning or state of the progress."
      >
        <DocsPreview
          title="Available variants"
          description="Five supported color variants."
        >
          <div className="infinity-doc-progress-list">
            <Progress value={65} variant="primary" />
            <Progress value={80} variant="success" />
            <Progress value={45} variant="warning" />
            <Progress value={30} variant="danger" />
            <Progress value={55} variant="info" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<Progress value={65} variant="primary" />
<Progress value={80} variant="success" />
<Progress value={45} variant="warning" />
<Progress value={30} variant="danger" />
<Progress value={55} variant="info" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Sizes"
        description="Use different sizes to fit the visual hierarchy and available space."
      >
        <DocsPreview
          title="Available sizes"
          description="Small, medium, large, and extra-large progress bars."
        >
          <div className="infinity-doc-progress-list infinity-doc-progress-sizes">
            <Progress value={65} size="sm" />
            <Progress value={65} size="md" />
            <Progress value={65} size="lg" />
            <Progress value={65} size="xl" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size examples"
          code={`<Progress value={65} size="sm" />
<Progress value={65} size="md" />
<Progress value={65} size="lg" />
<Progress value={65} size="xl" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Appearances"
        description="Choose between the default, striped, and rounded visual treatments."
      >
        <DocsPreview
          title="Available appearances"
          description="All three supported appearance options."
        >
          <div className="infinity-doc-progress-list">
            <Progress
              value={65}
              appearance="default"
              label="Default"
            />
            <Progress
              value={65}
              appearance="striped"
              label="Striped"
            />
            <Progress
              value={65}
              appearance="rounded"
              label="Rounded"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Appearance examples"
          code={`<Progress value={65} appearance="default" />
<Progress value={65} appearance="striped" />
<Progress value={65} appearance="rounded" />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Labels and values"
        description="Display a label and calculated percentage above the progress track."
      >
        <DocsPreview
          title="Label and percentage"
          description="Use showValue to display the calculated completion percentage."
        >
          <div className="infinity-doc-progress-list">
            <Progress
              value={35}
              label="Uploading files"
              showValue
            />
            <Progress
              value={72}
              label="Installing application"
              showValue
            />
            <Progress
              value={100}
              label="Installation complete"
              showValue
              variant="success"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Label and value example"
          code={`<Progress
  value={72}
  label="Installing application"
  showValue
/>`}
        />

        <DocsPreview
          title="Hide label"
          description="The percentage can be displayed without a visible label."
        >
          <div className="infinity-doc-progress-list">
            <Progress
              value={60}
              showLabel={false}
              showValue
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Show value without label"
          code={`<Progress
  value={60}
  showLabel={false}
  showValue
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Helper text"
        description="Provide additional context below the progress track."
      >
        <DocsPreview
          title="Progress with helper text"
          description="Helper text can explain the current operation or expected outcome."
        >
          <div className="infinity-doc-progress-list">
            <Progress
              value={45}
              label="Uploading your files"
              showValue
              helperText="Uploading 45 MB of 100 MB."
            />
            <Progress
              value={80}
              variant="success"
              label="Backup progress"
              showValue
              helperText="Your backup is almost complete."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Helper text example"
          code={`<Progress
  value={45}
  label="Uploading your files"
  showValue
  helperText="Uploading 45 MB of 100 MB."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Custom value formatting"
        description="Use valueFormatter to customize how the progress value is displayed."
      >
        <DocsPreview
          title="Custom formatted values"
          description="The formatter receives the clamped value and calculated percentage."
        >
          <div className="infinity-doc-progress-list">
            <Progress
              value={45}
              label="File upload"
              showValue
              valueFormatter={(value) => `${value} MB`}
            />
            <Progress
              value={7}
              min={0}
              max={10}
              label="Completed steps"
              showValue
              valueFormatter={(value, percentage) =>
                `${value} / 10 (${percentage}%)`
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom formatter"
          code={`<Progress
  value={45}
  label="File upload"
  showValue
  valueFormatter={(value) => \`\${value} MB\`}
/>

<Progress
  value={7}
  min={0}
  max={10}
  label="Completed steps"
  showValue
  valueFormatter={(value, percentage) =>
    \`\${value} / 10 (\${percentage}%)\`
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Custom ranges"
        description="Set min and max to represent progress over a range other than zero to one hundred."
      >
        <DocsPreview
          title="Custom minimum and maximum"
          description="The displayed percentage is calculated relative to the configured range."
        >
          <div className="infinity-doc-progress-list">
            <Progress
              value={40}
              min={20}
              max={60}
              label="Range progress"
              showValue
            />
            <Progress
              value={750}
              min={0}
              max={1000}
              label="Storage usage"
              showValue
              valueFormatter={(value) => `${value} / 1000 MB`}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom range example"
          code={`<Progress
  value={40}
  min={20}
  max={60}
  label="Range progress"
  showValue
/>

<Progress
  value={750}
  min={0}
  max={1000}
  label="Storage usage"
  showValue
  valueFormatter={(value) => \`\${value} / 1000 MB\`}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Indeterminate progress"
        description="Use indeterminate mode when the operation is ongoing but its completion percentage is unknown."
      >
        <DocsPreview
          title="Indeterminate state"
          description="The progress indicator animates without showing a specific completion value."
        >
          <div className="infinity-doc-progress-list">
            <Progress
              indeterminate
              label="Loading data"
              helperText="Please wait while the data is being loaded."
            />
            <Progress
              indeterminate
              variant="info"
              size="lg"
              label="Processing request"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Indeterminate example"
          code={`<Progress
  indeterminate
  label="Loading data"
  helperText="Please wait while the data is being loaded."
/>`}
        />

        <div className="infinity-doc-api-note">
          In indeterminate mode, the numeric value is not used to
          calculate the visible indicator width, and showValue does
          not display a percentage.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Interactive progress"
        description="Change the progress value to see how the component responds."
      >
        <DocsPreview
          title="Adjust progress"
          description="Use the controls to update the progress value."
        >
          <div className="infinity-doc-progress-interactive">
            <Progress
              value={interactiveValue}
              label="Task completion"
              showValue
              variant={
                interactiveValue === 100 ? "success" : "primary"
              }
              helperText={
                interactiveValue === 100
                  ? "Task completed."
                  : "Adjust the value to simulate task progress."
              }
            />

            <div className="infinity-doc-progress-controls">
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  setInteractiveValue((value) =>
                    Math.max(0, value - 10)
                  )
                }
              >
                -10%
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  setInteractiveValue((value) =>
                    Math.min(100, value + 10)
                  )
                }
              >
                +10%
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={() => setInteractiveValue(0)}
              >
                Reset
              </Button>
            </div>
          </div>
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="11"
        title="API reference"
        description="Properties supported by the Progress component."
      >
        <DocsPropsTable props={progressProps} />

        <div className="infinity-doc-api-note">
          Progress also supports standard HTML div attributes through
          HTMLAttributes&lt;HTMLDivElement&gt;, except children.
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="Usage guidelines"
        description="Recommendations for presenting progress information."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use determinate progress when possible</strong>
            <p>
              Show a numeric value when the completion percentage
              can be calculated reliably.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use indeterminate mode for unknown duration</strong>
            <p>
              When completion cannot be measured, use indeterminate
              mode instead of presenting an inaccurate percentage.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide meaningful labels</strong>
            <p>
              Describe the operation so users understand what
              the progress indicator represents.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose variants consistently</strong>
            <p>
              Use color variants to communicate the meaning of the
              operation, not simply as decoration.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep custom values understandable</strong>
            <p>
              When formatting values, include useful units or
              context so users can interpret the displayed progress.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
