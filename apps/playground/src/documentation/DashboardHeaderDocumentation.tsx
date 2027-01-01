import { useState } from "react";
import {
  DashboardHeader,
  Badge,
  Button,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const dashboardHeaderProps: DocsProp[] = [
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Primary heading displayed as the page h1.",
  },
  {
    name: "subtitle",
    type: "ReactNode",
    defaultValue: "—",
    description: "Optional secondary heading below the title.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "—",
    description: "Supporting description displayed below the subtitle.",
  },
  {
    name: "breadcrumbs",
    type: "ReactNode",
    defaultValue: "—",
    description: "Breadcrumb content displayed above the main header.",
  },
  {
    name: "backButton",
    type: "ReactNode",
    defaultValue: "—",
    description: "Custom back control. When provided, it takes precedence over the built-in back button.",
  },
  {
    name: "backLabel",
    type: "ReactNode",
    defaultValue: '"Back"',
    description: "Label for the built-in back button.",
  },
  {
    name: "onBack",
    type: "() => void",
    defaultValue: "—",
    description: "Click handler for the built-in back button. Also enables the back button.",
  },
  {
    name: "badge",
    type: "ReactNode",
    defaultValue: "—",
    description: "Content displayed beside the title, such as a status badge.",
  },
  {
    name: "metadata",
    type: "ReactNode",
    defaultValue: "—",
    description: "Additional information displayed below the description.",
  },
  {
    name: "actions",
    type: "ReactNode",
    defaultValue: "—",
    description: "Action content displayed alongside the main heading.",
  },
  {
    name: "extra",
    type: "ReactNode",
    defaultValue: "—",
    description: "Additional content displayed below the main header row.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the header size.",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "false",
    description: "Adds the bordered header style.",
  },
  {
    name: "align",
    type: '"start" | "center"',
    defaultValue: '"start"',
    description: "Controls the heading alignment.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS class applied to the header.",
  },
];

export default function DashboardHeaderDocumentation() {
  const [backMessage, setBackMessage] = useState("No back action triggered yet.");

  return (
    <div className="documentation-page dashboard-header-documentation">
      <DocsPageHeader
        category="Layout"
        title="Dashboard Header"
        description="A flexible page header for dashboards and application screens, with support for navigation, contextual information, status indicators, and page actions."
        metadata={["Page layout", "Navigation", "Dashboard"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Start with a title and optionally add a subtitle or description to establish the page context."
      >
        <DocsPreview title="Basic dashboard header">
          <div className="dashboard-header-demo-surface">
            <DashboardHeader
              title="Dashboard"
              subtitle="Welcome back"
              description="Here's an overview of your workspace and recent activity."
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Basic usage"
          code={`import { DashboardHeader } from "@infinity/ui";

<DashboardHeader
  title="Dashboard"
  subtitle="Welcome back"
  description="Here's an overview of your workspace and recent activity."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Breadcrumbs and back navigation"
        description="Use breadcrumbs to show the current page hierarchy. The built-in back button is enabled when onBack is provided."
      >
        <DocsPreview title="Breadcrumbs and back button">
          <div className="dashboard-header-demo-surface">
            <DashboardHeader
              breadcrumbs={
                <div className="dashboard-header-demo-breadcrumbs">
                  <span>Workspace</span>
                  <span aria-hidden="true">/</span>
                  <span>Projects</span>
                  <span aria-hidden="true">/</span>
                  <strong>Project details</strong>
                </div>
              }
              onBack={() => setBackMessage("Back button clicked.")}
              title="Project details"
              subtitle="Website redesign"
              description="Manage project information, team members, and progress."
            />
            <p className="dashboard-header-demo-feedback">{backMessage}</p>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Breadcrumbs and back navigation"
          code={`<DashboardHeader
  breadcrumbs={
    <nav aria-label="Breadcrumb">
      <a href="/workspace">Workspace</a>
      {" / "}
      <a href="/workspace/projects">Projects</a>
      {" / "}
      <span>Project details</span>
    </nav>
  }
  onBack={() => window.history.back()}
  title="Project details"
  subtitle="Website redesign"
  description="Manage project information, team members, and progress."
/>`}
        />
        <DocsPreview title="Custom back button">
          <div className="dashboard-header-demo-surface">
            <DashboardHeader
              backButton={
                <button
                  type="button"
                  className="dashboard-header-custom-back"
                  onClick={() => setBackMessage("Custom back button clicked.")}
                >
                  ← Return to projects
                </button>
              }
              title="Edit project"
              subtitle="Project settings"
            />
            <p className="dashboard-header-demo-feedback">{backMessage}</p>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Custom back button"
          code={`<DashboardHeader
  backButton={
    <button type="button" onClick={handleBack}>
      ← Return to projects
    </button>
  }
  title="Edit project"
  subtitle="Project settings"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Badge and metadata"
        description="Place a badge beside the title and use metadata for supplementary page information."
      >
        <DocsPreview title="Status and metadata">
          <div className="dashboard-header-demo-surface">
            <DashboardHeader
              title="Order management"
              badge={<Badge variant="success">Active</Badge>}
              subtitle="Manage and track customer orders"
              description="Review order details, fulfillment status, and payment information."
              metadata={
                <div className="dashboard-header-demo-metadata">
                  <span>Last updated: Today, 10:30 AM</span>
                  <span>•</span>
                  <span>12 team members</span>
                  <span>•</span>
                  <span>Workspace: Main</span>
                </div>
              }
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Badge and metadata"
          code={`<DashboardHeader
  title="Order management"
  badge={<Badge variant="success">Active</Badge>}
  subtitle="Manage and track customer orders"
  description="Review order details, fulfillment status, and payment information."
  metadata={
    <div>
      <span>Last updated: Today, 10:30 AM</span>
      <span> • </span>
      <span>12 team members</span>
    </div>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Header actions"
        description="Place primary and secondary page actions alongside the heading."
      >
        <DocsPreview title="Header with actions">
          <div className="dashboard-header-demo-surface">
            <DashboardHeader
              title="Customers"
              subtitle="Manage your customer directory"
              description="View customer records and manage account information."
              actions={
                <div className="dashboard-header-demo-actions">
                  <Button variant="outline">Export</Button>
                  <Button variant="primary">Add customer</Button>
                </div>
              }
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Header actions"
          code={`<DashboardHeader
  title="Customers"
  subtitle="Manage your customer directory"
  description="View customer records and manage account information."
  actions={
    <div className="header-actions">
      <Button variant="outline">Export</Button>
      <Button variant="primary">Add customer</Button>
    </div>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Extra content"
        description="Use extra for content that belongs beneath the main heading and action row, such as tabs, filters, or summary controls."
      >
        <DocsPreview title="Header with extra content">
          <div className="dashboard-header-demo-surface">
            <DashboardHeader
              title="Analytics"
              subtitle="Performance overview"
              actions={<Button variant="primary">Download report</Button>}
              extra={
                <div className="dashboard-header-demo-extra">
                  <button type="button" className="is-active">Overview</button>
                  <button type="button">Traffic</button>
                  <button type="button">Conversions</button>
                  <button type="button">Revenue</button>
                </div>
              }
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Extra content"
          code={`<DashboardHeader
  title="Analytics"
  subtitle="Performance overview"
  actions={<Button variant="primary">Download report</Button>}
  extra={
    <div className="header-tabs">
      <button type="button">Overview</button>
      <button type="button">Traffic</button>
      <button type="button">Conversions</button>
      <button type="button">Revenue</button>
    </div>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Sizes"
        description="Choose a compact, standard, or spacious header size."
      >
        <DocsPreview title="Available sizes">
          <div className="dashboard-header-demo-stack">
            <div className="dashboard-header-demo-surface">
              <DashboardHeader
                size="sm"
                title="Small header"
                subtitle="Compact page heading"
              />
            </div>
            <div className="dashboard-header-demo-surface">
              <DashboardHeader
                size="md"
                title="Medium header"
                subtitle="Standard page heading"
              />
            </div>
            <div className="dashboard-header-demo-surface">
              <DashboardHeader
                size="lg"
                title="Large header"
                subtitle="Prominent page heading"
              />
            </div>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Size variants"
          code={`<DashboardHeader size="sm" title="Small header" />
<DashboardHeader size="md" title="Medium header" />
<DashboardHeader size="lg" title="Large header" />`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Alignment and border"
        description="Center the heading content or add a border to visually separate the header from the page content."
      >
        <DocsPreview title="Alignment options">
          <div className="dashboard-header-demo-stack">
            <div className="dashboard-header-demo-surface">
              <DashboardHeader
                title="Start aligned"
                subtitle="Default heading alignment"
                align="start"
              />
            </div>
            <div className="dashboard-header-demo-surface">
              <DashboardHeader
                title="Center aligned"
                subtitle="Centered heading content"
                align="center"
              />
            </div>
          </div>
        </DocsPreview>
        <DocsPreview title="Bordered header">
          <div className="dashboard-header-demo-surface">
            <DashboardHeader
              title="Settings"
              subtitle="Configure your workspace"
              bordered
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Alignment and border"
          code={`<DashboardHeader
  title="Start aligned"
  align="start"
/>

<DashboardHeader
  title="Center aligned"
  align="center"
/>

<DashboardHeader
  title="Settings"
  subtitle="Configure your workspace"
  bordered
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="API reference"
        description="All supported DashboardHeader properties."
      >
        <DocsPropsTable props={dashboardHeaderProps} />
      </DocsSection>

      <DocsSection
        number="09"
        title="Usage guidelines"
        description="Recommendations for consistent page header composition."
      >
        <div className="dashboard-header-guidelines">
          <div>
            <h4>Use a clear title</h4>
            <p>Keep the title concise and make it identify the current page or workspace area.</p>
          </div>
          <div>
            <h4>Keep actions focused</h4>
            <p>Place the most relevant page-level actions in the actions slot. Avoid overcrowding the heading.</p>
          </div>
          <div>
            <h4>Use metadata sparingly</h4>
            <p>Show only useful supporting information, such as update time, ownership, or record counts.</p>
          </div>
          <div>
            <h4>Choose the right navigation</h4>
            <p>Use breadcrumbs for page hierarchy and the back control when returning to the previous context is useful.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}