
import { useState } from "react";
import { ResizablePanel } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const resizablePanelProps: DocsProp[] = [
  {
    name: "direction",
    type: '"horizontal" | "vertical"',
    defaultValue: '"horizontal"',
    description:
      "Controls whether the panel resizes by width or height.",
  },
  {
    name: "defaultSize",
    type: "number",
    defaultValue: "320",
    description:
      "Initial panel width or height in pixels when using uncontrolled mode.",
  },
  {
    name: "size",
    type: "number",
    defaultValue: "undefined",
    description:
      "Controlled panel width or height in pixels.",
  },
  {
    name: "minSize",
    type: "number",
    defaultValue: "120",
    description:
      "Minimum allowed panel dimension in pixels.",
  },
  {
    name: "maxSize",
    type: "number",
    defaultValue: "800",
    description:
      "Maximum allowed panel dimension in pixels.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables resizing interactions.",
  },
  {
    name: "showHandle",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether the resize handle is rendered.",
  },
  {
    name: "handleLabel",
    type: "string",
    defaultValue: '"Resize panel"',
    description: "Accessible label applied to the resize handle.",
  },
  {
    name: "onResize",
    type: "(size: number) => void",
    defaultValue: "undefined",
    description:
      "Callback invoked when the panel dimension changes. Receives the new size in pixels.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Content rendered inside the panel.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the panel.",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "undefined",
    description: "Additional inline styles applied to the panel.",
  },
];

const basicCode = `import { ResizablePanel } from "@infinity/ui";

export function BasicResizablePanel() {
  return (
    <div style={{ display: "flex", height: 300 }}>
      <ResizablePanel>
        <div>Resizable sidebar</div>
      </ResizablePanel>

      <main style={{ flex: 1 }}>
        Main content
      </main>
    </div>
  );
}`;

const directionCode = `import { ResizablePanel } from "@infinity/ui";

export function PanelDirections() {
  return (
    <>
      <div style={{ display: "flex", height: 300 }}>
        <ResizablePanel direction="horizontal">
          Sidebar content
        </ResizablePanel>

        <main style={{ flex: 1 }}>
          Main content
        </main>
      </div>

      <div style={{ height: 400 }}>
        <ResizablePanel direction="vertical">
          Top panel content
        </ResizablePanel>

        <main>
          Bottom content
        </main>
      </div>
    </>
  );
}`;

const sizeCode = `import { ResizablePanel } from "@infinity/ui";

export function PanelSize() {
  return (
    <div style={{ display: "flex", height: 300 }}>
      <ResizablePanel
        defaultSize={260}
        minSize={180}
        maxSize={400}
      >
        Sidebar
      </ResizablePanel>

      <main style={{ flex: 1 }}>
        Main content
      </main>
    </div>
  );
}`;

const controlledCode = `import { useState } from "react";
import { ResizablePanel } from "@infinity/ui";

export function ControlledPanel() {
  const [panelSize, setPanelSize] = useState(280);

  return (
    <div style={{ display: "flex", height: 300 }}>
      <ResizablePanel
        size={panelSize}
        onResize={setPanelSize}
        minSize={180}
        maxSize={420}
      >
        Sidebar
      </ResizablePanel>

      <main style={{ flex: 1 }}>
        Current width: {panelSize}px
      </main>
    </div>
  );
}`;

const handleCode = `import { ResizablePanel } from "@infinity/ui";

export function PanelHandleOptions() {
  return (
    <div style={{ display: "flex", height: 300 }}>
      <ResizablePanel
        showHandle={false}
      >
        Panel without visible resize handle
      </ResizablePanel>

      <main style={{ flex: 1 }}>
        Main content
      </main>
    </div>
  );
}`;

const disabledCode = `import { ResizablePanel } from "@infinity/ui";

export function DisabledPanel() {
  return (
    <div style={{ display: "flex", height: 300 }}>
      <ResizablePanel disabled>
        Fixed sidebar
      </ResizablePanel>

      <main style={{ flex: 1 }}>
        Main content
      </main>
    </div>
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
    <div className="infinity-doc-resizable-content">
      <strong>{title}</strong>
      <span>{description}</span>
    </div>
  );
}

export default function ResizablePanelDocumentation() {
  const [controlledSize, setControlledSize] = useState(280);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Layout"
        title="Resizable Panel"
        description="Create adjustable panels with pixel-based sizing, configurable boundaries, pointer interactions, and keyboard accessibility."
        metadata={["Interactive layout primitive"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="ResizablePanel creates an adjustable panel with a resize handle. Place it inside a flex layout alongside your main content."
      >
        <DocsPreview
          title="Resizable sidebar"
          description="Drag the right edge of the panel to change its width."
        >
          <div className="infinity-doc-resizable-horizontal">
            <ResizablePanel
              defaultSize={220}
              minSize={150}
              maxSize={380}
            >
              <PanelContent
                title="Sidebar"
                description="Drag the handle"
              />
            </ResizablePanel>

            <div className="infinity-doc-resizable-main">
              <strong>Main content</strong>
              <span>Remaining available space</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Basic implementation" code={basicCode} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Resize Direction"
        description="Choose horizontal to control width or vertical to control height."
      >
        <DocsPreview
          title="Horizontal resizing"
          description="The panel width changes as the handle moves left or right."
        >
          <div className="infinity-doc-resizable-horizontal">
            <ResizablePanel
              direction="horizontal"
              defaultSize={220}
              minSize={150}
              maxSize={380}
            >
              <PanelContent
                title="Sidebar"
                description="Width controlled"
              />
            </ResizablePanel>

            <div className="infinity-doc-resizable-main">
              <strong>Main content</strong>
            </div>
          </div>
        </DocsPreview>

        <DocsPreview
          title="Vertical resizing"
          description="The panel height changes as the handle moves up or down."
        >
          <div className="infinity-doc-resizable-vertical">
            <ResizablePanel
              direction="vertical"
              defaultSize={130}
              minSize={80}
              maxSize={220}
            >
              <PanelContent
                title="Top panel"
                description="Height controlled"
              />
            </ResizablePanel>

            <div className="infinity-doc-resizable-main">
              <strong>Bottom content</strong>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Direction options" code={directionCode} />
      </DocsSection>

      <DocsSection
        number="03"
        title="Default Size and Constraints"
        description="Configure the initial pixel dimension and define the minimum and maximum resizing boundaries."
      >
        <DocsPreview
          title="Custom panel dimensions"
          description="This panel starts at 260px and can be resized between 180px and 400px."
        >
          <div className="infinity-doc-resizable-horizontal">
            <ResizablePanel
              defaultSize={260}
              minSize={180}
              maxSize={400}
            >
              <PanelContent
                title="260px initial"
                description="Min 180px · Max 400px"
              />
            </ResizablePanel>

            <div className="infinity-doc-resizable-main">
              <strong>Remaining content</strong>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Panel size configuration" code={sizeCode} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Controlled Panel"
        description="Use size and onResize to manage the panel dimension through parent React state."
      >
        <DocsPreview
          title="Controlled resizing"
          description="The current panel width is maintained by the parent component."
        >
          <div className="infinity-doc-resizable-horizontal">
            <ResizablePanel
              size={controlledSize}
              onResize={setControlledSize}
              minSize={180}
              maxSize={420}
            >
              <PanelContent
                title={`${controlledSize}px`}
                description="Controlled sidebar"
              />
            </ResizablePanel>

            <div className="infinity-doc-resizable-main">
              <strong>Main content</strong>
              <span>Panel width: {controlledSize}px</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Controlled implementation" code={controlledCode} />
      </DocsSection>

      <DocsSection
        number="05"
        title="Handle Visibility"
        description="Use showHandle to control whether the resize handle is rendered."
      >
        <DocsPreview
          title="Without a handle"
          description="The panel remains at its configured size when no handle is displayed."
        >
          <div className="infinity-doc-resizable-horizontal">
            <ResizablePanel
              defaultSize={220}
              showHandle={false}
            >
              <PanelContent
                title="Fixed panel"
                description="No visible handle"
              />
            </ResizablePanel>

            <div className="infinity-doc-resizable-main">
              <strong>Main content</strong>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Handle visibility" code={handleCode} />
      </DocsSection>

      <DocsSection
        number="06"
        title="Disabled State"
        description="Set disabled to prevent pointer and keyboard resizing."
      >
        <DocsPreview
          title="Disabled panel"
          description="The resize handle is visible but cannot be used."
        >
          <div className="infinity-doc-resizable-horizontal">
            <ResizablePanel
              disabled
              defaultSize={220}
            >
              <PanelContent
                title="Fixed sidebar"
                description="Resizing disabled"
              />
            </ResizablePanel>

            <div className="infinity-doc-resizable-main">
              <strong>Main content</strong>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Disabled state" code={disabledCode} />
      </DocsSection>

      <DocsSection
        number="07"
        title="Keyboard Accessibility"
        description="The resize handle supports keyboard interaction when it is focused."
      >
        <div className="infinity-doc-guidelines">
          <div>
            <strong>Horizontal direction</strong>
            <p>
              Use Arrow Right to increase the width and Arrow Left to
              decrease it.
            </p>
          </div>

          <div>
            <strong>Vertical direction</strong>
            <p>
              Use Arrow Down to increase the height and Arrow Up to
              decrease it.
            </p>
          </div>

          <div>
            <strong>Home and End</strong>
            <p>
              Press Home to reach minSize and End to reach maxSize.
            </p>
          </div>

          <div>
            <strong>Shift key</strong>
            <p>
              Hold Shift while using an arrow key to resize in 50px
              increments instead of the default 10px.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Accessible Handle Label"
        description="Use handleLabel to provide a meaningful accessible name for the resize separator."
      >
        <DocsCodeBlock
          title="Custom handle label"
          code={`import { ResizablePanel } from "@infinity/ui";

export function AccessiblePanel() {
  return (
    <div style={{ display: "flex", height: 300 }}>
      <ResizablePanel
        handleLabel="Resize navigation sidebar"
      >
        Navigation
      </ResizablePanel>

      <main style={{ flex: 1 }}>
        Main content
      </main>
    </div>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="API Reference"
        description="Available properties, default values, and behavior."
      >
        <DocsPropsTable
          props={resizablePanelProps}
          note="ResizablePanel also accepts standard HTML div attributes and forwards its ref to the root div. Size values are pixels rather than percentages."
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Usage Guidelines"
        description="Recommendations for building practical resizable layouts."
      >
        <div className="infinity-doc-guidelines">
          <div>
            <strong>Use a flex parent</strong>
            <p>
              Place horizontal panels inside a flex row and vertical panels
              inside a vertically arranged layout.
            </p>
          </div>

          <div>
            <strong>Set sensible boundaries</strong>
            <p>
              Configure minSize and maxSize so the panel remains useful at
              both extremes.
            </p>
          </div>

          <div>
            <strong>Choose controlled or uncontrolled sizing</strong>
            <p>
              Use defaultSize for internal state or size and onResize when
              the parent needs to manage dimensions.
            </p>
          </div>

          <div>
            <strong>Keep the handle accessible</strong>
            <p>
              Provide a descriptive handleLabel and retain the handle when
              users need to resize the panel.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
