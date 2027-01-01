import { useState } from "react";
import { Tabs } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems = [
  {
    value: "overview",
    label: "Overview",
    content: (
      <div className="infinity-doc-tabs-content">
        <strong>Overview</strong>
        <p>View a summary of your workspace and its current activity.</p>
      </div>
    ),
  },
  {
    value: "analytics",
    label: "Analytics",
    content: (
      <div className="infinity-doc-tabs-content">
        <strong>Analytics</strong>
        <p>Explore performance metrics and usage statistics.</p>
      </div>
    ),
  },
  {
    value: "settings",
    label: "Settings",
    content: (
      <div className="infinity-doc-tabs-content">
        <strong>Settings</strong>
        <p>Manage your workspace preferences and configuration.</p>
      </div>
    ),
  },
];

const tabsProps: DocsProp[] = [
  {
    name: "items",
    type: "TabItem[]",
    defaultValue: "Required",
    description:
      "Array of tabs. Each item contains a unique value, label, content, and optional icon and disabled state.",
  },
  {
    name: "value",
    type: "string",
    defaultValue: "undefined",
    description:
      "Active tab value for controlled usage. When supplied, the parent manages the selected tab.",
  },
  {
    name: "defaultValue",
    type: "string",
    defaultValue: "First enabled tab value",
    description:
      "Initial active tab value for uncontrolled usage. Ignored when value is supplied.",
  },
  {
    name: "onValueChange",
    type: "(value: string) => void",
    defaultValue: "undefined",
    description: "Callback invoked when a different enabled tab is selected.",
  },
  {
    name: "orientation",
    type: '"horizontal" | "vertical"',
    defaultValue: '"horizontal"',
    description: "Controls the direction of the tab list.",
  },
  {
    name: "variant",
    type: '"default" | "pills" | "underline"',
    defaultValue: '"underline"',
    description: "Controls the visual style of the tab triggers.",
  },
  {
    name: "color",
    type: '"default" | "info" | "success" | "danger"',
    defaultValue: '"default"',
    description: "Sets the color scheme used by the tabs.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Applies the full-width layout class to the tabs container.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the root element.",
  },
];

const tabItemProps: DocsProp[] = [
  {
    name: "value",
    type: "string",
    defaultValue: "Required",
    description: "Unique identifier used to select and associate a tab with its panel.",
  },
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Content displayed inside the tab trigger.",
  },
  {
    name: "content",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Content displayed inside the associated tab panel.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional icon displayed before the tab label.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents the tab from being selected or focused through tab-list keyboard navigation.",
  },
];

export default function TabsDocumentation() {
  const [controlledValue, setControlledValue] = useState("overview");

  const iconItems = [
    {
      value: "dashboard",
      label: "Dashboard",
      icon: <span aria-hidden="true">▦</span>,
      content: (
        <div className="infinity-doc-tabs-content">
          <strong>Dashboard</strong>
          <p>Your dashboard overview and activity.</p>
        </div>
      ),
    },
    {
      value: "messages",
      label: "Messages",
      icon: <span aria-hidden="true">✉</span>,
      content: (
        <div className="infinity-doc-tabs-content">
          <strong>Messages</strong>
          <p>Your recent messages and conversations.</p>
        </div>
      ),
    },
    {
      value: "profile",
      label: "Profile",
      icon: <span aria-hidden="true">◉</span>,
      content: (
        <div className="infinity-doc-tabs-content">
          <strong>Profile</strong>
          <p>Your account profile information.</p>
        </div>
      ),
    },
  ];

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Navigation"
        title="Tabs"
        description="Tabs organize related content into separate panels, allowing users to switch between sections without leaving the current context."
        metadata={["Navigation component", "Keyboard accessible"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Provide an array of tab items. The first enabled tab is selected by default unless defaultValue is specified."
      >
        <DocsPreview title="Basic tabs">
          <Tabs items={basicItems} />
        </DocsPreview>

        <DocsCodeBlock
          title="Basic example"
          code={`import { Tabs } from "@infinity/ui";

const items = [
  {
    value: "overview",
    label: "Overview",
    content: <p>Overview content.</p>,
  },
  {
    value: "analytics",
    label: "Analytics",
    content: <p>Analytics content.</p>,
  },
  {
    value: "settings",
    label: "Settings",
    content: <p>Settings content.</p>,
  },
];

export function Example() {
  return <Tabs items={items} />;
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose between default, pill-style, and underline tab appearances."
      >
        <DocsPreview title="Available variants">
          <div className="infinity-doc-tabs-group">
            <div className="infinity-doc-example-label">Underline</div>
            <Tabs items={basicItems} variant="underline" />

            <div className="infinity-doc-example-label">Default</div>
            <Tabs items={basicItems} variant="default" />

            <div className="infinity-doc-example-label">Pills</div>
            <Tabs items={basicItems} variant="pills" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<Tabs items={items} variant="underline" />
<Tabs items={items} variant="default" />
<Tabs items={items} variant="pills" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Colors"
        description="Apply a color scheme to communicate different interface contexts or match your design."
      >
        <DocsPreview title="Available colors">
          <div className="infinity-doc-tabs-group">
            <div className="infinity-doc-example-label">Default</div>
            <Tabs items={basicItems} color="default" />

            <div className="infinity-doc-example-label">Info</div>
            <Tabs items={basicItems} color="info" />

            <div className="infinity-doc-example-label">Success</div>
            <Tabs items={basicItems} color="success" />

            <div className="infinity-doc-example-label">Danger</div>
            <Tabs items={basicItems} color="danger" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Color examples"
          code={`<Tabs items={items} color="default" />
<Tabs items={items} color="info" />
<Tabs items={items} color="success" />
<Tabs items={items} color="danger" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Horizontal and vertical orientation"
        description="Use horizontal tabs for conventional page sections or vertical tabs for side-oriented navigation."
      >
        <DocsPreview title="Orientation options">
          <div className="infinity-doc-tabs-group">
            <div className="infinity-doc-example-label">Horizontal</div>
            <Tabs items={basicItems} orientation="horizontal" />

            <div className="infinity-doc-example-label">Vertical</div>
            <div className="infinity-doc-tabs-vertical-demo">
              <Tabs items={basicItems} orientation="vertical" />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Orientation examples"
          code={`<Tabs items={items} orientation="horizontal" />
<Tabs items={items} orientation="vertical" />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Tabs with icons"
        description="Add an optional icon to each tab item. The icon is displayed before its label."
      >
        <DocsPreview title="Icon tabs">
          <Tabs items={iconItems} />
        </DocsPreview>

        <DocsCodeBlock
          title="Icon example"
          code={`const items = [
  {
    value: "dashboard",
    label: "Dashboard",
    icon: <DashboardIcon />,
    content: <DashboardContent />,
  },
  {
    value: "messages",
    label: "Messages",
    icon: <MessageIcon />,
    content: <MessagesContent />,
  },
];

<Tabs items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Disabled tabs"
        description="Set disabled on individual tab items to prevent users from selecting them."
      >
        <DocsPreview title="Disabled tab">
          <Tabs
            items={[
              {
                value: "general",
                label: "General",
                content: <p>General settings content.</p>,
              },
              {
                value: "billing",
                label: "Billing",
                content: <p>Billing settings content.</p>,
                disabled: true,
              },
              {
                value: "security",
                label: "Security",
                content: <p>Security settings content.</p>,
              },
            ]}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled item example"
          code={`const items = [
  {
    value: "general",
    label: "General",
    content: <GeneralSettings />,
  },
  {
    value: "billing",
    label: "Billing",
    content: <BillingSettings />,
    disabled: true,
  },
  {
    value: "security",
    label: "Security",
    content: <SecuritySettings />,
  },
];

<Tabs items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Full-width tabs"
        description="Use fullWidth to apply the component's full-width layout styling."
      >
        <DocsPreview title="Full-width tabs">
          <Tabs items={basicItems} fullWidth />
        </DocsPreview>

        <DocsCodeBlock
          title="Full-width example"
          code={`<Tabs
  items={items}
  fullWidth
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Initial selected tab"
        description="Use defaultValue to choose the initially selected tab in uncontrolled mode."
      >
        <DocsPreview title="Initial tab selection">
          <Tabs items={basicItems} defaultValue="analytics" />
        </DocsPreview>

        <DocsCodeBlock
          title="Default value example"
          code={`<Tabs
  items={items}
  defaultValue="analytics"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Controlled tabs"
        description="Manage the active tab in the parent component using value and onValueChange."
      >
        <DocsPreview title="Controlled selection">
          <div className="infinity-doc-tabs-controlled">
            <div className="infinity-doc-tabs-status">
              Selected tab: <strong>{controlledValue}</strong>
            </div>

            <Tabs
              items={basicItems}
              value={controlledValue}
              onValueChange={setControlledValue}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled example"
          code={`import { useState } from "react";
import { Tabs } from "@infinity/ui";

export function Example() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <Tabs
      items={items}
      value={activeTab}
      onValueChange={setActiveTab}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Keyboard navigation"
        description="Tabs support keyboard navigation using arrow keys, Home, and End."
      >
        <div className="infinity-doc-api-note">
          <strong>Keyboard controls</strong>
          <ul>
            <li>
              <kbd>Arrow Right</kbd> and <kbd>Arrow Left</kbd> move between
              enabled tabs in horizontal orientation.
            </li>
            <li>
              <kbd>Arrow Down</kbd> and <kbd>Arrow Up</kbd> move between
              enabled tabs in vertical orientation.
            </li>
            <li>
              <kbd>Home</kbd> selects the first enabled tab.
            </li>
            <li>
              <kbd>End</kbd> selects the last enabled tab.
            </li>
          </ul>
          Arrow navigation wraps from the last enabled tab to the first and
          from the first to the last. Moving with these keys also selects
          the focused tab.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Accessibility"
        description="The component provides tab-list, tab, and tab-panel semantics with linked identifiers."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Tab list</strong>
            <p>
              The tab triggers are grouped in an element with role="tablist"
              and an aria-orientation value.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Tab triggers</strong>
            <p>
              Each trigger uses role="tab", aria-selected, and aria-controls
              to identify its active state and associated panel.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Tab panels</strong>
            <p>
              Each panel uses role="tabpanel" and aria-labelledby to connect
              it to its corresponding tab.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keyboard focus</strong>
            <p>
              The active tab is included in the normal tab sequence. Arrow
              keys, Home, and End move focus and selection between enabled
              tabs.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="API reference"
        description="Complete properties supported by Tabs and its tab item configuration."
      >
        <h3 className="infinity-doc-subheading">Tabs props</h3>
        <DocsPropsTable props={tabsProps} />

        <h3 className="infinity-doc-subheading">TabItem properties</h3>
        <DocsPropsTable props={tabItemProps} />
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage guidelines"
        description="Keep tab navigation clear and use it to organize closely related content."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Group related content</strong>
            <p>
              Use tabs for sections that belong to the same context rather
              than unrelated destinations.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use concise labels</strong>
            <p>
              Keep tab labels short and descriptive so users can identify
              each section quickly.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep tab values unique</strong>
            <p>
              Each item should have a unique value to ensure correct
              selection and tab-panel associations.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose orientation carefully</strong>
            <p>
              Use horizontal tabs for top-level content sections and
              vertical tabs when the available layout supports a side
              navigation arrangement.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}