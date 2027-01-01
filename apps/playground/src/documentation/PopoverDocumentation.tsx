import { useState } from "react";
import { Button, Popover } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const popoverProps: DocsProp[] = [
  {
    name: "trigger",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Content displayed as the interactive popover trigger.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Content rendered inside the popover dialog.",
  },
  {
    name: "open",
    type: "boolean",
    defaultValue: "undefined",
    description: "Controls whether the popover is open. Enables controlled mode.",
  },
  {
    name: "defaultOpen",
    type: "boolean",
    defaultValue: "false",
    description: "Initial open state when using uncontrolled mode.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    defaultValue: "undefined",
    description: "Called whenever the popover requests an open-state change.",
  },
  {
    name: "placement",
    type: '"top" | "bottom" | "left" | "right"',
    defaultValue: '"bottom"',
    description: "Preferred position of the popover relative to its trigger.",
  },
  {
    name: "align",
    type: '"start" | "center" | "end"',
    defaultValue: '"center"',
    description: "Alignment of the popover relative to its trigger.",
  },
  {
    name: "offset",
    type: "number",
    defaultValue: "8",
    description: "Distance in pixels between the trigger and popover.",
  },
  {
    name: "closeOnOutsideClick",
    type: "boolean",
    defaultValue: "true",
    description: "Closes the popover when the user clicks outside it.",
  },
  {
    name: "closeOnEscape",
    type: "boolean",
    defaultValue: "true",
    description: "Closes the popover when the Escape key is pressed.",
  },
  {
    name: "matchTriggerWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Makes the popover content match the trigger width.",
  },
  {
    name: "showArrow",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a decorative arrow on the popover.",
  },
  {
    name: "triggerClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the trigger wrapper.",
  },
  {
    name: "contentClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the popover content.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the root wrapper.",
  },
];

function PopoverDocumentation() {
  const [controlledOpen, setControlledOpen] = useState(false);
  const [outsideClickOpen, setOutsideClickOpen] = useState(false);
  const [escapeOpen, setEscapeOpen] = useState(false);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Overlay & Floating"
        title="Popover"
        description="A floating content panel anchored to a trigger element. Supports flexible positioning, controlled visibility, automatic placement adjustment, and dismissal interactions."
        metadata={["Overlay", "Interactive", "Portal"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="A popover displays contextual content when its trigger is activated. Click the trigger to open or close the panel."
      >
        <DocsPreview
          title="Basic popover"
          description="Click the trigger to display the popover content."
        >
          <div className="infinity-doc-popover-preview">
            <Popover
              trigger={<Button>Open popover</Button>}
            >
              <div className="infinity-doc-popover-content">
                <strong>Popover content</strong>
                <p>
                  This panel can contain text, actions, forms, or other
                  interactive content.
                </p>
              </div>
            </Popover>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Popover, Button } from "@infinity/ui";

function Example() {
  return (
    <Popover
      trigger={<Button>Open popover</Button>}
    >
      <div>
        <strong>Popover content</strong>
        <p>This is the popover content.</p>
      </div>
    </Popover>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Placement"
        description="Choose the preferred side of the trigger. If there is insufficient room, the popover attempts to use the opposite side when enough space is available."
      >
        <DocsPreview
          title="Placement options"
          description="Each trigger demonstrates a different preferred placement."
        >
          <div className="infinity-doc-popover-placement-grid">
            <div>
              <Popover
                placement="top"
                trigger={<Button>Top</Button>}
              >
                <div className="infinity-doc-popover-content">
                  Popover positioned above the trigger.
                </div>
              </Popover>
            </div>

            <div>
              <Popover
                placement="bottom"
                trigger={<Button>Bottom</Button>}
              >
                <div className="infinity-doc-popover-content">
                  Popover positioned below the trigger.
                </div>
              </Popover>
            </div>

            <div>
              <Popover
                placement="left"
                trigger={<Button>Left</Button>}
              >
                <div className="infinity-doc-popover-content">
                  Popover positioned to the left.
                </div>
              </Popover>
            </div>

            <div>
              <Popover
                placement="right"
                trigger={<Button>Right</Button>}
              >
                <div className="infinity-doc-popover-content">
                  Popover positioned to the right.
                </div>
              </Popover>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Placement"
          code={`<Popover
  placement="top"
  trigger={<Button>Top</Button>}
>
  <div>Popover content</div>
</Popover>

<Popover
  placement="bottom"
  trigger={<Button>Bottom</Button>}
>
  <div>Popover content</div>
</Popover>

<Popover
  placement="left"
  trigger={<Button>Left</Button>}
>
  <div>Popover content</div>
</Popover>

<Popover
  placement="right"
  trigger={<Button>Right</Button>}
>
  <div>Popover content</div>
</Popover>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Alignment"
        description="Align the popover to the start, center, or end of its trigger. Alignment is applied along the relevant axis for the selected placement."
      >
        <DocsPreview
          title="Alignment options"
          description="Try each alignment to see how the panel is positioned."
        >
          <div className="infinity-doc-popover-alignment">
            {(["start", "center", "end"] as const).map((align) => (
              <Popover
                key={align}
                placement="bottom"
                align={align}
                trigger={<Button>{align}</Button>}
              >
                <div className="infinity-doc-popover-content">
                  Alignment: <strong>{align}</strong>
                </div>
              </Popover>
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Alignment"
          code={`<Popover
  placement="bottom"
  align="start"
  trigger={<Button>Start</Button>}
>
  <div>Start aligned content</div>
</Popover>

<Popover
  placement="bottom"
  align="center"
  trigger={<Button>Center</Button>}
>
  <div>Center aligned content</div>
</Popover>

<Popover
  placement="bottom"
  align="end"
  trigger={<Button>End</Button>}
>
  <div>End aligned content</div>
</Popover>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Arrow and offset"
        description="Optionally display a decorative arrow and customize the distance between the trigger and the popover."
      >
        <DocsPreview
          title="Arrow visibility"
          description="The arrow is hidden by default."
        >
          <div className="infinity-doc-popover-options">
            <Popover
              showArrow={false}
              trigger={<Button>Without arrow</Button>}
            >
              <div className="infinity-doc-popover-content">
                Arrow is disabled.
              </div>
            </Popover>

            <Popover
              showArrow
              trigger={<Button>With arrow</Button>}
            >
              <div className="infinity-doc-popover-content">
                Arrow is enabled.
              </div>
            </Popover>
          </div>
        </DocsPreview>

        <DocsPreview
          title="Custom offset"
          description="The offset value is measured in pixels."
        >
          <div className="infinity-doc-popover-options">
            <Popover
              offset={4}
              trigger={<Button>4px offset</Button>}
            >
              <div className="infinity-doc-popover-content">
                Small gap between trigger and panel.
              </div>
            </Popover>

            <Popover
              offset={20}
              trigger={<Button>20px offset</Button>}
            >
              <div className="infinity-doc-popover-content">
                Larger gap between trigger and panel.
              </div>
            </Popover>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Arrow and offset"
          code={`<Popover
  showArrow
  offset={12}
  trigger={<Button>Open popover</Button>}
>
  <div>Popover content</div>
</Popover>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Match trigger width"
        description="Use matchTriggerWidth when the popover should have the same width as its trigger."
      >
        <DocsPreview
          title="Trigger width matching"
          description="Compare the default content width with a width-matched popover."
        >
          <div className="infinity-doc-popover-width-list">
            <Popover
              trigger={
                <Button>
                  Default content width
                </Button>
              }
            >
              <div className="infinity-doc-popover-content">
                This panel uses its content width.
              </div>
            </Popover>

            <Popover
              matchTriggerWidth
              trigger={
                <Button>
                  Match trigger width
                </Button>
              }
            >
              <div className="infinity-doc-popover-content">
                This panel matches the trigger width.
              </div>
            </Popover>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Match trigger width"
          code={`<Popover
  matchTriggerWidth
  trigger={<Button>Open popover</Button>}
>
  <div>
    This popover matches the trigger width.
  </div>
</Popover>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Controlled visibility"
        description="Use open and onOpenChange when the parent component needs to control the popover's visibility."
      >
        <DocsPreview
          title="Controlled popover"
          description="Use the external button to control the popover state."
        >
          <div className="infinity-doc-popover-controlled">
            <Popover
              open={controlledOpen}
              onOpenChange={setControlledOpen}
              trigger={<Button>Toggle popover</Button>}
            >
              <div className="infinity-doc-popover-content">
                <strong>Controlled popover</strong>
                <p>
                  The parent component manages this open state.
                </p>
              </div>
            </Popover>

            <Button
              onClick={() => setControlledOpen(!controlledOpen)}
            >
              {controlledOpen ? "Close externally" : "Open externally"}
            </Button>

            <span className="infinity-doc-popover-state">
              Current state: {controlledOpen ? "Open" : "Closed"}
            </span>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled visibility"
          code={`import { useState } from "react";
import { Popover, Button } from "@infinity/ui";

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Popover
        open={open}
        onOpenChange={setOpen}
        trigger={<Button>Toggle popover</Button>}
      >
        <div>Controlled content</div>
      </Popover>

      <Button onClick={() => setOpen(!open)}>
        Toggle externally
      </Button>
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Default open state"
        description="Use defaultOpen to show the popover when it is first mounted. The popover remains uncontrolled unless the open prop is provided."
      >
        <DocsPreview
          title="Initially open"
          description="This popover starts open. You can close it using its trigger or by clicking outside."
        >
          <div className="infinity-doc-popover-preview">
            <Popover
              defaultOpen
              trigger={<Button>Toggle popover</Button>}
            >
              <div className="infinity-doc-popover-content">
                <strong>Initially open</strong>
                <p>This popover starts in the open state.</p>
              </div>
            </Popover>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Default open"
          code={`<Popover
  defaultOpen
  trigger={<Button>Toggle popover</Button>}
>
  <div>This popover starts open.</div>
</Popover>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Dismissal behavior"
        description="By default, clicking outside the popover or pressing Escape closes it. These behaviors can be configured independently."
      >
        <DocsPreview
          title="Outside click"
          description="Click the trigger, then click elsewhere on the page to dismiss the popover."
        >
          <div className="infinity-doc-popover-preview">
            <Popover
              open={outsideClickOpen}
              onOpenChange={setOutsideClickOpen}
              closeOnOutsideClick
              trigger={<Button>Open and click outside</Button>}
            >
              <div className="infinity-doc-popover-content">
                Click outside this panel to close it.
              </div>
            </Popover>
          </div>
        </DocsPreview>

        <DocsPreview
          title="Escape key"
          description="Open the popover and press Escape to close it."
        >
          <div className="infinity-doc-popover-preview">
            <Popover
              open={escapeOpen}
              onOpenChange={setEscapeOpen}
              closeOnEscape
              trigger={<Button>Open and press Escape</Button>}
            >
              <div className="infinity-doc-popover-content">
                Press Escape to close this panel.
              </div>
            </Popover>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Configure dismissal"
          code={`<Popover
  closeOnOutsideClick={false}
  closeOnEscape={true}
  trigger={<Button>Open popover</Button>}
>
  <div>Popover content</div>
</Popover>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Rich content"
        description="Popover content accepts ReactNode, allowing you to render custom layouts and interactive elements."
      >
        <DocsPreview
          title="Custom content"
          description="Combine text and actions inside the popover."
        >
          <div className="infinity-doc-popover-preview">
            <Popover
              placement="bottom"
              align="center"
              trigger={<Button>Account options</Button>}
            >
              <div className="infinity-doc-popover-rich-content">
                <strong>Account settings</strong>
                <p>
                  Manage your account preferences and profile details.
                </p>
                <div className="infinity-doc-popover-rich-actions">
                  <Button size="sm">View profile</Button>
                </div>
              </div>
            </Popover>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Rich content"
          code={`<Popover
  trigger={<Button>Account options</Button>}
>
  <div>
    <strong>Account settings</strong>
    <p>Manage your account preferences.</p>
    <Button size="sm">View profile</Button>
  </div>
</Popover>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="API Reference"
        description="Complete list of supported Popover properties."
      >
        <DocsPropsTable props={popoverProps} />

        <div className="infinity-doc-api-note">
          Popover also accepts standard HTML div attributes. The trigger is
          rendered as a keyboard-focusable button-like wrapper, and the
          popover content is rendered in a portal attached to the document
          body.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage guidelines"
        description="Recommendations for using popovers accessibly and consistently."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use clear triggers</strong>
            <p>
              Make it obvious which element opens the popover and what
              information or actions it contains.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep content focused</strong>
            <p>
              Use popovers for related contextual content rather than
              presenting an entire page of information.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Support keyboard interaction</strong>
            <p>
              The trigger supports Enter and Space to toggle the popover,
              Arrow Down to open it, and Escape to close it.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose placement carefully</strong>
            <p>
              Set a preferred placement and let the component adjust to
              the opposite side when the preferred side does not have
              enough space.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use controlled state when needed</strong>
            <p>
              Use the open and onOpenChange properties when another
              component needs to manage the popover visibility.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default PopoverDocumentation;