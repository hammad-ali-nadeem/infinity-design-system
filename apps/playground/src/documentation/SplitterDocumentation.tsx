
import { useState } from "react";
import { Splitter } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const splitterProps: DocsProp[] = [
  {
    name: "orientation",
    type: '"horizontal" | "vertical"',
    defaultValue: '"horizontal"',
    description:
      "Controls the panel arrangement and the direction in which the divider moves.",
  },
  {
    name: "defaultSize",
    type: "number",
    defaultValue: "50",
    description:
      "Initial percentage allocated to the first panel in uncontrolled mode.",
  },
  {
    name: "size",
    type: "number",
    defaultValue: "undefined",
    description:
      "Controlled percentage allocated to the first panel. When provided, the parent controls the size.",
  },
  {
    name: "minSize",
    type: "number",
    defaultValue: "10",
    description: "Minimum percentage allowed for the first panel.",
  },
  {
    name: "maxSize",
    type: "number",
    defaultValue: "90",
    description: "Maximum percentage allowed for the first panel.",
  },
  {
    name: "step",
    type: "number",
    defaultValue: "5",
    description:
      "Percentage increment or decrement when using the keyboard arrow keys.",
  },
  {
    name: "dividerSize",
    type: "number",
    defaultValue: "8",
    description: "Divider size in pixels.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables pointer and keyboard resizing.",
  },
  {
    name: "onSizeChange",
    type: "(size: number) => void",
    defaultValue: "undefined",
    description:
      "Callback invoked when the first panel size changes. Receives its percentage value.",
  },
  {
    name: "firstPanel",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Content rendered in the first panel.",
  },
  {
    name: "secondPanel",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Content rendered in the second panel.",
  },
  {
    name: "firstPanelClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the first panel.",
  },
  {
    name: "secondPanelClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the second panel.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the root splitter.",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "undefined",
    description: "Additional inline styles applied to the root splitter.",
  },
];

const basicCode = `import { Splitter } from "@infinity/ui";

export function BasicSplitter() {
  return (
    <Splitter
      firstPanel={<div>First panel</div>}
      secondPanel={<div>Second panel</div>}
    />
  );
}`;

const orientationCode = `import { Splitter } from "@infinity/ui";

export function SplitterOrientations() {
  return (
    <>
      <Splitter
        orientation="horizontal"
        firstPanel={<div>Left panel</div>}
        secondPanel={<div>Right panel</div>}
      />

      <Splitter
        orientation="vertical"
        firstPanel={<div>Top panel</div>}
        secondPanel={<div>Bottom panel</div>}
      />
    </>
  );
}`;

const defaultSizeCode = `import { Splitter } from "@infinity/ui";

export function SplitterDefaultSize() {
  return (
    <Splitter
      defaultSize={65}
      firstPanel={<div>Main content</div>}
      secondPanel={<div>Sidebar</div>}
    />
  );
}`;

const controlledCode = `import { useState } from "react";
import { Splitter } from "@infinity/ui";

export function ControlledSplitter() {
  const [size, setSize] = useState(60);

  return (
    <Splitter
      size={size}
      onSizeChange={setSize}
      firstPanel={<div>Main content</div>}
      secondPanel={<div>Sidebar</div>}
    />
  );
}`;

const limitsCode = `import { Splitter } from "@infinity/ui";

export function SplitterLimits() {
  return (
    <Splitter
      defaultSize={40}
      minSize={25}
      maxSize={75}
      step={5}
      firstPanel={<div>First panel</div>}
      secondPanel={<div>Second panel</div>}
    />
  );
}`;

const disabledCode = `import { Splitter } from "@infinity/ui";

export function DisabledSplitter() {
  return (
    <Splitter
      defaultSize={50}
      disabled
      firstPanel={<div>First panel</div>}
      secondPanel={<div>Second panel</div>}
    />
  );
}`;

const dividerCode = `import { Splitter } from "@infinity/ui";

export function CustomDividerSize() {
  return (
    <Splitter
      dividerSize={12}
      firstPanel={<div>First panel</div>}
      secondPanel={<div>Second panel</div>}
    />
  );
}`;

function PanelContent({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="infinity-doc-splitter-panel-content">
      <strong>{title}</strong>
      <span>{description}</span>
    </div>
  );
}

export default function SplitterDocumentation() {
  const [controlledSize, setControlledSize] = useState(60);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Layout"
        title="Splitter"
        description="Create resizable two-panel layouts with pointer and keyboard interaction, configurable size limits, and controlled or uncontrolled sizing."
        metadata={["Interactive layout primitive"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Splitter divides an available area into two panels separated by a draggable divider."
      >
        <DocsPreview
          title="Resizable panels"
          description="Drag the divider to resize the two panels."
        >
          <div className="infinity-doc-splitter-preview">
            <Splitter
              firstPanel={
                <PanelContent
                  title="First panel"
                  description="Main content area"
                />
              }
              secondPanel={
                <PanelContent
                  title="Second panel"
                  description="Secondary content"
                />
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Basic implementation" code={basicCode} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Orientation"
        description="Choose horizontal or vertical orientation depending on how the panels should be arranged."
      >
        <DocsPreview
          title="Horizontal orientation"
          description="Panels are arranged side by side. The divider moves horizontally."
        >
          <div className="infinity-doc-splitter-preview">
            <Splitter
              orientation="horizontal"
              firstPanel={
                <PanelContent
                  title="Left panel"
                  description="First panel"
                />
              }
              secondPanel={
                <PanelContent
                  title="Right panel"
                  description="Second panel"
                />
              }
            />
          </div>
        </DocsPreview>

        <DocsPreview
          title="Vertical orientation"
          description="Panels are arranged one above the other. The divider moves vertically."
        >
          <div className="infinity-doc-splitter-vertical-preview">
            <Splitter
              orientation="vertical"
              firstPanel={
                <PanelContent
                  title="Top panel"
                  description="First panel"
                />
              }
              secondPanel={
                <PanelContent
                  title="Bottom panel"
                  description="Second panel"
                />
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Orientation usage" code={orientationCode} />
      </DocsSection>

      <DocsSection
        number="03"
        title="Initial Size"
        description="Use defaultSize to define the initial percentage allocated to the first panel."
      >
        <DocsPreview
          title="65% / 35% layout"
          description="The first panel starts at 65% and the second panel receives the remaining space."
        >
          <div className="infinity-doc-splitter-preview">
            <Splitter
              defaultSize={65}
              firstPanel={
                <PanelContent
                  title="65%"
                  description="First panel"
                />
              }
              secondPanel={
                <PanelContent
                  title="35%"
                  description="Second panel"
                />
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Initial size" code={defaultSizeCode} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Controlled Size"
        description="Use size and onSizeChange when the parent component needs to manage the panel size."
      >
        <DocsPreview
          title="Controlled splitter"
          description="The current size is managed through React state."
        >
          <div className="infinity-doc-splitter-preview">
            <Splitter
              size={controlledSize}
              onSizeChange={setControlledSize}
              firstPanel={
                <PanelContent
                  title={`${controlledSize}%`}
                  description="First panel"
                />
              }
              secondPanel={
                <PanelContent
                  title={`${100 - controlledSize}%`}
                  description="Second panel"
                />
              }
            />
          </div>

          <div className="infinity-doc-splitter-size-display">
            <span>First panel: {controlledSize}%</span>
            <span>Second panel: {100 - controlledSize}%</span>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Controlled implementation" code={controlledCode} />
      </DocsSection>

      <DocsSection
        number="05"
        title="Size Constraints"
        description="Set minimum and maximum limits to prevent either panel from becoming too small or too large."
      >
        <DocsPreview
          title="Restricted resizing"
          description="The first panel is constrained between 25% and 75%. Try dragging the divider beyond those limits."
        >
          <div className="infinity-doc-splitter-preview">
            <Splitter
              defaultSize={40}
              minSize={25}
              maxSize={75}
              step={5}
              firstPanel={
                <PanelContent
                  title="First panel"
                  description="Minimum 25%"
                />
              }
              secondPanel={
                <PanelContent
                  title="Second panel"
                  description="Maximum first-panel size 75%"
                />
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Size constraints" code={limitsCode} />
      </DocsSection>

      <DocsSection
        number="06"
        title="Divider Size"
        description="Adjust the divider thickness using dividerSize. Its value is specified in pixels."
      >
        <DocsPreview
          title="Custom divider size"
          description="This example uses a 12px divider."
        >
          <div className="infinity-doc-splitter-preview">
            <Splitter
              dividerSize={12}
              firstPanel={
                <PanelContent
                  title="First panel"
                  description="Main area"
                />
              }
              secondPanel={
                <PanelContent
                  title="Second panel"
                  description="Secondary area"
                />
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Divider size" code={dividerCode} />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled State"
        description="Set disabled to prevent users from resizing the panels."
      >
        <DocsPreview
          title="Disabled splitter"
          description="The divider cannot be dragged or adjusted with the keyboard."
        >
          <div className="infinity-doc-splitter-preview">
            <Splitter
              disabled
              firstPanel={
                <PanelContent
                  title="First panel"
                  description="Resizing disabled"
                />
              }
              secondPanel={
                <PanelContent
                  title="Second panel"
                  description="Resizing disabled"
                />
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Disabled state" code={disabledCode} />
      </DocsSection>

      <DocsSection
        number="08"
        title="Keyboard Accessibility"
        description="The divider supports keyboard resizing when it is focused."
      >
        <div className="infinity-doc-guidelines">
          <div>
            <strong>Horizontal orientation</strong>
            <p>
              Use Arrow Left and Arrow Right to decrease or increase the
              first panel size.
            </p>
          </div>

          <div>
            <strong>Vertical orientation</strong>
            <p>
              Use Arrow Up and Arrow Down to decrease or increase the first
              panel size.
            </p>
          </div>

          <div>
            <strong>Home and End</strong>
            <p>
              Press Home to move to the minimum size and End to move to the
              maximum size.
            </p>
          </div>

          <div>
            <strong>Step</strong>
            <p>
              The step property controls the percentage change for each
              arrow-key interaction.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Panel Customization"
        description="Use the panel class-name properties to apply additional styles to either panel."
      >
        <DocsCodeBlock
          title="Panel-specific classes"
          code={`import { Splitter } from "@infinity/ui";

export function CustomPanels() {
  return (
    <Splitter
      firstPanelClassName="main-panel"
      secondPanelClassName="sidebar-panel"
      firstPanel={<div>Main content</div>}
      secondPanel={<div>Sidebar content</div>}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="API Reference"
        description="Available properties, default values, and behavior."
      >
        <DocsPropsTable
          props={splitterProps}
          note="Splitter also accepts standard HTML div attributes and forwards its ref to the root div. The size and defaultSize values represent percentages, not pixels."
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage Guidelines"
        description="Recommendations for creating practical and accessible resizable layouts."
      >
        <div className="infinity-doc-guidelines">
          <div>
            <strong>Use sensible size limits</strong>
            <p>
              Set minSize and maxSize to preserve enough space for both
              panels.
            </p>
          </div>

          <div>
            <strong>Use controlled sizing when necessary</strong>
            <p>
              Use size and onSizeChange when another part of your interface
              needs to read or manage the current panel size.
            </p>
          </div>

          <div>
            <strong>Keep panel content responsive</strong>
            <p>
              Make sure the content inside each panel can adapt to the
              available space.
            </p>
          </div>

          <div>
            <strong>Preserve keyboard access</strong>
            <p>
              Keep the divider enabled when resizing is an expected user
              interaction, and provide sufficient panel size limits.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
