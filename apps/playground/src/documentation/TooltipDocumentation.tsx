
import { useState } from "react";
import { Button, Tooltip } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const tooltipProps: DocsProp[] = [
  {
    name: "content",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Content displayed inside the tooltip.",
  },
  {
    name: "children",
    type: "ReactElement",
    defaultValue: "Required",
    description: "A single React element that triggers the tooltip on hover or focus.",
  },
  {
    name: "placement",
    type: '"top" | "bottom" | "left" | "right"',
    defaultValue: '"top"',
    description: "Controls the tooltip placement relative to its trigger.",
  },
  {
    name: "delay",
    type: "number",
    defaultValue: "400",
    description: "Delay in milliseconds before the tooltip opens. Values less than or equal to zero open immediately.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables tooltip display.",
  },
  {
    name: "showArrow",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether the tooltip arrow is displayed.",
  },
  {
    name: "open",
    type: "boolean",
    defaultValue: "undefined",
    description: "Controls tooltip visibility when supplied. Enables controlled mode.",
  },
  {
    name: "defaultOpen",
    type: "boolean",
    defaultValue: "false",
    description: "Sets the initial visibility in uncontrolled mode.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    defaultValue: "undefined",
    description: "Callback invoked when the tooltip requests a visibility change.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS classes for the tooltip wrapper.",
  },
];

export default function TooltipDocumentation() {
  const [controlledOpen, setControlledOpen] = useState(false);

  return (
    <div className="infinity-documentation-page">
      <DocsPageHeader
        category="Overlay and Floating"
        title="Tooltip"
        description="Tooltip displays contextual information when users hover over or focus an element. It helps explain controls and provide additional information without occupying permanent interface space."
        metadata={["Overlay", "Floating content", "Accessibility"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Wrap a single React element with Tooltip and provide the content you want to display."
      >
        <DocsPreview
          title="Basic tooltip"
          description="Hover over or focus the button to display its tooltip."
        >
          <div className="infinity-doc-tooltip-preview">
            <Tooltip content="This is a helpful tooltip.">
              <Button variant="primary">Hover or focus me</Button>
            </Tooltip>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Tooltip, Button } from "@infinity/ui";

function Example() {
  return (
    <Tooltip content="This is a helpful tooltip.">
      <Button variant="primary">
        Hover or focus me
      </Button>
    </Tooltip>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Placement"
        description="Choose where the tooltip appears relative to its trigger element."
      >
        <DocsPreview
          title="Available placements"
          description="Tooltip supports top, bottom, left, and right placements."
        >
          <div className="infinity-doc-tooltip-placement-grid">
            <div>
              <Tooltip content="Tooltip positioned at the top" placement="top">
                <Button variant="secondary">Top</Button>
              </Tooltip>
            </div>

            <div>
              <Tooltip content="Tooltip positioned at the bottom" placement="bottom">
                <Button variant="secondary">Bottom</Button>
              </Tooltip>
            </div>

            <div>
              <Tooltip content="Tooltip positioned on the left" placement="left">
                <Button variant="secondary">Left</Button>
              </Tooltip>
            </div>

            <div>
              <Tooltip content="Tooltip positioned on the right" placement="right">
                <Button variant="secondary">Right</Button>
              </Tooltip>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Placement examples"
          code={`<Tooltip content="Top tooltip" placement="top">
  <Button>Top</Button>
</Tooltip>

<Tooltip content="Bottom tooltip" placement="bottom">
  <Button>Bottom</Button>
</Tooltip>

<Tooltip content="Left tooltip" placement="left">
  <Button>Left</Button>
</Tooltip>

<Tooltip content="Right tooltip" placement="right">
  <Button>Right</Button>
</Tooltip>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Arrow visibility"
        description="The tooltip arrow is enabled by default and can be hidden using showArrow."
      >
        <DocsPreview
          title="With and without arrow"
          description="Compare the default arrow with a tooltip that has no arrow."
        >
          <div className="infinity-doc-tooltip-preview infinity-doc-tooltip-arrow-row">
            <Tooltip content="Tooltip with arrow" showArrow>
              <Button variant="secondary">With arrow</Button>
            </Tooltip>

            <Tooltip content="Tooltip without arrow" showArrow={false}>
              <Button variant="secondary">Without arrow</Button>
            </Tooltip>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Arrow configuration"
          code={`<Tooltip content="Tooltip with arrow" showArrow>
  <Button>With arrow</Button>
</Tooltip>

<Tooltip content="Tooltip without arrow" showArrow={false}>
  <Button>Without arrow</Button>
</Tooltip>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Opening delay"
        description="Control how long users must hover over or focus the trigger before the tooltip opens."
      >
        <DocsPreview
          title="Different delay values"
          description="Hover over each button to experience its opening delay."
        >
          <div className="infinity-doc-tooltip-delay-list">
            <Tooltip content="Opens immediately" delay={0}>
              <Button variant="secondary">No delay (0ms)</Button>
            </Tooltip>

            <Tooltip content="Opens after 400 milliseconds" delay={400}>
              <Button variant="secondary">Default delay (400ms)</Button>
            </Tooltip>

            <Tooltip content="Opens after one second" delay={1000}>
              <Button variant="secondary">Long delay (1000ms)</Button>
            </Tooltip>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Delay configuration"
          code={`<Tooltip content="Immediate tooltip" delay={0}>
  <Button>Immediate</Button>
</Tooltip>

<Tooltip content="Delayed tooltip" delay={400}>
  <Button>Default delay</Button>
</Tooltip>

<Tooltip content="Long delay tooltip" delay={1000}>
  <Button>Long delay</Button>
</Tooltip>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Disabled tooltip"
        description="Set disabled to prevent the tooltip from appearing. The trigger element remains rendered normally."
      >
        <DocsPreview
          title="Disabled state"
          description="Hover or focus the button. No tooltip will appear."
        >
          <div className="infinity-doc-tooltip-preview">
            <Tooltip content="You should not see this message" disabled>
              <Button variant="secondary">Disabled tooltip</Button>
            </Tooltip>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disable tooltip"
          code={`<Tooltip
  content="This tooltip is disabled"
  disabled
>
  <Button>Disabled tooltip</Button>
</Tooltip>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Controlled visibility"
        description="Use open and onOpenChange to control tooltip visibility from the parent component."
      >
        <DocsPreview
          title="Controlled tooltip"
          description="Use the button to control whether the tooltip is open. Hovering or focusing the trigger also requests visibility changes."
        >
          <div className="infinity-doc-tooltip-controlled">
            <Button
              variant="primary"
              onClick={() => setControlledOpen((current) => !current)}
            >
              {controlledOpen ? "Close tooltip" : "Open tooltip"}
            </Button>

            <Tooltip
              content="This tooltip is controlled by React state."
              open={controlledOpen}
              onOpenChange={setControlledOpen}
              delay={0}
            >
              <Button variant="secondary">Controlled trigger</Button>
            </Tooltip>

            <span className="infinity-doc-tooltip-state">
              State: {controlledOpen ? "Open" : "Closed"}
            </span>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled example"
          code={`import { useState } from "react";
import { Tooltip, Button } from "@infinity/ui";

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen((value) => !value)}>
        Toggle tooltip
      </Button>

      <Tooltip
        content="Controlled tooltip"
        open={open}
        onOpenChange={setOpen}
      >
        <Button>Tooltip trigger</Button>
      </Tooltip>
    </>
  );
}`}
        />

        <div className="infinity-doc-api-note">
          In controlled mode, the open property determines visibility. onOpenChange reports requested changes, so the parent must update open to reflect them.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Default open state"
        description="Use defaultOpen to make an uncontrolled tooltip initially visible."
      >
        <DocsPreview
          title="Initially visible tooltip"
          description="This tooltip starts open and can be closed by moving the pointer away or blurring its trigger."
        >
          <div className="infinity-doc-tooltip-preview">
            <Tooltip
              content="This tooltip starts open."
              defaultOpen
              delay={0}
            >
              <Button variant="secondary">Initially open</Button>
            </Tooltip>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Default open example"
          code={`<Tooltip
  content="This tooltip starts open."
  defaultOpen
>
  <Button>Initially open</Button>
</Tooltip>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Rich tooltip content"
        description="The content property accepts ReactNode, allowing text and custom React elements."
      >
        <DocsPreview
          title="Custom content"
          description="Use structured content when a simple text description is not sufficient."
        >
          <div className="infinity-doc-tooltip-preview">
            <Tooltip
              content={
                <div className="infinity-doc-tooltip-rich-content">
                  <strong>Account information</strong>
                  <span>Manage your profile and account preferences.</span>
                </div>
              }
            >
              <Button variant="secondary">Account details</Button>
            </Tooltip>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Rich content example"
          code={`<Tooltip
  content={
    <div>
      <strong>Account information</strong>
      <p>
        Manage your profile and account preferences.
      </p>
    </div>
  }
>
  <Button>Account details</Button>
</Tooltip>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="API Reference"
        description="All available Tooltip properties."
      >
        <DocsPropsTable props={tooltipProps} />

        <div className="infinity-doc-api-note">
          Tooltip also accepts standard HTML span attributes through HTMLAttributes<code>HTMLAttributes&lt;HTMLSpanElement&gt;</code>. Its child must be a single React element so the component can attach hover, focus, blur, and accessibility handlers.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Usage Guidelines"
        description="Recommendations for using tooltips effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Keep content concise</strong>
            <p>Use short descriptions that help users understand a control or interface element.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use meaningful placement</strong>
            <p>Choose a placement that keeps the tooltip close to its trigger and avoids obscuring important content.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Support keyboard users</strong>
            <p>Use focusable trigger elements so users can reveal tooltip information without a mouse.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Do not rely on tooltips for essential information</strong>
            <p>Important instructions and required information should remain visible or available through another accessible interaction.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
