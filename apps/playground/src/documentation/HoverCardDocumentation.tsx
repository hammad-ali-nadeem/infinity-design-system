
import { useState } from "react";
import { Button, HoverCard } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const hoverCardProps: DocsProp[] = [
  {
    name: "trigger",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Element or content that users hover over or focus.",
  },
  {
    name: "content",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Content displayed inside the hover card.",
  },
  {
    name: "placement",
    type: '"top" | "bottom" | "left" | "right"',
    defaultValue: '"bottom"',
    description: "Preferred position of the hover card relative to its trigger.",
  },
  {
    name: "open",
    type: "boolean",
    defaultValue: "undefined",
    description: "Controls visibility when using controlled mode.",
  },
  {
    name: "defaultOpen",
    type: "boolean",
    defaultValue: "false",
    description: "Initial visibility in uncontrolled mode.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    defaultValue: "undefined",
    description: "Called when the component requests an open-state change.",
  },
  {
    name: "openDelay",
    type: "number",
    defaultValue: "500",
    description: "Delay in milliseconds before opening.",
  },
  {
    name: "closeDelay",
    type: "number",
    defaultValue: "150",
    description: "Delay in milliseconds before closing.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the hover card and prevents it from opening.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: "undefined",
    description: "Accessible label for the content region.",
  },
  {
    name: "contentClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the content panel.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the root wrapper.",
  },
];

function HoverCardDocumentation() {
  const [controlledOpen, setControlledOpen] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Overlay & Floating"
        title="Hover Card"
        description="A contextual floating panel that appears when users hover over or focus on a trigger. Useful for previews, supplementary information, and contextual details."
        metadata={["Overlay", "Interactive", "Accessible"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Hover over the trigger or focus it using the keyboard to reveal additional information."
      >
        <DocsPreview
          title="Basic hover card"
          description="Hover over the trigger and wait for the card to appear."
        >
          <div className="infinity-doc-hover-card-preview">
            <HoverCard
              trigger={<Button>Hover over me</Button>}
              content={
                <div className="infinity-doc-hover-card-content">
                  <strong>Welcome!</strong>
                  <p>
                    This is additional information displayed when
                    you interact with the trigger.
                  </p>
                </div>
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { HoverCard, Button } from "@infinity/ui";

function Example() {
  return (
    <HoverCard
      trigger={<Button>Hover over me</Button>}
      content={
        <div>
          <strong>Welcome!</strong>
          <p>Additional contextual information.</p>
        </div>
      }
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Placement"
        description="Choose where the hover card appears relative to its trigger."
      >
        <DocsPreview
          title="Placement options"
          description="Each example uses a different placement."
        >
          <div className="infinity-doc-hover-card-placement-grid">
            <div>
              <HoverCard
                placement="top"
                trigger={<Button>Top</Button>}
                content={
                  <div className="infinity-doc-hover-card-content">
                    Positioned above the trigger.
                  </div>
                }
              />
            </div>

            <div>
              <HoverCard
                placement="bottom"
                trigger={<Button>Bottom</Button>}
                content={
                  <div className="infinity-doc-hover-card-content">
                    Positioned below the trigger.
                  </div>
                }
              />
            </div>

            <div>
              <HoverCard
                placement="left"
                trigger={<Button>Left</Button>}
                content={
                  <div className="infinity-doc-hover-card-content">
                    Positioned to the left.
                  </div>
                }
              />
            </div>

            <div>
              <HoverCard
                placement="right"
                trigger={<Button>Right</Button>}
                content={
                  <div className="infinity-doc-hover-card-content">
                    Positioned to the right.
                  </div>
                }
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Placement"
          code={`<HoverCard
  placement="top"
  trigger={<Button>Hover me</Button>}
  content={<div>Top content</div>}
/>

<HoverCard
  placement="bottom"
  trigger={<Button>Hover me</Button>}
  content={<div>Bottom content</div>}
/>

<HoverCard
  placement="left"
  trigger={<Button>Hover me</Button>}
  content={<div>Left content</div>}
/>

<HoverCard
  placement="right"
  trigger={<Button>Hover me</Button>}
  content={<div>Right content</div>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Opening and closing delays"
        description="Control how long users must hover or move away before the card opens or closes."
      >
        <DocsPreview
          title="Different opening delays"
          description="Compare immediate, short, and longer opening delays."
        >
          <div className="infinity-doc-hover-card-delay-list">
            <HoverCard
              openDelay={0}
              trigger={<Button>Immediate</Button>}
              content={
                <div className="infinity-doc-hover-card-content">
                  Opens immediately.
                </div>
              }
            />

            <HoverCard
              openDelay={300}
              trigger={<Button>300ms delay</Button>}
              content={
                <div className="infinity-doc-hover-card-content">
                  Opens after 300 milliseconds.
                </div>
              }
            />

            <HoverCard
              openDelay={1000}
              trigger={<Button>1000ms delay</Button>}
              content={
                <div className="infinity-doc-hover-card-content">
                  Opens after one second.
                </div>
              }
            />
          </div>
        </DocsPreview>

        <DocsPreview
          title="Closing delay"
          description="Move the pointer from the trigger into the card. The short delay allows time to reach the content."
        >
          <div className="infinity-doc-hover-card-preview">
            <HoverCard
              openDelay={0}
              closeDelay={600}
              trigger={<Button>Hover and move into card</Button>}
              content={
                <div className="infinity-doc-hover-card-content">
                  <strong>Take your time</strong>
                  <p>
                    You have a short delay before this card closes.
                  </p>
                </div>
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Configure delays"
          code={`<HoverCard
  openDelay={300}
  closeDelay={200}
  trigger={<Button>Hover me</Button>}
  content={<div>Delayed content</div>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Controlled visibility"
        description="Use open and onOpenChange to manage visibility from a parent component."
      >
        <DocsPreview
          title="Controlled hover card"
          description="Use the external button to control visibility."
        >
          <div className="infinity-doc-hover-card-controlled">
            <HoverCard
              open={controlledOpen}
              onOpenChange={setControlledOpen}
              trigger={<Button>Controlled trigger</Button>}
              content={
                <div className="infinity-doc-hover-card-content">
                  Visibility is managed externally.
                </div>
              }
            />

            <Button
              onClick={() => setControlledOpen(!controlledOpen)}
            >
              {controlledOpen ? "Close externally" : "Open externally"}
            </Button>

            <span className="infinity-doc-hover-card-state">
              Current state: {controlledOpen ? "Open" : "Closed"}
            </span>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled visibility"
          code={`import { useState } from "react";
import { HoverCard, Button } from "@infinity/ui";

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <HoverCard
        open={open}
        onOpenChange={setOpen}
        trigger={<Button>Hover me</Button>}
        content={<div>Controlled content</div>}
      />

      <Button onClick={() => setOpen(!open)}>
        Toggle externally
      </Button>
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Default open state"
        description="Use defaultOpen to display the card immediately when it mounts."
      >
        <DocsPreview
          title="Initially open"
          description="This hover card starts in the open state."
        >
          <div className="infinity-doc-hover-card-preview">
            <HoverCard
              defaultOpen
              trigger={<Button>Hover card trigger</Button>}
              content={
                <div className="infinity-doc-hover-card-content">
                  <strong>Initially visible</strong>
                  <p>
                    This card starts open and can close when
                    the pointer leaves or focus moves away.
                  </p>
                </div>
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Default open"
          code={`<HoverCard
  defaultOpen
  trigger={<Button>Hover me</Button>}
  content={<div>Initially visible content</div>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Disabled state"
        description="When disabled, the hover card does not open and its trigger is not keyboard-focusable through the component's wrapper."
      >
        <DocsPreview
          title="Enable or disable"
          description="Toggle the disabled property to see the difference."
        >
          <div className="infinity-doc-hover-card-controlled">
            <HoverCard
              disabled={disabled}
              trigger={<Button>Hover over me</Button>}
              content={
                <div className="infinity-doc-hover-card-content">
                  This content is hidden while disabled.
                </div>
              }
            />

            <Button
              onClick={() => setDisabled(!disabled)}
            >
              {disabled ? "Enable hover card" : "Disable hover card"}
            </Button>

            <span className="infinity-doc-hover-card-state">
              Status: {disabled ? "Disabled" : "Enabled"}
            </span>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled"
          code={`<HoverCard
  disabled
  trigger={<Button>Hover me</Button>}
  content={<div>Additional information</div>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Accessible labeling"
        description="Use ariaLabel to provide an accessible name for the content region."
      >
        <DocsPreview
          title="Accessible content region"
          description="The card content is rendered as a region with an accessible label."
        >
          <div className="infinity-doc-hover-card-preview">
            <HoverCard
              ariaLabel="Product information"
              trigger={<Button>Product details</Button>}
              content={
                <div className="infinity-doc-hover-card-content">
                  <strong>Product information</strong>
                  <p>
                    View supplementary details about this product.
                  </p>
                </div>
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Accessible label"
          code={`<HoverCard
  ariaLabel="Product information"
  trigger={<Button>Product details</Button>}
  content={
    <div>
      <strong>Product information</strong>
      <p>Additional product details.</p>
    </div>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Rich content"
        description="The content property accepts ReactNode, so you can display custom layouts and supplementary information."
      >
        <DocsPreview
          title="Profile preview"
          description="A hover card can display more than simple text."
        >
          <div className="infinity-doc-hover-card-preview">
            <HoverCard
              openDelay={200}
              trigger={<Button>Hover for profile</Button>}
              content={
                <div className="infinity-doc-hover-card-profile">
                  <div className="infinity-doc-hover-card-avatar">
                    JD
                  </div>

                  <div>
                    <strong>Jane Doe</strong>
                    <span>Product Designer</span>
                    <p>
                      Designs thoughtful digital experiences
                      and accessible interfaces.
                    </p>
                  </div>
                </div>
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Rich content"
          code={`<HoverCard
  trigger={<Button>Hover for profile</Button>}
  content={
    <div>
      <strong>Jane Doe</strong>
      <span>Product Designer</span>
      <p>Designs thoughtful digital experiences.</p>
    </div>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="API Reference"
        description="Complete list of supported HoverCard properties."
      >
        <DocsPropsTable props={hoverCardProps} />

        <div className="infinity-doc-api-note">
          HoverCard also accepts standard HTML div attributes.
          Its trigger and content are separate ReactNode properties.
          The content remains mounted only while the card is open
          and the component is not disabled.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Usage guidelines"
        description="Recommendations for using hover cards effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Keep information contextual</strong>
            <p>
              Use hover cards for supplementary details related
              to the trigger rather than essential instructions.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide reasonable delays</strong>
            <p>
              Avoid excessively long opening delays and allow
              enough time for users to move into the content.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Support keyboard users</strong>
            <p>
              The component opens on focus as well as pointer hover.
              Ensure the trigger content is suitable for keyboard use.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Do not hide essential actions</strong>
            <p>
              Important functionality should remain accessible
              without requiring users to discover a hover interaction.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use disabled appropriately</strong>
            <p>
              Disable the component when contextual information
              should not be displayed or interacted with.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default HoverCardDocumentation;
