
import { StatusIndicator } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const statusIndicatorProps: DocsProp[] = [
  {
    name: "status",
    type: '"online" | "offline" | "away" | "busy" | "pending" | "success" | "warning" | "error" | "info" | "processing"',
    defaultValue: "Required",
    description: "Determines the indicator status, visual styling, and default label.",
  },
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "Status-specific default label",
    description: "Custom label displayed alongside the indicator.",
  },
  {
    name: "showLabel",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether the status label is displayed.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the indicator size.",
  },
  {
    name: "variant",
    type: '"dot" | "pill"',
    defaultValue: '"dot"',
    description: "Controls the visual presentation of the indicator.",
  },
  {
    name: "pulse",
    type: "boolean",
    defaultValue: "Automatically enabled for processing",
    description: "Controls the pulse animation. When omitted, processing pulses automatically and other statuses do not.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Replaces the default status dot with custom icon content.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class names.",
  },
  {
    name: "aria-label",
    type: "string",
    defaultValue: "Resolved label",
    description: "Overrides the accessible label announced by assistive technology.",
  },
];

export default function StatusIndicatorDocumentation() {
  return (
    <div className="infinity-component-doc">
      <DocsPageHeader
        category="Feedback"
        title="Status Indicator"
        description="Communicate the current state of users, processes, services, and application elements with a compact visual indicator."
        metadata={["10 statuses", "2 variants", "3 sizes"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="StatusIndicator displays a status using a visual dot or pill-style presentation with an optional text label."
      >
        <DocsPreview
          title="Basic status indicator"
          description="The status determines the default visual appearance and label."
        >
          <div className="infinity-doc-status-indicator-row">
            <StatusIndicator status="online" />
            <StatusIndicator status="offline" />
            <StatusIndicator status="away" />
            <StatusIndicator status="busy" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { StatusIndicator } from "@infinity/ui";

<StatusIndicator status="online" />
<StatusIndicator status="offline" />
<StatusIndicator status="away" />
<StatusIndicator status="busy" />`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Available statuses"
        description="Choose from ten predefined statuses for presence, operational states, and process feedback."
      >
        <DocsPreview
          title="All statuses"
          description="Each status has its own default label."
        >
          <div className="infinity-doc-status-indicator-grid">
            <StatusIndicator status="online" />
            <StatusIndicator status="offline" />
            <StatusIndicator status="away" />
            <StatusIndicator status="busy" />
            <StatusIndicator status="pending" />
            <StatusIndicator status="success" />
            <StatusIndicator status="warning" />
            <StatusIndicator status="error" />
            <StatusIndicator status="info" />
            <StatusIndicator status="processing" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Status examples"
          code={`<StatusIndicator status="online" />
<StatusIndicator status="offline" />
<StatusIndicator status="away" />
<StatusIndicator status="busy" />
<StatusIndicator status="pending" />
<StatusIndicator status="success" />
<StatusIndicator status="warning" />
<StatusIndicator status="error" />
<StatusIndicator status="info" />
<StatusIndicator status="processing" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Variants"
        description="Choose between the compact dot presentation and the pill presentation."
      >
        <DocsPreview
          title="Dot variant"
          description="The default variant displays a status dot and optional label."
        >
          <div className="infinity-doc-status-indicator-row">
            <StatusIndicator status="online" variant="dot" />
            <StatusIndicator status="busy" variant="dot" />
            <StatusIndicator status="pending" variant="dot" />
            <StatusIndicator status="error" variant="dot" />
          </div>
        </DocsPreview>

        <DocsPreview
          title="Pill variant"
          description="The pill variant provides an alternative status presentation."
        >
          <div className="infinity-doc-status-indicator-row">
            <StatusIndicator status="online" variant="pill" />
            <StatusIndicator status="busy" variant="pill" />
            <StatusIndicator status="pending" variant="pill" />
            <StatusIndicator status="error" variant="pill" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<StatusIndicator status="online" variant="dot" />
<StatusIndicator status="online" variant="pill" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Sizes"
        description="Use small, medium, or large indicators depending on the surrounding interface."
      >
        <DocsPreview
          title="Available sizes"
          description="All three supported sizes."
        >
          <div className="infinity-doc-status-indicator-row infinity-doc-status-indicator-sizes">
            <StatusIndicator status="online" size="sm" />
            <StatusIndicator status="online" size="md" />
            <StatusIndicator status="online" size="lg" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size examples"
          code={`<StatusIndicator status="online" size="sm" />
<StatusIndicator status="online" size="md" />
<StatusIndicator status="online" size="lg" />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom labels"
        description="Override the default status label with custom text or React content."
      >
        <DocsPreview
          title="Custom label"
          description="Provide a custom label while retaining the selected status styling."
        >
          <div className="infinity-doc-status-indicator-row">
            <StatusIndicator
              status="online"
              label="Available for work"
            />
            <StatusIndicator
              status="pending"
              label="Awaiting approval"
            />
            <StatusIndicator
              status="busy"
              label="In a meeting"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom label example"
          code={`<StatusIndicator
  status="online"
  label="Available for work"
/>

<StatusIndicator
  status="pending"
  label="Awaiting approval"
/>

<StatusIndicator
  status="busy"
  label="In a meeting"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Label visibility"
        description="Hide the text label when a compact visual indicator is preferred."
      >
        <DocsPreview
          title="Without labels"
          description="The status dot or custom icon remains visible."
        >
          <div className="infinity-doc-status-indicator-row">
            <StatusIndicator status="online" showLabel={false} />
            <StatusIndicator status="offline" showLabel={false} />
            <StatusIndicator status="busy" showLabel={false} />
            <StatusIndicator status="processing" showLabel={false} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Hide labels"
          code={`<StatusIndicator status="online" showLabel={false} />
<StatusIndicator status="offline" showLabel={false} />
<StatusIndicator status="busy" showLabel={false} />`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Pulse animation"
        description="The processing status pulses automatically by default. You can explicitly enable or disable the animation."
      >
        <DocsPreview
          title="Automatic processing pulse"
          description="Processing automatically enables the pulse animation when pulse is not specified."
        >
          <div className="infinity-doc-status-indicator-row">
            <StatusIndicator status="processing" />
            <StatusIndicator status="pending" />
            <StatusIndicator status="online" />
          </div>
        </DocsPreview>

        <DocsPreview
          title="Control pulse explicitly"
          description="Enable pulse for another status or disable it for processing."
        >
          <div className="infinity-doc-status-indicator-row">
            <StatusIndicator status="online" pulse />
            <StatusIndicator status="processing" pulse={false} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Pulse examples"
          code={`// Processing pulses automatically
<StatusIndicator status="processing" />

// Explicitly enable pulse
<StatusIndicator status="online" pulse />

// Explicitly disable pulse
<StatusIndicator status="processing" pulse={false} />`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Custom icon"
        description="Replace the default status dot with custom React content."
      >
        <DocsPreview
          title="Custom icons"
          description="The icon property takes precedence over the default dot."
        >
          <div className="infinity-doc-status-indicator-row">
            <StatusIndicator
              status="success"
              icon={<span>✓</span>}
            />
            <StatusIndicator
              status="warning"
              icon={<span>!</span>}
            />
            <StatusIndicator
              status="info"
              icon={<span>i</span>}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom icon example"
          code={`<StatusIndicator
  status="success"
  icon={<span>✓</span>}
/>

<StatusIndicator
  status="warning"
  icon={<span>!</span>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="API reference"
        description="Properties supported by the StatusIndicator component."
      >
        <DocsPropsTable props={statusIndicatorProps} />

        <div className="infinity-doc-api-note">
          StatusIndicator also supports standard HTML span attributes
          through HTMLAttributes&lt;HTMLSpanElement&gt;, except children.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Usage guidelines"
        description="Recommendations for using status indicators consistently."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Choose meaningful statuses</strong>
            <p>
              Select a status that accurately represents the current
              state of the user, process, or service.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep labels clear</strong>
            <p>
              Use short, recognizable labels so users can understand
              the status without additional explanation.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Do not rely only on color</strong>
            <p>
              Keep labels visible when status meaning is important.
              This helps users distinguish statuses beyond their
              visual colors.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use pulse selectively</strong>
            <p>
              Reserve animation for active or changing states. Avoid
              unnecessary motion for stable statuses.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose the right variant</strong>
            <p>
              Use dot for compact status display and pill when a
              more prominent status treatment is appropriate.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
