import {
  Timeline,
  type TimelineItemData,
  type TimelineStatus,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems: TimelineItemData[] = [
  {
    title: "Account created",
    description: "Your account was successfully created.",
    timestamp: "09:00 AM",
  },
  {
    title: "Profile completed",
    description: "You added your personal information.",
    timestamp: "10:30 AM",
  },
  {
    title: "Verification completed",
    description: "Your account has been verified.",
    timestamp: "11:45 AM",
  },
  {
    title: "Welcome aboard",
    description: "You are ready to get started.",
    timestamp: "12:00 PM",
  },
];

const statusItems: TimelineItemData[] = [
  {
    title: "Order placed",
    description: "Your order has been received.",
    timestamp: "09:00 AM",
    status: "success",
  },
  {
    title: "Payment processing",
    description: "Your payment is being processed.",
    timestamp: "09:15 AM",
    status: "processing",
  },
  {
    title: "Preparing shipment",
    description: "Your order is being prepared.",
    timestamp: "10:00 AM",
    status: "pending",
  },
  {
    title: "Delivery delayed",
    description: "The delivery requires additional attention.",
    timestamp: "11:30 AM",
    status: "warning",
  },
  {
    title: "Delivery issue",
    description: "An issue occurred during delivery.",
    timestamp: "12:00 PM",
    status: "error",
  },
];

const statusList: TimelineStatus[] = [
  "default",
  "pending",
  "processing",
  "success",
  "warning",
  "error",
];

const orientationItems: TimelineItemData[] = [
  {
    title: "Planning",
    description: "Project requirements defined.",
    timestamp: "Step 1",
  },
  {
    title: "Development",
    description: "Implementation is in progress.",
    timestamp: "Step 2",
  },
  {
    title: "Testing",
    description: "Quality checks completed.",
    timestamp: "Step 3",
  },
  {
    title: "Launch",
    description: "Project released.",
    timestamp: "Step 4",
  },
];

const sizeItems: TimelineItemData[] = [
  {
    title: "First event",
    description: "Timeline event description.",
    timestamp: "09:00 AM",
  },
  {
    title: "Second event",
    description: "Another timeline event.",
    timestamp: "10:00 AM",
    status: "success",
  },
  {
    title: "Third event",
    description: "The latest timeline event.",
    timestamp: "11:00 AM",
    status: "processing",
  },
];

const basicCode = `import { Timeline } from "@infinity/ui";

const items = [
  {
    title: "Account created",
    description: "Your account was successfully created.",
    timestamp: "09:00 AM",
  },
  {
    title: "Profile completed",
    description: "You added your personal information.",
    timestamp: "10:30 AM",
  },
  {
    title: "Verification completed",
    description: "Your account has been verified.",
    timestamp: "11:45 AM",
  },
];

export function Example() {
  return <Timeline items={items} />;
}`;

const statusCode = `import { Timeline } from "@infinity/ui";

const items = [
  {
    title: "Order placed",
    description: "Your order has been received.",
    status: "success",
  },
  {
    title: "Payment processing",
    description: "Your payment is being processed.",
    status: "processing",
  },
  {
    title: "Preparing shipment",
    description: "Your order is being prepared.",
    status: "pending",
  },
  {
    title: "Delivery delayed",
    description: "The delivery requires attention.",
    status: "warning",
  },
  {
    title: "Delivery issue",
    description: "An issue occurred during delivery.",
    status: "error",
  },
];

export function Example() {
  return <Timeline items={items} />;
}`;

const orientationCode = `import { Timeline } from "@infinity/ui";

const items = [
  { title: "Planning", timestamp: "Step 1" },
  { title: "Development", timestamp: "Step 2" },
  { title: "Testing", timestamp: "Step 3" },
  { title: "Launch", timestamp: "Step 4" },
];

export function Example() {
  return (
    <Timeline
      items={items}
      orientation="horizontal"
    />
  );
}`;

const modeCode = `import { Timeline } from "@infinity/ui";

const items = [
  { title: "First event", timestamp: "09:00 AM" },
  { title: "Second event", timestamp: "10:00 AM" },
  { title: "Third event", timestamp: "11:00 AM" },
  { title: "Fourth event", timestamp: "12:00 PM" },
];

export function Example() {
  return (
    <Timeline
      items={items}
      mode="alternate"
    />
  );
}`;

const pendingCode = `import { Timeline } from "@infinity/ui";

const items = [
  {
    title: "Request submitted",
    description: "Your request has been received.",
    status: "success",
  },
  {
    title: "Review completed",
    description: "The initial review is complete.",
    status: "success",
  },
];

export function Example() {
  return (
    <Timeline
      items={items}
      pending
      pendingText="Waiting for final approval..."
    />
  );
}`;

const reverseCode = `import { Timeline } from "@infinity/ui";

const items = [
  { title: "First event", timestamp: "09:00 AM" },
  { title: "Second event", timestamp: "10:00 AM" },
  { title: "Third event", timestamp: "11:00 AM" },
];

export function Example() {
  return (
    <Timeline
      items={items}
      reverse
    />
  );
}`;

const connectorCode = `import { Timeline } from "@infinity/ui";

export function Example() {
  return (
    <Timeline
      items={[
        { title: "First event" },
        { title: "Second event" },
        { title: "Third event" },
      ]}
      showConnector={false}
    />
  );
}`;

const iconCode = `import { Timeline } from "@infinity/ui";

const items = [
  {
    title: "Account created",
    description: "Your account was created.",
    icon: "✓",
    status: "success",
  },
  {
    title: "Payment received",
    description: "Payment was received successfully.",
    icon: "$",
    status: "success",
  },
  {
    title: "Order processing",
    description: "Your order is being prepared.",
    icon: "…",
    status: "processing",
  },
];

export function Example() {
  return <Timeline items={items} />;
}`;

const renderItemCode = `import { Timeline } from "@infinity/ui";

const items = [
  {
    title: "Deployment started",
    description: "Build process initiated.",
    timestamp: "10:00 AM",
    status: "success",
  },
  {
    title: "Build completed",
    description: "Application build completed.",
    timestamp: "10:05 AM",
    status: "processing",
  },
];

export function Example() {
  return (
    <Timeline
      items={items}
      renderItem={(item) => (
        <div>
          <strong>{item.title}</strong>
          <p>{item.description}</p>
          <small>{item.timestamp}</small>
        </div>
      )}
    />
  );
}`;

const itemKeyCode = `import { Timeline } from "@infinity/ui";

const items = [
  { id: "created", title: "Account created" },
  { id: "verified", title: "Account verified" },
  { id: "completed", title: "Setup completed" },
];

export function Example() {
  return (
    <Timeline
      items={items}
      itemKey={(item) => item.id ?? ""}
    />
  );
}`;

const itemProps: DocsProp[] = [
  {
    name: "id",
    type: "string | number",
    defaultValue: "—",
    description: "Optional unique identifier for the item.",
  },
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "—",
    description: "Primary heading or label for the timeline item.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "—",
    description: "Additional information displayed below the item heading.",
  },
  {
    name: "timestamp",
    type: "ReactNode",
    defaultValue: "—",
    description: "Date, time, or other metadata displayed in the item header.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "—",
    description: "Optional content displayed inside the timeline marker.",
  },
  {
    name: "content",
    type: "ReactNode",
    defaultValue: "—",
    description: "Additional body content displayed below the description.",
  },
  {
    name: "status",
    type: "TimelineStatus",
    defaultValue: '"default"',
    description: "Visual status of the timeline item.",
  },
];

const componentProps: DocsProp[] = [
  {
    name: "items",
    type: "TimelineItemData[]",
    defaultValue: "Required",
    description: "Array of timeline items to display.",
  },
  {
    name: "orientation",
    type: '"vertical" | "horizontal"',
    defaultValue: '"vertical"',
    description: "Controls the timeline layout direction.",
  },
  {
    name: "mode",
    type: '"left" | "right" | "alternate"',
    defaultValue: '"left"',
    description: "Controls the item positioning mode.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the timeline size.",
  },
  {
    name: "showConnector",
    type: "boolean",
    defaultValue: "true",
    description: "Displays connector lines between timeline items.",
  },
  {
    name: "reverse",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a reversed copy of the items array.",
  },
  {
    name: "pending",
    type: "boolean",
    defaultValue: "false",
    description: "Displays an additional pending timeline item at the end.",
  },
  {
    name: "pendingText",
    type: "ReactNode",
    defaultValue: '"In progress..."',
    description: "Content displayed in the pending timeline item.",
  },
  {
    name: "renderItem",
    type: "(item, index) => ReactNode",
    defaultValue: "—",
    description: "Custom renderer that replaces the default item content.",
  },
  {
    name: "itemKey",
    type: "(item, index) => string | number",
    defaultValue: "—",
    description: "Custom function for generating timeline item keys.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS class applied to the timeline root.",
  },
  {
    name: "...props",
    type: "HTMLAttributes<HTMLOListElement>",
    defaultValue: "—",
    description: "Additional native ordered-list HTML attributes.",
  },
];

export default function TimelineDocumentation() {
  return (
    <div className="infinity-doc-page infinity-doc-timeline">
      <DocsPageHeader
        category="Data Display"
        title="Timeline"
        description="Display events, activities, and progress in chronological order using a structured timeline."
        metadata={["Vertical and horizontal layouts", "Status indicators", "Custom item rendering"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Create a timeline by passing an array of items. Each item can contain a title, description, and timestamp."
      >
        <DocsPreview title="Basic timeline">
          <Timeline items={basicItems} />
        </DocsPreview>
        <DocsCodeBlock title="Basic usage" code={basicCode} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Item Status"
        description="Use the status property to communicate the state of each timeline event."
      >
        <DocsPreview title="Available statuses">
          <Timeline items={statusItems} />
        </DocsPreview>

        <div className="infinity-doc-timeline-statuses">
          {statusList.map((status) => (
            <div className="infinity-doc-timeline-status" key={status}>
              <span className={`infinity-doc-timeline-status-dot infinity-doc-timeline-status-dot--${status}`} />
              <span>{status}</span>
            </div>
          ))}
        </div>

        <DocsCodeBlock title="Status examples" code={statusCode} />
      </DocsSection>

      <DocsSection
        number="03"
        title="Orientation"
        description="Choose vertical or horizontal orientation depending on the available space and presentation."
      >
        <DocsPreview title="Vertical orientation">
          <Timeline items={orientationItems} orientation="vertical" />
        </DocsPreview>

        <DocsPreview title="Horizontal orientation">
          <Timeline items={orientationItems} orientation="horizontal" />
        </DocsPreview>

        <DocsCodeBlock title="Orientation" code={orientationCode} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Positioning Mode"
        description="The mode property controls how timeline items are positioned in the vertical layout."
      >
        <DocsPreview title="Left mode">
          <Timeline items={basicItems.slice(0, 3)} mode="left" />
        </DocsPreview>

        <DocsPreview title="Right mode">
          <Timeline items={basicItems.slice(0, 3)} mode="right" />
        </DocsPreview>

        <DocsPreview title="Alternate mode">
          <Timeline items={basicItems} mode="alternate" />
        </DocsPreview>

        <DocsCodeBlock title="Positioning mode" code={modeCode} />
      </DocsSection>

      <DocsSection
        number="05"
        title="Sizes"
        description="Use the size property to adjust the timeline's visual scale."
      >
        <DocsPreview title="Small">
          <Timeline items={sizeItems} size="sm" />
        </DocsPreview>

        <DocsPreview title="Medium">
          <Timeline items={sizeItems} size="md" />
        </DocsPreview>

        <DocsPreview title="Large">
          <Timeline items={sizeItems} size="lg" />
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="06"
        title="Pending State"
        description="Append a pending item to communicate that more activity is expected."
      >
        <DocsPreview title="Timeline with pending item">
          <Timeline
            items={[
              {
                title: "Request submitted",
                description: "Your request has been received.",
                timestamp: "09:00 AM",
                status: "success",
              },
              {
                title: "Review completed",
                description: "The initial review is complete.",
                timestamp: "10:30 AM",
                status: "success",
              },
            ]}
            pending
            pendingText="Waiting for final approval..."
          />
        </DocsPreview>

        <DocsCodeBlock title="Pending state" code={pendingCode} />
      </DocsSection>

      <DocsSection
        number="07"
        title="Reverse Order"
        description="Set reverse to display a reversed copy of the items array without mutating the original array."
      >
        <DocsPreview title="Reversed timeline">
          <Timeline items={basicItems} reverse />
        </DocsPreview>

        <DocsCodeBlock title="Reverse order" code={reverseCode} />
      </DocsSection>

      <DocsSection
        number="08"
        title="Connector Visibility"
        description="Use showConnector to control whether connector lines appear between timeline items."
      >
        <DocsPreview title="Connectors enabled">
          <Timeline items={basicItems.slice(0, 3)} showConnector />
        </DocsPreview>

        <DocsPreview title="Connectors disabled">
          <Timeline items={basicItems.slice(0, 3)} showConnector={false} />
        </DocsPreview>

        <DocsCodeBlock title="Hide connectors" code={connectorCode} />
      </DocsSection>

      <DocsSection
        number="09"
        title="Custom Icons"
        description="Provide React nodes through the icon property to customize the timeline markers."
      >
        <DocsPreview title="Custom marker content">
          <Timeline
            items={[
              {
                title: "Account created",
                description: "Your account was created.",
                timestamp: "09:00 AM",
                icon: "✓",
                status: "success",
              },
              {
                title: "Payment received",
                description: "Payment was received successfully.",
                timestamp: "10:00 AM",
                icon: "$",
                status: "success",
              },
              {
                title: "Order processing",
                description: "Your order is being prepared.",
                timestamp: "11:00 AM",
                icon: "…",
                status: "processing",
              },
            ]}
          />
        </DocsPreview>

        <DocsCodeBlock title="Custom icons" code={iconCode} />
      </DocsSection>

      <DocsSection
        number="10"
        title="Custom Item Rendering"
        description="Use renderItem when you need complete control over the content rendered for each timeline item."
      >
        <DocsPreview title="Custom content">
          <Timeline
            items={[
              {
                title: "Deployment started",
                description: "Build process initiated.",
                timestamp: "10:00 AM",
                status: "success",
              },
              {
                title: "Build completed",
                description: "Application build completed.",
                timestamp: "10:05 AM",
                status: "processing",
              },
            ]}
            renderItem={(item) => (
              <div className="infinity-doc-timeline-custom">
                <strong>{item.title}</strong>
                <p>{item.description}</p>
                <span>{item.timestamp}</span>
              </div>
            )}
          />
        </DocsPreview>

        <DocsCodeBlock title="Custom item renderer" code={renderItemCode} />
      </DocsSection>

      <DocsSection
        number="11"
        title="Custom Item Keys"
        description="Use itemKey to provide a custom key when your timeline items use identifiers other than the default id property."
      >
        <DocsPreview title="Items with custom keys">
          <Timeline
            items={[
              { id: "created", title: "Account created", timestamp: "09:00 AM" },
              { id: "verified", title: "Account verified", timestamp: "10:00 AM" },
              { id: "completed", title: "Setup completed", timestamp: "11:00 AM" },
            ]}
            itemKey={(item) => item.id ?? ""}
          />
        </DocsPreview>

        <DocsCodeBlock title="Custom item keys" code={itemKeyCode} />
      </DocsSection>

      <DocsSection
        number="12"
        title="Item Properties"
        description="Each timeline item supports the following properties."
      >
        <DocsPropsTable props={itemProps} />
      </DocsSection>

      <DocsSection
        number="13"
        title="Component API"
        description="Properties available on the Timeline component."
      >
        <DocsPropsTable
          props={componentProps}
          note="Timeline also accepts native ordered-list HTML attributes, except children, which are managed internally."
        />
      </DocsSection>

      <DocsSection
        number="14"
        title="Accessibility"
        description="Timeline uses an ordered list structure to represent a sequence of events."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Semantic structure</strong>
            <p>The timeline is rendered as an ordered list with each event represented by a list item.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Processing state</strong>
            <p>Items with processing status receive aria-current="step".</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Decorative elements</strong>
            <p>The timeline rail, marker, and connector are hidden from assistive technology.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Meaningful content</strong>
            <p>Use clear titles and descriptions so event information is understandable without relying only on visual status styling.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}