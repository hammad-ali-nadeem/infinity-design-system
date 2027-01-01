import {
  useState,
} from "react";
import {
  DashboardToolbar,
  Button,
  Input,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const dashboardToolbarProps: DocsProp[] = [
  {
    name: "start",
    type: "ReactNode",
    defaultValue: "—",
    description: "Content placed at the start of the primary toolbar row.",
  },
  {
    name: "center",
    type: "ReactNode",
    defaultValue: "—",
    description: "Content placed in the center section of the primary toolbar row.",
  },
  {
    name: "end",
    type: "ReactNode",
    defaultValue: "—",
    description: "Content placed at the end of the primary toolbar row.",
  },
  {
    name: "search",
    type: "ReactNode",
    defaultValue: "—",
    description: "Search content displayed in the secondary toolbar row.",
  },
  {
    name: "filters",
    type: "ReactNode",
    defaultValue: "—",
    description: "Filter controls displayed in the secondary toolbar row.",
  },
  {
    name: "actions",
    type: "ReactNode",
    defaultValue: "—",
    description: "Action content displayed in the secondary toolbar row.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the toolbar size.",
  },
  {
    name: "sticky",
    type: "boolean",
    defaultValue: "false",
    description: "Enables the sticky toolbar style.",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "true",
    description: "Enables the bordered toolbar style.",
  },
  {
    name: "wrap",
    type: "boolean",
    defaultValue: "true",
    description: "Enables the wrapping toolbar style.",
  },
  {
    name: "separator",
    type: "boolean",
    defaultValue: "false",
    description: "Enables the toolbar separator style.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: '"Dashboard toolbar"',
    description: "Accessible label assigned to the toolbar landmark.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS class applied to the toolbar.",
  },
];

export default function DashboardToolbarDocumentation() {
  const [searchValue, setSearchValue] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All status");

  return (
    <div className="documentation-page dashboard-toolbar-documentation">
      <DocsPageHeader
        category="Layout"
        title="Dashboard Toolbar"
        description="A flexible toolbar layout for dashboard pages, providing dedicated areas for navigation, search, filters, and actions."
        metadata={["Page layout", "Dashboard", "Toolbar"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Use the start, center, and end properties to arrange content across the primary toolbar row."
      >
        <DocsPreview title="Primary toolbar layout">
          <div className="dashboard-toolbar-demo-surface">
            <DashboardToolbar
              start={<strong className="dashboard-toolbar-demo-heading">Projects</strong>}
              center={
                <span className="dashboard-toolbar-demo-muted">
                  24 projects
                </span>
              }
              end={
                <Button variant="primary" size="sm">
                  New project
                </Button>
              }
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Basic toolbar"
          code={`import { DashboardToolbar, Button } from "@infinity/ui";

<DashboardToolbar
  start={<strong>Projects</strong>}
  center={<span>24 projects</span>}
  end={<Button variant="primary" size="sm">New project</Button>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Primary layout sections"
        description="The primary row provides independent start, center, and end content areas."
      >
        <DocsPreview title="Start, center, and end">
          <div className="dashboard-toolbar-demo-surface">
            <DashboardToolbar
              start={
                <div className="dashboard-toolbar-demo-group">
                  <strong>Orders</strong>
                  <span className="dashboard-toolbar-demo-count">128 records</span>
                </div>
              }
              center={
                <div className="dashboard-toolbar-demo-tabs">
                  <button type="button" className="is-active">All orders</button>
                  <button type="button">Pending</button>
                  <button type="button">Completed</button>
                </div>
              }
              end={
                <div className="dashboard-toolbar-demo-actions">
                  <Button variant="outline" size="sm">Export</Button>
                  <Button variant="primary" size="sm">Create order</Button>
                </div>
              }
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Primary sections"
          code={`<DashboardToolbar
  start={
    <div>
      <strong>Orders</strong>
      <span>128 records</span>
    </div>
  }
  center={
    <div className="toolbar-tabs">
      <button type="button">All orders</button>
      <button type="button">Pending</button>
      <button type="button">Completed</button>
    </div>
  }
  end={
    <div className="toolbar-actions">
      <Button variant="outline" size="sm">Export</Button>
      <Button variant="primary" size="sm">Create order</Button>
    </div>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Search, filters, and actions"
        description="Use the secondary row to group search fields, filter controls, and related actions."
      >
        <DocsPreview title="Secondary toolbar row">
          <div className="dashboard-toolbar-demo-surface">
            <DashboardToolbar
              start={<strong className="dashboard-toolbar-demo-heading">Customers</strong>}
              end={<span className="dashboard-toolbar-demo-muted">248 customers</span>}
              search={
                <Input
                  value={searchValue}
                  onChange={(event) => setSearchValue(event.target.value)}
                  placeholder="Search customers..."
                  aria-label="Search customers"
                />
              }
              filters={
                <select
                  className="dashboard-toolbar-demo-select"
                  value={selectedFilter}
                  onChange={(event) => setSelectedFilter(event.target.value)}
                  aria-label="Filter by status"
                >
                  <option>All status</option>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Pending</option>
                </select>
              }
              actions={
                <div className="dashboard-toolbar-demo-actions">
                  <Button variant="outline" size="sm">Reset</Button>
                  <Button variant="primary" size="sm">Apply</Button>
                </div>
              }
            />
            <p className="dashboard-toolbar-demo-feedback">
              Search: {searchValue || "None"} · Filter: {selectedFilter}
            </p>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Search, filters, and actions"
          code={`<DashboardToolbar
  search={
    <Input
      placeholder="Search customers..."
      aria-label="Search customers"
    />
  }
  filters={
    <select aria-label="Filter by status">
      <option>All status</option>
      <option>Active</option>
      <option>Inactive</option>
    </select>
  }
  actions={
    <div className="toolbar-actions">
      <Button variant="outline" size="sm">Reset</Button>
      <Button variant="primary" size="sm">Apply</Button>
    </div>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Combined toolbar"
        description="Combine both rows to build a complete dashboard toolbar with page context, search, filters, and actions."
      >
        <DocsPreview title="Complete dashboard toolbar">
          <div className="dashboard-toolbar-demo-surface">
            <DashboardToolbar
              start={
                <div className="dashboard-toolbar-demo-group">
                  <strong>Transactions</strong>
                  <span className="dashboard-toolbar-demo-count">This month</span>
                </div>
              }
              end={
                <Button variant="primary" size="sm">
                  Add transaction
                </Button>
              }
              search={
                <Input
                  placeholder="Search transactions..."
                  aria-label="Search transactions"
                />
              }
              filters={
                <div className="dashboard-toolbar-demo-filter-group">
                  <select className="dashboard-toolbar-demo-select" aria-label="Transaction type">
                    <option>All types</option>
                    <option>Income</option>
                    <option>Expense</option>
                  </select>
                  <select className="dashboard-toolbar-demo-select" aria-label="Transaction date">
                    <option>Any date</option>
                    <option>Today</option>
                    <option>This month</option>
                  </select>
                </div>
              }
              actions={<Button variant="outline" size="sm">Export</Button>}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Combined toolbar"
          code={`<DashboardToolbar
  start={<strong>Transactions</strong>}
  end={<Button variant="primary" size="sm">Add transaction</Button>}
  search={<Input placeholder="Search transactions..." />}
  filters={
    <div className="filter-group">
      <select aria-label="Transaction type">
        <option>All types</option>
        <option>Income</option>
        <option>Expense</option>
      </select>
      <select aria-label="Transaction date">
        <option>Any date</option>
        <option>Today</option>
        <option>This month</option>
      </select>
    </div>
  }
  actions={<Button variant="outline" size="sm">Export</Button>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Sizes"
        description="Choose a small, medium, or large toolbar size to match the density of your dashboard."
      >
        <DocsPreview title="Available sizes">
          <div className="dashboard-toolbar-demo-stack">
            <div className="dashboard-toolbar-demo-surface">
              <DashboardToolbar
                size="sm"
                start={<strong>Small toolbar</strong>}
                end={<Button size="sm" variant="outline">Action</Button>}
              />
            </div>
            <div className="dashboard-toolbar-demo-surface">
              <DashboardToolbar
                size="md"
                start={<strong>Medium toolbar</strong>}
                end={<Button size="sm" variant="outline">Action</Button>}
              />
            </div>
            <div className="dashboard-toolbar-demo-surface">
              <DashboardToolbar
                size="lg"
                start={<strong>Large toolbar</strong>}
                end={<Button size="sm" variant="outline">Action</Button>}
              />
            </div>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Size variants"
          code={`<DashboardToolbar size="sm" start={<strong>Small toolbar</strong>} />
<DashboardToolbar size="md" start={<strong>Medium toolbar</strong>} />
<DashboardToolbar size="lg" start={<strong>Large toolbar</strong>} />`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Border and separator"
        description="Use bordered to control the toolbar border style and separator to enable its separator style."
      >
        <DocsPreview title="Border options">
          <div className="dashboard-toolbar-demo-stack">
            <div className="dashboard-toolbar-demo-surface">
              <DashboardToolbar
                bordered
                start={<strong>Bordered toolbar</strong>}
                end={<Button size="sm" variant="outline">Action</Button>}
              />
            </div>
            <div className="dashboard-toolbar-demo-surface">
              <DashboardToolbar
                bordered={false}
                start={<strong>Borderless toolbar</strong>}
                end={<Button size="sm" variant="outline">Action</Button>}
              />
            </div>
          </div>
        </DocsPreview>
        <DocsPreview title="Separator enabled">
          <div className="dashboard-toolbar-demo-surface">
            <DashboardToolbar
              separator
              start={<strong>Toolbar with separator</strong>}
              end={<Button size="sm" variant="outline">Action</Button>}
              search={<Input placeholder="Search..." aria-label="Search" />}
              actions={<Button size="sm" variant="primary">Apply</Button>}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Border and separator"
          code={`<DashboardToolbar bordered start={<strong>Bordered</strong>} />

<DashboardToolbar bordered={false} start={<strong>Borderless</strong>} />

<DashboardToolbar
  separator
  start={<strong>Toolbar with separator</strong>}
  search={<Input placeholder="Search..." />}
  actions={<Button size="sm" variant="primary">Apply</Button>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Wrapping and sticky behavior"
        description="Use wrap to enable the wrapping style and sticky to enable the sticky style. Sticky positioning is most useful inside a page layout with a scrollable content area."
      >
        <DocsPreview title="Wrapping enabled">
          <div className="dashboard-toolbar-demo-surface">
            <DashboardToolbar
              wrap
              start={<strong>Wrapping toolbar</strong>}
              center={<span className="dashboard-toolbar-demo-muted">Additional toolbar content</span>}
              end={
                <div className="dashboard-toolbar-demo-actions">
                  <Button size="sm" variant="outline">Secondary</Button>
                  <Button size="sm" variant="primary">Primary</Button>
                </div>
              }
              search={<Input placeholder="Search records..." aria-label="Search records" />}
              filters={<select className="dashboard-toolbar-demo-select" aria-label="Status"><option>All statuses</option></select>}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Wrapping"
          code={`<DashboardToolbar
  wrap
  start={<strong>Wrapping toolbar</strong>}
  center={<span>Additional toolbar content</span>}
  end={<Button size="sm">Action</Button>}
  search={<Input placeholder="Search records..." />}
  filters={<select aria-label="Status"><option>All statuses</option></select>}
/>`}
        />
        <DocsPreview title="Sticky toolbar example">
          <div className="dashboard-toolbar-demo-scroll">
            <DashboardToolbar
              sticky
              start={<strong>Sticky toolbar</strong>}
              end={<Button size="sm" variant="primary">Create</Button>}
            />
            <div className="dashboard-toolbar-demo-scroll-content">
              Scroll this preview area to see the sticky toolbar behavior.
              <div>Dashboard content</div>
              <div>More dashboard content</div>
              <div>Additional dashboard content</div>
              <div>Continue scrolling</div>
            </div>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Sticky"
          code={`<DashboardToolbar
  sticky
  start={<strong>Sticky toolbar</strong>}
  end={<Button size="sm" variant="primary">Create</Button>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Accessibility"
        description="The toolbar renders with role=toolbar and an accessible label. Set ariaLabel to describe the toolbar's purpose."
      >
        <DocsPreview title="Custom accessible label">
          <div className="dashboard-toolbar-demo-surface">
            <DashboardToolbar
              ariaLabel="Customer list controls"
              start={<strong>Customer controls</strong>}
              search={<Input placeholder="Search customers..." aria-label="Search customers" />}
              actions={<Button size="sm" variant="primary">Add customer</Button>}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Accessible toolbar"
          code={`<DashboardToolbar
  ariaLabel="Customer list controls"
  start={<strong>Customer controls</strong>}
  search={
    <Input
      placeholder="Search customers..."
      aria-label="Search customers"
    />
  }
  actions={<Button size="sm" variant="primary">Add customer</Button>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="API reference"
        description="All supported DashboardToolbar properties."
      >
        <DocsPropsTable props={dashboardToolbarProps} />
      </DocsSection>

      <DocsSection
        number="10"
        title="Usage guidelines"
        description="Recommendations for consistent dashboard toolbar layouts."
      >
        <div className="dashboard-toolbar-guidelines">
          <div>
            <h4>Group related controls</h4>
            <p>Keep search, filters, and actions in their dedicated secondary row areas.</p>
          </div>
          <div>
            <h4>Use the primary row for context</h4>
            <p>Place page-level navigation, titles, counts, and primary actions in the start, center, and end areas.</p>
          </div>
          <div>
            <h4>Keep actions understandable</h4>
            <p>Use clear labels and avoid placing too many unrelated actions together.</p>
          </div>
          <div>
            <h4>Label the toolbar</h4>
            <p>Use a meaningful ariaLabel when the toolbar's purpose is not clear from its surrounding context.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}