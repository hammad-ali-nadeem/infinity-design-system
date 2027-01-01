import { useState } from "react";
import { Stepper } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicSteps = [
  {
    label: "Account",
    description: "Create your account",
  },
  {
    label: "Profile",
    description: "Add your personal details",
  },
  {
    label: "Review",
    description: "Review your information",
  },
  {
    label: "Complete",
    description: "Finish registration",
  },
];

const stepperProps: DocsProp[] = [
  {
    name: "steps",
    type: "StepperStep[]",
    defaultValue: "Required",
    description:
      "Array of steps. Each step supports a label, optional description, optional flag, disabled flag, and error status.",
  },
  {
    name: "currentStep",
    type: "number",
    defaultValue: "undefined",
    description:
      "Current step index for controlled usage. Step indexes are zero-based.",
  },
  {
    name: "defaultStep",
    type: "number",
    defaultValue: "0",
    description:
      "Initial step index for uncontrolled usage. Ignored when currentStep is supplied.",
  },
  {
    name: "onStepChange",
    type: "(step: number) => void",
    defaultValue: "undefined",
    description:
      "Callback invoked when a step is clicked while clickable is enabled.",
  },
  {
    name: "orientation",
    type: '"horizontal" | "vertical"',
    defaultValue: '"horizontal"',
    description: "Controls the direction of the step sequence.",
  },
  {
    name: "variant",
    type: '"default" | "circles" | "compact"',
    defaultValue: '"default"',
    description: "Controls the visual presentation of the stepper.",
  },
  {
    name: "color",
    type: '"primary" | "success"',
    defaultValue: '"primary"',
    description: "Sets the stepper color scheme.",
  },
  {
    name: "clickable",
    type: "boolean",
    defaultValue: "false",
    description:
      "Allows users to select steps by clicking their buttons. Disabled steps cannot be selected.",
  },
  {
    name: "showDescriptions",
    type: "boolean",
    defaultValue: "true",
    description: "Displays step descriptions when they are provided.",
  },
  {
    name: "showStepNumbers",
    type: "boolean",
    defaultValue: "true",
    description:
      "Displays step numbers inside indicators. Completed and error steps continue to display their respective symbols.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the root element.",
  },
];

const stepItemProps: DocsProp[] = [
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "Required",
    description: "The step title or label.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional supporting information displayed below the label.",
  },
  {
    name: "optional",
    type: "boolean",
    defaultValue: "false",
    description: 'Displays an "Optional" indicator beside the step label.',
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description:
      "Applies the disabled step styling and prevents selection when clickable is enabled.",
  },
  {
    name: "status",
    type: '"error"',
    defaultValue: "undefined",
    description:
      'Displays the step in an error state with an exclamation indicator and "Needs attention" message. This status takes precedence over the current or completed position.',
  },
];

export default function StepperDocumentation() {
  const [activeStep, setActiveStep] = useState(1);

  const clickableSteps = [
    {
      label: "Account",
      description: "Account details",
    },
    {
      label: "Address",
      description: "Delivery information",
    },
    {
      label: "Payment",
      description: "Payment details",
    },
    {
      label: "Confirmation",
      description: "Review your order",
    },
  ];

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Navigation"
        title="Stepper"
        description="Stepper communicates progress through a multi-step process, helping users understand completed stages, their current position, and upcoming steps."
        metadata={["Navigation component", "Progress indicator"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Provide an array of steps. The first step is active by default, and earlier steps are displayed as completed."
      >
        <DocsPreview title="Default stepper">
          <Stepper steps={basicSteps} defaultStep={1} />
        </DocsPreview>

        <DocsCodeBlock
          title="Basic example"
          code={`import { Stepper } from "@infinity/ui";

const steps = [
  {
    label: "Account",
    description: "Create your account",
  },
  {
    label: "Profile",
    description: "Add your personal details",
  },
  {
    label: "Review",
    description: "Review your information",
  },
  {
    label: "Complete",
    description: "Finish registration",
  },
];

export function Example() {
  return <Stepper steps={steps} defaultStep={1} />;
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose between the default, circles, and compact visual styles."
      >
        <DocsPreview title="Available variants">
          <div className="infinity-doc-stepper-group">
            <div className="infinity-doc-example-label">Default</div>
            <Stepper
              steps={basicSteps}
              defaultStep={1}
              variant="default"
            />

            <div className="infinity-doc-example-label">Circles</div>
            <Stepper
              steps={basicSteps}
              defaultStep={1}
              variant="circles"
            />

            <div className="infinity-doc-example-label">Compact</div>
            <Stepper
              steps={basicSteps}
              defaultStep={1}
              variant="compact"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<Stepper steps={steps} variant="default" />
<Stepper steps={steps} variant="circles" />
<Stepper steps={steps} variant="compact" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Colors"
        description="Choose the primary or success color scheme."
      >
        <DocsPreview title="Available colors">
          <div className="infinity-doc-stepper-group">
            <div className="infinity-doc-example-label">Primary</div>
            <Stepper
              steps={basicSteps}
              defaultStep={2}
              color="primary"
            />

            <div className="infinity-doc-example-label">Success</div>
            <Stepper
              steps={basicSteps}
              defaultStep={2}
              color="success"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Color examples"
          code={`<Stepper steps={steps} color="primary" />
<Stepper steps={steps} color="success" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Horizontal and vertical orientation"
        description="Use horizontal orientation for wider layouts and vertical orientation when the steps need more room for descriptions."
      >
        <DocsPreview title="Orientation options">
          <div className="infinity-doc-stepper-group">
            <div className="infinity-doc-example-label">Horizontal</div>
            <Stepper
              steps={basicSteps}
              defaultStep={1}
              orientation="horizontal"
            />

            <div className="infinity-doc-example-label">Vertical</div>
            <div className="infinity-doc-stepper-vertical-demo">
              <Stepper
                steps={basicSteps}
                defaultStep={1}
                orientation="vertical"
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Orientation examples"
          code={`<Stepper steps={steps} orientation="horizontal" />
<Stepper steps={steps} orientation="vertical" />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Step descriptions"
        description="Provide descriptions to add supporting context to each step. Use showDescriptions to hide them."
      >
        <DocsPreview title="With descriptions">
          <Stepper steps={basicSteps} defaultStep={1} />
        </DocsPreview>

        <DocsPreview title="Without descriptions">
          <Stepper
            steps={basicSteps}
            defaultStep={1}
            showDescriptions={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Description visibility"
          code={`<Stepper
  steps={steps}
  showDescriptions
/>

<Stepper
  steps={steps}
  showDescriptions={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Step numbers"
        description="Use showStepNumbers to control whether upcoming and current step indicators display their numeric indexes."
      >
        <DocsPreview title="With step numbers">
          <Stepper steps={basicSteps} defaultStep={1} />
        </DocsPreview>

        <DocsPreview title="Without step numbers">
          <Stepper
            steps={basicSteps}
            defaultStep={1}
            showStepNumbers={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Step number visibility"
          code={`<Stepper
  steps={steps}
  showStepNumbers
/>

<Stepper
  steps={steps}
  showStepNumbers={false}
/>`}
        />

        <div className="infinity-doc-api-note">
          Completed steps still display a check mark, and error steps still
          display an exclamation mark when showStepNumbers is false.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Optional steps"
        description="Mark steps as optional when users can complete the process without performing that stage."
      >
        <DocsPreview title="Optional step">
          <Stepper
            steps={[
              {
                label: "Account",
                description: "Create your account",
              },
              {
                label: "Preferences",
                description: "Customize your experience",
                optional: true,
              },
              {
                label: "Confirmation",
                description: "Finish setup",
              },
            ]}
            defaultStep={1}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Optional step example"
          code={`const steps = [
  {
    label: "Account",
    description: "Create your account",
  },
  {
    label: "Preferences",
    description: "Customize your experience",
    optional: true,
  },
  {
    label: "Confirmation",
    description: "Finish setup",
  },
];

<Stepper steps={steps} defaultStep={1} />`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Error state"
        description='Set a step status to "error" to display an error indicator and a Needs attention message.'
      >
        <DocsPreview title="Step with an error">
          <Stepper
            steps={[
              {
                label: "Account",
                description: "Account created",
              },
              {
                label: "Verification",
                description: "Verify your email address",
                status: "error",
              },
              {
                label: "Complete",
                description: "Finish registration",
              },
            ]}
            defaultStep={2}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Error status example"
          code={`const steps = [
  {
    label: "Account",
    description: "Account created",
  },
  {
    label: "Verification",
    description: "Verify your email address",
    status: "error",
  },
  {
    label: "Complete",
    description: "Finish registration",
  },
];

<Stepper steps={steps} defaultStep={2} />`}
        />

        <div className="infinity-doc-api-note">
          The error status takes precedence over the step's position. A step
          marked with status="error" displays the error indicator even if
          its index is before or equal to the current step.
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Disabled steps"
        description="Mark individual steps as disabled to prevent users from selecting them when clickable navigation is enabled."
      >
        <DocsPreview title="Disabled step">
          <Stepper
            steps={[
              {
                label: "Account",
                description: "Account details",
              },
              {
                label: "Verification",
                description: "Identity verification",
                disabled: true,
              },
              {
                label: "Payment",
                description: "Payment details",
              },
              {
                label: "Complete",
                description: "Finish setup",
              },
            ]}
            defaultStep={0}
            clickable
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled step example"
          code={`const steps = [
  { label: "Account" },
  {
    label: "Verification",
    disabled: true,
  },
  { label: "Payment" },
  { label: "Complete" },
];

<Stepper
  steps={steps}
  clickable
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Clickable steps"
        description="Enable clickable to allow users to select steps directly. The onStepChange callback receives the selected zero-based step index."
      >
        <DocsPreview title="Interactive stepper">
          <div className="infinity-doc-stepper-controlled">
            <div className="infinity-doc-stepper-status">
              Current step: <strong>{activeStep + 1}</strong> of{" "}
              <strong>{clickableSteps.length}</strong>
            </div>

            <Stepper
              steps={clickableSteps}
              currentStep={activeStep}
              clickable
              onStepChange={setActiveStep}
            />

            <div className="infinity-doc-stepper-actions">
              <button
                type="button"
                disabled={activeStep === 0}
                onClick={() =>
                  setActiveStep((current) => Math.max(0, current - 1))
                }
              >
                Previous
              </button>

              <button
                type="button"
                disabled={activeStep === clickableSteps.length - 1}
                onClick={() =>
                  setActiveStep((current) =>
                    Math.min(clickableSteps.length - 1, current + 1)
                  )
                }
              >
                Next
              </button>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Clickable stepper example"
          code={`import { useState } from "react";
import { Stepper } from "@infinity/ui";

export function Example() {
  const [currentStep, setCurrentStep] = useState(0);

  return (
    <Stepper
      steps={steps}
      currentStep={currentStep}
      clickable
      onStepChange={setCurrentStep}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Controlled and uncontrolled usage"
        description="Use defaultStep for internal state management or currentStep to control the active step from a parent component."
      >
        <DocsPreview title="Uncontrolled stepper">
          <Stepper steps={basicSteps} defaultStep={2} />
        </DocsPreview>

        <DocsCodeBlock
          title="Uncontrolled example"
          code={`<Stepper
  steps={steps}
  defaultStep={2}
/>`}
        />

        <DocsCodeBlock
          title="Controlled example"
          code={`const [currentStep, setCurrentStep] = useState(1);

<Stepper
  steps={steps}
  currentStep={currentStep}
  onStepChange={setCurrentStep}
  clickable
/>`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="API reference"
        description="Complete properties supported by Stepper and its step configuration."
      >
        <h3 className="infinity-doc-subheading">Stepper props</h3>
        <DocsPropsTable props={stepperProps} />

        <h3 className="infinity-doc-subheading">StepperStep properties</h3>
        <DocsPropsTable props={stepItemProps} />
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage guidelines"
        description="Use step indicators to make multi-stage processes easier to understand."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Keep the sequence clear</strong>
            <p>
              Arrange steps in the order users are expected to complete
              the process.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use descriptive labels</strong>
            <p>
              Give each step a concise label that communicates its purpose.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Show progress accurately</strong>
            <p>
              Keep the current step synchronized with the actual progress
              of the workflow.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use optional steps appropriately</strong>
            <p>
              Mark a step optional only when users can proceed without
              completing it.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Make errors easy to identify</strong>
            <p>
              Use the error status to highlight stages that need attention.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Enable clicking intentionally</strong>
            <p>
              Use clickable navigation when users are allowed to move
              between stages directly.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}