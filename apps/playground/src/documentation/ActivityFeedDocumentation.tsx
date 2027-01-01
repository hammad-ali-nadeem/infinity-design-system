
import { ActivityFeed } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems = [
  {
    id: 1,
    name: "Sarah Johnson",
    description: "created a new project",
    timestamp: "2 minutes ago",
    icon: "✚",
    status: "success" as const,
  },
  {
    id: 2,
    name: "Michael Chen",
    description: "updated the project settings",
    timestamp: "15 minutes ago",
    icon: "⚙",
    status: "info" as const,
  },
  {
    id: 3,
    name: "Emily Davis",
    description: "commented on the design",
    timestamp: "1 hour ago",
    icon: "✎",
    status: "default" as const,
  },
  {
    id: 4,
    name: "James Wilson",
    description: "reported an issue",
    timestamp: "3 hours ago",
    icon: "!",
    status: "warning" as const,
  },
];

const statusItems = [
  {
    id: 1,
    name: "Payment received",
    description: "The payment was successfully processed.",
    timestamp: "10:30 AM",
    icon: "✓",
    status: "success" as const,
  },
  {
    id: 2,
    name: "Order processing",
    description: "Your order is currently being processed.",
    timestamp: "11:15 AM",
    icon: "↻",
    status: "info" as const,
  },
  {
    id: 3,
    name: "Pending approval",
    description: "This request is waiting for approval.",
    timestamp: "12:00 PM",
    icon: "!",
    status: "warning" as const,
  },
  {
    id: 4,
    name: "Payment failed",
    description: "The transaction could not be completed.",
    timestamp: "12:45 PM",
    icon: "×",
    status: "danger" as const,
  },
];

const avatarItems = [
  {
    id: 1,
    name: "Sarah Johnson",
    description: "uploaded a new document",
    timestamp: "5 minutes ago",
    avatar: (
      <span className="activity-feed-avatar-placeholder activity-feed-avatar-placeholder--purple">
        SJ
      </span>
    ),
  },
  {
    id: 2,
    name: "Michael Chen",
    description: "assigned a task to you",
    timestamp: "20 minutes ago",
    avatar: (
      <span className="activity-feed-avatar-placeholder activity-feed-avatar-placeholder--blue">
        MC
      </span>
    ),
  },
  {
    id: 3,
    name: "Emily Davis",
    description: "completed a review",
    timestamp: "Yesterday",
    avatar: (
      <span className="activity-feed-avatar-placeholder activity-feed-avatar-placeholder--green">
        ED
      </span>
    ),
  },
];

const detailedItems = [
  {
    id: 1,
    name: "New order received",
    description: "Order #INV-2048 was placed successfully.",
    timestamp: "Today, 10:30 AM",
    icon: "✓",
    status: "success" as const,
    content: (
      <div className="activity-feed-order-content">
        <strong>Order total: $249.00</strong>
        <span>Customer: Alex Morgan</span>
      </div>
    ),
  },
  {
    id: 2,
    name: "Project update",
    description: "The dashboard redesign has been updated.",
    timestamp: "Today, 09:45 AM",
    icon: "✎",
    status: "info" as const,
    content: (
      <div className="activity-feed-order-content">
        <strong>Version 2.4</strong>
        <span>Updated by the design team</span>
      </div>
    ),
  },
];

const activityProps: DocsProp[] = [
  {
    name: "items",
    type: "ActivityFeedItem[]",
    defaultValue: "Required",
    description: "Array of activity entries displayed in the feed.",
  },
  {
    name: "title",
    type: "ReactNode",
    defaultValue: '"Recent Activity"',
    description: "Heading displayed in the feed header.",
  },
  {
    name: "subtitle",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional descriptive text below the heading.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the activity feed size variant.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "Displays four loading skeleton items instead of the activity list.",
  },
  {
    name: "emptyText",
    type: "ReactNode",
    defaultValue: '"No recent activity."',
    description: "Content displayed when there are no items to show.",
  },
  {
    name: "maxItems",
    type: "number",
    defaultValue: "undefined",
    description: "Limits the number of displayed items from the beginning of the array.",
  },
  {
    name: "showHeader",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether the feed header is displayed.",
  },
  {
    name: "footer",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional footer displayed when the feed is not loading.",
  },
  {
    name: "renderItem",
    type: "(item, index) => ReactNode",
    defaultValue: "undefined",
    description: "Custom renderer that replaces the default item body content.",
  },
  {
    name: "itemKey",
    type: "(item, index) => string | number",
    defaultValue: "undefined",
    description: "Custom function for generating item React keys.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class applied to the root element.",
  },
  {
    name: "...props",
    type: "HTMLAttributes<HTMLDivElement>",
    defaultValue: "undefined",
    description: "Other supported HTML div attributes.",
  },
];

const itemProps: DocsProp[] = [
  {
    name: "id",
    type: "string | number",
    defaultValue: "undefined",
    description: "Optional item identifier, used as the default React key.",
  },
  {
    name: "name",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional activity author or item name.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Main activity description.",
  },
  {
    name: "timestamp",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional activity date or time.",
  },
  {
    name: "avatar",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional avatar content. Takes precedence over the icon.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional icon displayed when no avatar is provided. Defaults to a bullet.",
  },
  {
    name: "status",
    type: '"default" | "success" | "warning" | "danger" | "info"',
    defaultValue: '"default"',
    description: "Status variant applied to the activity item.",
  },
  {
    name: "content",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Additional content displayed below the activity description.",
  },
  {
    name: "href",
    type: "string",
    defaultValue: "undefined",
    description: "Makes the activity body an anchor linking to the specified URL.",
  },
  {
    name: "onClick",
    type: "() => void",
    defaultValue: "undefined",
    description: "Makes the activity body a button and invokes the callback when clicked.",
  },
];

export default function ActivityFeedDocumentation() {
  return (
    <div className="documentation-page activity-feed-documentation">
      <DocsPageHeader
        category="Data Display"
        title="Activity Feed"
        description="Display chronological activity, events, notifications, and updates in a structured feed. Supports status indicators, avatars, custom content, interactive items, and loading states."
        metadata={["Data Display", "Timeline", "Interactive"]}
      />

      <DocsSection
        number="01"
        title="Basic Activity Feed"
        description="Display a list of recent activities with names, descriptions, timestamps, and status indicators."
      >
        <DocsPreview
          title="Recent activities"
          description="A simple activity feed using the default item layout."
        >
          <div className="activity-feed-demo">
            <ActivityFeed
              title="Recent Activity"
              subtitle="Latest updates from your workspace"
              items={basicItems}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { ActivityFeed } from "@infinity/ui";

const items = [
  {
    id: 1,
    name: "Sarah Johnson",
    description: "created a new project",
    timestamp: "2 minutes ago",
    icon: "✚",
    status: "success",
  },
  {
    id: 2,
    name: "Michael Chen",
    description: "updated the project settings",
    timestamp: "15 minutes ago",
    icon: "⚙",
    status: "info",
  },
];

<ActivityFeed
  title="Recent Activity"
  subtitle="Latest updates from your workspace"
  items={items}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Activity Statuses"
        description="Use status variants to visually distinguish successful, informational, warning, and dangerous activities."
      >
        <DocsPreview
          title="Status variations"
          description="Each activity can define its own status."
        >
          <div className="activity-feed-demo">
            <ActivityFeed
              title="System Events"
              subtitle="Recent system and payment updates"
              items={statusItems}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Status configuration"
          code={`const items = [
  {
    name: "Payment received",
    description: "The payment was successfully processed.",
    status: "success",
    icon: "✓",
  },
  {
    name: "Order processing",
    description: "Your order is currently being processed.",
    status: "info",
    icon: "↻",
  },
  {
    name: "Pending approval",
    description: "This request is waiting for approval.",
    status: "warning",
    icon: "!",
  },
  {
    name: "Payment failed",
    description: "The transaction could not be completed.",
    status: "danger",
    icon: "×",
  },
];

<ActivityFeed items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Avatars"
        description="Provide custom avatar content for activities. When avatar is provided, it takes precedence over the icon."
      >
        <DocsPreview
          title="Activity with avatars"
          description="Use initials, images, or other React elements as avatar content."
        >
          <div className="activity-feed-demo">
            <ActivityFeed
              title="Team Activity"
              subtitle="Updates from your team members"
              items={avatarItems}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Avatar content"
          code={`const items = [
  {
    name: "Sarah Johnson",
    description: "uploaded a new document",
    timestamp: "5 minutes ago",
    avatar: <img src="/avatars/sarah.jpg" alt="Sarah" />,
  },
  {
    name: "Michael Chen",
    description: "assigned a task to you",
    timestamp: "20 minutes ago",
    avatar: <span>MC</span>,
  },
];

<ActivityFeed items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Additional Activity Content"
        description="Use the content property to display additional information below the activity description."
      >
        <DocsPreview
          title="Detailed activities"
          description="Activity entries can include custom React content."
        >
          <div className="activity-feed-demo">
            <ActivityFeed
              title="Order Updates"
              subtitle="Detailed order and project events"
              items={detailedItems}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom item content"
          code={`const items = [
  {
    name: "New order received",
    description: "Order #INV-2048 was placed successfully.",
    timestamp: "Today, 10:30 AM",
    status: "success",
    content: (
      <div>
        <strong>Order total: $249.00</strong>
        <p>Customer: Alex Morgan</p>
      </div>
    ),
  },
];

<ActivityFeed
  title="Order Updates"
  items={items}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Feed Sizes"
        description="Choose between small, medium, and large size variants."
      >
        <DocsPreview
          title="Size variations"
          description="The same activities displayed using different sizes."
        >
          <div className="activity-feed-size-grid">
            <div className="activity-feed-size-card">
              <span className="activity-feed-size-label">Small</span>
              <ActivityFeed
                size="sm"
                title="Small Feed"
                items={basicItems.slice(0, 2)}
              />
            </div>

            <div className="activity-feed-size-card">
              <span className="activity-feed-size-label">Medium</span>
              <ActivityFeed
                size="md"
                title="Medium Feed"
                items={basicItems.slice(0, 2)}
              />
            </div>

            <div className="activity-feed-size-card">
              <span className="activity-feed-size-label">Large</span>
              <ActivityFeed
                size="lg"
                title="Large Feed"
                items={basicItems.slice(0, 2)}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size variants"
          code={`<ActivityFeed size="sm" items={items} />
<ActivityFeed size="md" items={items} />
<ActivityFeed size="lg" items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Limit Displayed Items"
        description="Use maxItems to limit the number of entries displayed from the beginning of the supplied items array."
      >
        <DocsPreview
          title="Limited activity feed"
          description="Only the first three activities are displayed."
        >
          <div className="activity-feed-demo">
            <ActivityFeed
              title="Latest Activities"
              subtitle="Showing the three most recent entries"
              items={basicItems}
              maxItems={3}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Maximum items"
          code={`<ActivityFeed
  title="Latest Activities"
  items={items}
  maxItems={3}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Interactive Activities"
        description="An activity can navigate to a URL using href or execute a callback using onClick."
      >
        <DocsPreview
          title="Clickable activities"
          description="Click an item to trigger its associated action."
        >
          <div className="activity-feed-demo">
            <ActivityFeed
              title="Action Center"
              subtitle="Select an activity to interact"
              items={[
                {
                  id: 1,
                  name: "Project update",
                  description: "Open the project dashboard",
                  timestamp: "Just now",
                  icon: "↗",
                  status: "info",
                  href: "#project-dashboard",
                },
                {
                  id: 2,
                  name: "Review request",
                  description: "Click to review the pending request",
                  timestamp: "5 minutes ago",
                  icon: "✓",
                  status: "success",
                  onClick: () => {
                    alert("Review request selected.");
                  },
                },
              ]}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Interactive items"
          code={`const items = [
  {
    name: "Project update",
    description: "Open the project dashboard",
    href: "/dashboard",
  },
  {
    name: "Review request",
    description: "Click to review the pending request",
    onClick: () => {
      console.log("Review request selected");
    },
  },
];

<ActivityFeed items={items} />`}
        />

        <div className="activity-feed-note">
          <strong>Note:</strong> When both href and onClick are supplied,
          href takes precedence. Interactive behavior is applied to the
          activity body.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Loading State"
        description="Set loading to display four skeleton activity entries while data is being fetched."
      >
        <DocsPreview
          title="Loading activity"
          description="The loading state replaces the activity list with skeleton placeholders."
        >
          <div className="activity-feed-demo">
            <ActivityFeed
              title="Recent Activity"
              subtitle="Fetching the latest updates..."
              items={[]}
              loading
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Loading state"
          code={`<ActivityFeed
  title="Recent Activity"
  subtitle="Fetching the latest updates..."
  items={[]}
  loading
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Empty State"
        description="Customize the content displayed when the activity array contains no entries."
      >
        <DocsPreview
          title="No activities"
          description="The empty state can contain any ReactNode."
        >
          <div className="activity-feed-demo">
            <ActivityFeed
              title="Recent Activity"
              items={[]}
              emptyText={
                <div className="activity-feed-empty-custom">
                  <span className="activity-feed-empty-icon">◷</span>
                  <strong>Nothing to show yet</strong>
                  <span>Your recent activities will appear here.</span>
                </div>
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom empty state"
          code={`<ActivityFeed
  title="Recent Activity"
  items={[]}
  emptyText={
    <div>
      <strong>Nothing to show yet</strong>
      <p>Your recent activities will appear here.</p>
    </div>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Header and Footer"
        description="Control the header visibility and provide custom footer content."
      >
        <DocsPreview
          title="Custom footer"
          description="The footer is displayed after the activity list when the feed is not loading."
        >
          <div className="activity-feed-demo">
            <ActivityFeed
              title="Recent Activity"
              subtitle="Latest workspace updates"
              items={basicItems.slice(0, 2)}
              footer={
                <a
                  href="#all-activities"
                  className="activity-feed-footer-link"
                >
                  View all activities →
                </a>
              }
            />
          </div>
        </DocsPreview>

        <DocsPreview
          title="Without header"
          description="Use showHeader to display only the activity entries."
        >
          <div className="activity-feed-demo">
            <ActivityFeed
              items={basicItems.slice(0, 2)}
              showHeader={false}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Header and footer options"
          code={`<ActivityFeed
  items={items}
  showHeader={false}
  footer={
    <a href="/activities">
      View all activities
    </a>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Custom Item Rendering"
        description="Use renderItem to replace the default activity body content with your own ReactNode."
      >
        <DocsPreview
          title="Custom activity layout"
          description="Create a custom presentation for each activity."
        >
          <div className="activity-feed-demo">
            <ActivityFeed
              title="Deployment History"
              items={[
                {
                  id: 1,
                  name: "Production deployment",
                  description: "Version 2.5.0 deployed successfully",
                  timestamp: "10 minutes ago",
                  icon: "✓",
                  status: "success",
                },
                {
                  id: 2,
                  name: "Staging deployment",
                  description: "Version 2.5.0 deployed to staging",
                  timestamp: "1 hour ago",
                  icon: "↗",
                  status: "info",
                },
              ]}
              renderItem={(item) => (
                <div className="activity-feed-custom-item">
                  <strong>{item.name}</strong>
                  <span>{item.description}</span>
                  <span className="activity-feed-custom-badge">
                    {item.status ?? "default"}
                  </span>
                  <small>{item.timestamp}</small>
                </div>
              )}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom renderer"
          code={`<ActivityFeed
  title="Deployment History"
  items={items}
  renderItem={(item, index) => (
    <div>
      <strong>{item.name}</strong>
      <p>{item.description}</p>
      <span>{item.status}</span>
      <small>{item.timestamp}</small>
    </div>
  )}
/>`}
        />

        <div className="activity-feed-note">
          <strong>Important:</strong> renderItem replaces the default body
          content only. The surrounding activity visual, status class,
          and interactive wrapper are still rendered by ActivityFeed.
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="API Reference"
        description="Complete component and activity item properties."
      >
        <h3 className="activity-feed-subheading">ActivityFeed Props</h3>
        <DocsPropsTable props={activityProps} />

        <h3 className="activity-feed-subheading">ActivityFeedItem</h3>
        <DocsPropsTable props={itemProps} />
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage Guidelines"
        description="Recommendations for building clear and useful activity feeds."
      >
        <div className="activity-feed-guidelines">
          <div>
            <strong>Use meaningful timestamps</strong>
            <p>
              Display relative or absolute timestamps consistently so users
              can understand when events occurred.
            </p>
          </div>

          <div>
            <strong>Choose appropriate statuses</strong>
            <p>
              Use status variants to communicate the meaning of an event
              rather than relying only on icons.
            </p>
          </div>

          <div>
            <strong>Provide stable identifiers</strong>
            <p>
              Supply unique item IDs or an itemKey function when rendering
              dynamic activity collections.
            </p>
          </div>

          <div>
            <strong>Keep custom content focused</strong>
            <p>
              Use the content and renderItem properties for supplementary
              information without making activity entries unnecessarily long.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
