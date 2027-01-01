import { useState } from "react";
import {
  DashboardPanel,
  Button,
  Badge,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const dashboardPanelProps: DocsProp[] = [
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "—",
    description: "Panel heading displayed in the default header.",
  },
  {
    name: "subtitle",
    type: "ReactNode",
    defaultValue: "—",
    description: "Secondary heading displayed below the title.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "—",
    description: "Supporting description displayed below the subtitle.",
  },
  {
    name: "header",
    type: "ReactNode",
    defaultValue: "—",
    description: "Custom header content. Replaces the default heading, actions, and extra content.",
  },
  {
    name: "actions",
    type: "ReactNode",
    defaultValue: "—",
    description: "Action content displayed in the default header.",
  },
  {
    name: "extra",
    type: "ReactNode",
    defaultValue: "—",
    description: "Additional header content displayed before actions.",
  },
  {
    name: "footer",
    type: "ReactNode",
    defaultValue: "—",
    description: "Footer content displayed below the panel body content.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "—",
    description: "Main panel body content.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the panel size.",
  },
  {
    name: "variant",
    type: '"default" | "subtle" | "outlined"',
    defaultValue: '"default"',
    description: "Controls the panel visual variant.",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "true",
    description: "Enables the panel border style.",
  },
  {
    name: "elevated",
    type: "boolean",
    defaultValue: "false",
    description: "Enables the elevated panel style.",
  },
  {
    name: "fullHeight",
    type: "boolean",
    defaultValue: "false",
    description: "Enables the full-height panel style.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "Displays loading content instead of the regular or empty body content.",
  },
  {
    name: "loadingContent",
    type: "ReactNode",
    defaultValue: "—",
    description: "Custom loading content. When omitted, the built-in skeleton is displayed.",
  },
  {
    name: "empty",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the empty state instead of children when not loading.",
  },
  {
    name: "emptyText",
    type: "ReactNode",
    defaultValue: '"No data available."',
    description: "Text displayed in the default empty state.",
  },
  {
    name: "emptyContent",
    type: "ReactNode",
    defaultValue: "—",
    description: "Custom empty state content. Takes precedence over emptyText.",
  },
  {
    name: "collapsible",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a control to collapse or expand the panel body.",
  },
  {
    name: "defaultCollapsed",
    type: "boolean",
    defaultValue: "false",
    description: "Sets the initial collapsed state when the collapsed prop is uncontrolled.",
  },
  {
    name: "collapsed",
    type: "boolean",
    defaultValue: "—",
    description: "Controls the collapsed state externally. When provided, the panel uses controlled mode.",
  },
  {
    name: "onCollapsedChange",
    type: "(collapsed: boolean) => void",
    defaultValue: "—",
    description: "Called when the collapse control is activated.",
  },
  {
    name: "showHeader",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether the panel header is displayed.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS class applied to the root element.",
  },
];

export default function DashboardPanelDocumentation() {
  const [controlledCollapsed, setControlledCollapsed] = useState(false);
  const [collapseMessage, setCollapseMessage] = useState("Panel is expanded.");

  return (
    <div className="documentation-page dashboard-panel-documentation">
      <DocsPageHeader
        category="Layout"
        title="Dashboard Panel"
        description="A flexible dashboard container for grouping related content with optional headings, actions, footers, loading states, empty states, and collapsible behavior."
        metadata={["Page layout", "Dashboard", "Content container"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Use DashboardPanel to group related dashboard content inside a consistent container."
      >
        <DocsPreview title="Basic panel">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel
              title="Overview"
              subtitle="Your workspace summary"
            >
              <div className="dashboard-panel-demo-content">
                <div>
                  <span className="dashboard-panel-demo-label">Total revenue</span>
                  <strong className="dashboard-panel-demo-value">$24,500</strong>
                </div>
                <div>
                  <span className="dashboard-panel-demo-label">Total orders</span>
                  <strong className="dashboard-panel-demo-value">1,284</strong>
                </div>
                <div>
                  <span className="dashboard-panel-demo-label">Customers</span>
                  <strong className="dashboard-panel-demo-value">856</strong>
                </div>
              </div>
            </DashboardPanel>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Basic usage"
          code={`import { DashboardPanel } from "@infinity/ui";

<DashboardPanel
  title="Overview"
  subtitle="Your workspace summary"
>
  <div>
    <h3>Total revenue</h3>
    <strong>$24,500</strong>
  </div>
</DashboardPanel>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Header content"
        description="Use title, subtitle, and description for a standard panel heading. Add extra and actions for additional header controls."
      >
        <DocsPreview title="Complete panel header">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel
              title="Recent orders"
              subtitle="Order activity"
              description="Monitor the latest orders received in your store."
              extra={<Badge variant="success">Live</Badge>}
              actions={
                <div className="dashboard-panel-demo-actions">
                  <Button size="sm" variant="outline">Export</Button>
                  <Button size="sm" variant="primary">View all</Button>
                </div>
              }
            >
              <div className="dashboard-panel-demo-placeholder">
                Recent order records will appear here.
              </div>
            </DashboardPanel>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Header properties"
          code={`<DashboardPanel
  title="Recent orders"
  subtitle="Order activity"
  description="Monitor the latest orders received in your store."
  extra={<Badge variant="success">Live</Badge>}
  actions={
    <>
      <Button size="sm" variant="outline">Export</Button>
      <Button size="sm" variant="primary">View all</Button>
    </>
  }
>
  <OrderList />
</DashboardPanel>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Custom header"
        description="Provide header to replace the default header content with your own custom composition."
      >
        <DocsPreview title="Custom header">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel
              header={
                <div className="dashboard-panel-demo-custom-header">
                  <div>
                    <strong>Sales performance</strong>
                    <span>Monthly business overview</span>
                  </div>
                  <Badge variant="info">Updated</Badge>
                </div>
              }
            >
              <div className="dashboard-panel-demo-content">
                <div>
                  <span className="dashboard-panel-demo-label">Revenue</span>
                  <strong className="dashboard-panel-demo-value">$18,420</strong>
                </div>
                <div>
                  <span className="dashboard-panel-demo-label">Growth</span>
                  <strong className="dashboard-panel-demo-value">+12.8%</strong>
                </div>
              </div>
            </DashboardPanel>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Custom header"
          code={`<DashboardPanel
  header={
    <div className="custom-panel-header">
      <div>
        <strong>Sales performance</strong>
        <span>Monthly business overview</span>
      </div>
      <Badge variant="info">Updated</Badge>
    </div>
  }
>
  <SalesSummary />
</DashboardPanel>`}
        />
        <p className="dashboard-panel-demo-note">
          When header is supplied, title, subtitle, description, actions, and extra are not rendered in the default header. The collapse control remains available when collapsible is enabled.
        </p>
      </DocsSection>

      <DocsSection
        number="04"
        title="Footer"
        description="Use footer to display supplementary information or actions below the panel content."
      >
        <DocsPreview title="Panel with footer">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel
              title="Team members"
              subtitle="Your active workspace members"
              footer={
                <div className="dashboard-panel-demo-footer">
                  <span>Showing 3 of 12 members</span>
                  <Button size="sm" variant="outline">View all members</Button>
                </div>
              }
            >
              <div className="dashboard-panel-demo-member-list">
                <div><span className="dashboard-panel-demo-avatar">AM</span><span>Alex Morgan</span><Badge variant="success">Active</Badge></div>
                <div><span className="dashboard-panel-demo-avatar">JD</span><span>Jordan Davis</span><Badge variant="success">Active</Badge></div>
                <div><span className="dashboard-panel-demo-avatar">SK</span><span>Sam Kim</span><Badge variant="warning">Pending</Badge></div>
              </div>
            </DashboardPanel>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Panel footer"
          code={`<DashboardPanel
  title="Team members"
  footer={
    <div className="panel-footer">
      <span>Showing 3 of 12 members</span>
      <Button size="sm" variant="outline">
        View all members
      </Button>
    </div>
  }
>
  <TeamMemberList />
</DashboardPanel>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Visual variants"
        description="Choose between default, subtle, and outlined panel variants."
      >
        <DocsPreview title="Panel variants">
          <div className="dashboard-panel-demo-variants">
            <DashboardPanel
              title="Default variant"
              variant="default"
            >
              <p className="dashboard-panel-demo-text">Standard panel appearance.</p>
            </DashboardPanel>
            <DashboardPanel
              title="Subtle variant"
              variant="subtle"
            >
              <p className="dashboard-panel-demo-text">Subtle panel appearance.</p>
            </DashboardPanel>
            <DashboardPanel
              title="Outlined variant"
              variant="outlined"
            >
              <p className="dashboard-panel-demo-text">Outlined panel appearance.</p>
            </DashboardPanel>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Variants"
          code={`<DashboardPanel variant="default" title="Default">
  Panel content
</DashboardPanel>

<DashboardPanel variant="subtle" title="Subtle">
  Panel content
</DashboardPanel>

<DashboardPanel variant="outlined" title="Outlined">
  Panel content
</DashboardPanel>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Size and appearance"
        description="Use size, bordered, elevated, and fullHeight to adapt the panel to different dashboard layouts."
      >
        <DocsPreview title="Panel sizes">
          <div className="dashboard-panel-demo-variants">
            <DashboardPanel size="sm" title="Small panel">
              <p className="dashboard-panel-demo-text">Compact panel content.</p>
            </DashboardPanel>
            <DashboardPanel size="md" title="Medium panel">
              <p className="dashboard-panel-demo-text">Standard panel content.</p>
            </DashboardPanel>
            <DashboardPanel size="lg" title="Large panel">
              <p className="dashboard-panel-demo-text">Spacious panel content.</p>
            </DashboardPanel>
          </div>
        </DocsPreview>
        <DocsPreview title="Appearance options">
          <div className="dashboard-panel-demo-variants">
            <DashboardPanel title="Borderless" bordered={false}>
              <p className="dashboard-panel-demo-text">Border disabled.</p>
            </DashboardPanel>
            <DashboardPanel title="Elevated" elevated>
              <p className="dashboard-panel-demo-text">Elevated appearance.</p>
            </DashboardPanel>
            <DashboardPanel title="Full height" fullHeight>
              <p className="dashboard-panel-demo-text">Full-height style enabled.</p>
            </DashboardPanel>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Size and appearance"
          code={`<DashboardPanel size="sm" title="Small panel">
  Content
</DashboardPanel>

<DashboardPanel size="md" title="Medium panel">
  Content
</DashboardPanel>

<DashboardPanel size="lg" title="Large panel">
  Content
</DashboardPanel>

<DashboardPanel bordered={false} title="Borderless">
  Content
</DashboardPanel>

<DashboardPanel elevated title="Elevated">
  Content
</DashboardPanel>

<DashboardPanel fullHeight title="Full height">
  Content
</DashboardPanel>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Loading state"
        description="Set loading to replace the panel body with the built-in skeleton. Use loadingContent to provide a custom loading presentation."
      >
        <DocsPreview title="Default loading state">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel
              title="Analytics overview"
              subtitle="Loading your dashboard data"
              loading
            >
              This content is not shown while loading.
            </DashboardPanel>
          </div>
        </DocsPreview>
        <DocsPreview title="Custom loading content">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel
              title="Reports"
              loading
              loadingContent={
                <div className="dashboard-panel-demo-custom-loading">
                  <span className="dashboard-panel-demo-spinner" />
                  <span>Preparing your report...</span>
                </div>
              }
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Loading"
          code={`<DashboardPanel
  title="Analytics overview"
  loading
/>

<DashboardPanel
  title="Reports"
  loading
  loadingContent={
    <div>
      <span>Preparing your report...</span>
    </div>
  }
/>`}
        />
        <p className="dashboard-panel-demo-note">
          Loading takes precedence over the empty state. The footer remains rendered while the panel is loading.
        </p>
      </DocsSection>

      <DocsSection
        number="08"
        title="Empty state"
        description="Use empty to show an empty state when there is no content to display. Customize it with emptyText or emptyContent."
      >
        <DocsPreview title="Default empty state">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel
              title="Recent activity"
              empty
            />
          </div>
        </DocsPreview>
        <DocsPreview title="Custom empty text">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel
              title="Notifications"
              empty
              emptyText="You don't have any notifications yet."
            />
          </div>
        </DocsPreview>
        <DocsPreview title="Custom empty content">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel
              title="Saved reports"
              empty
              emptyContent={
                <div className="dashboard-panel-demo-empty-custom">
                  <strong>No saved reports</strong>
                  <p>Create a report to see it listed here.</p>
                  <Button size="sm" variant="primary">Create report</Button>
                </div>
              }
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Empty state"
          code={`<DashboardPanel
  title="Recent activity"
  empty
/>

<DashboardPanel
  title="Notifications"
  empty
  emptyText="You don't have any notifications yet."
/>

<DashboardPanel
  title="Saved reports"
  empty
  emptyContent={
    <div>
      <strong>No saved reports</strong>
      <p>Create a report to see it listed here.</p>
      <Button size="sm">Create report</Button>
    </div>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Collapsible panel"
        description="Enable collapsible to display an expand/collapse control. Use defaultCollapsed to start with the panel collapsed."
      >
        <DocsPreview title="Interactive collapsible panel">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel
              title="System activity"
              subtitle="Click the control to collapse or expand this content."
              collapsible
            >
              <div className="dashboard-panel-demo-placeholder">
                <p>System status: Operational</p>
                <p>Last synchronization: 2 minutes ago</p>
                <p>Background jobs: Running</p>
              </div>
            </DashboardPanel>
          </div>
        </DocsPreview>
        <DocsPreview title="Initially collapsed">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel
              title="Advanced settings"
              collapsible
              defaultCollapsed
            >
              <div className="dashboard-panel-demo-placeholder">
                Advanced configuration options are displayed here.
              </div>
            </DashboardPanel>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Collapsible panel"
          code={`<DashboardPanel
  title="System activity"
  collapsible
>
  <SystemActivity />
</DashboardPanel>

<DashboardPanel
  title="Advanced settings"
  collapsible
  defaultCollapsed
>
  <AdvancedSettings />
</DashboardPanel>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Controlled collapse state"
        description="Use collapsed and onCollapsedChange when the parent needs to control the panel's expanded or collapsed state."
      >
        <DocsPreview title="Controlled panel">
          <div className="dashboard-panel-demo-surface">
            <div className="dashboard-panel-demo-controlled-actions">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setControlledCollapsed(false)}
              >
                Expand externally
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setControlledCollapsed(true)}
              >
                Collapse externally
              </Button>
            </div>
            <DashboardPanel
              title="Controlled dashboard panel"
              subtitle="Its state is managed by the parent component."
              collapsible
              collapsed={controlledCollapsed}
              onCollapsedChange={(next) => {
                setControlledCollapsed(next);
                setCollapseMessage(next ? "Panel is collapsed." : "Panel is expanded.");
              }}
            >
              <div className="dashboard-panel-demo-placeholder">
                This content is controlled by the parent state.
              </div>
            </DashboardPanel>
            <p className="dashboard-panel-demo-feedback">{collapseMessage}</p>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Controlled collapse"
          code={`const [collapsed, setCollapsed] = useState(false);

<DashboardPanel
  title="Controlled dashboard panel"
  collapsible
  collapsed={collapsed}
  onCollapsedChange={setCollapsed}
>
  <DashboardContent />
</DashboardPanel>`}
        />
        <p className="dashboard-panel-demo-note">
          When collapsed is provided, the panel is controlled. Update the collapsed state in onCollapsedChange to make the toggle take effect.
        </p>
      </DocsSection>

      <DocsSection
        number="11"
        title="Header visibility"
        description="Set showHeader to false to hide the header while retaining the panel body."
      >
        <DocsPreview title="Header hidden">
          <div className="dashboard-panel-demo-surface">
            <DashboardPanel showHeader={false}>
              <div className="dashboard-panel-demo-placeholder">
                Panel content without a header.
              </div>
            </DashboardPanel>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Hide header"
          code={`<DashboardPanel showHeader={false}>
  <DashboardContent />
</DashboardPanel>`}
        />
        <p className="dashboard-panel-demo-note">
          Hiding the header also hides its collapse control, even when collapsible is enabled.
        </p>
      </DocsSection>

      <DocsSection
        number="12"
        title="API reference"
        description="All supported DashboardPanel properties."
      >
        <DocsPropsTable props={dashboardPanelProps} />
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage guidelines"
        description="Recommendations for building consistent dashboard panel layouts."
      >
        <div className="dashboard-panel-guidelines">
          <div>
            <h4>Group related content</h4>
            <p>Use a panel to keep related metrics, tables, charts, and controls together.</p>
          </div>
          <div>
            <h4>Keep headers concise</h4>
            <p>Use a clear title and only include supporting information that helps users understand the content.</p>
          </div>
          <div>
            <h4>Use states appropriately</h4>
            <p>Use loading while data is being retrieved and empty when there is no content to display.</p>
          </div>
          <div>
            <h4>Control collapse when needed</h4>
            <p>Use controlled state when other page controls need to expand or collapse the panel.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}