
import { useState } from "react";
import {
  TreeNavigation,
  type TreeNavigationItem,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems: TreeNavigationItem[] = [
  {
    id: "getting-started",
    label: "Getting Started",
    icon: "📘",
    children: [
      { id: "introduction", label: "Introduction" },
      { id: "installation", label: "Installation" },
      { id: "quick-start", label: "Quick Start" },
    ],
  },
  {
    id: "components",
    label: "Components",
    icon: "🧩",
    children: [
      { id: "general", label: "General" },
      { id: "layout", label: "Layout" },
      {
        id: "navigation",
        label: "Navigation",
        children: [
          { id: "breadcrumbs", label: "Breadcrumbs" },
          { id: "tree-navigation", label: "Tree Navigation" },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    icon: "📂",
    children: [
      { id: "documentation", label: "Documentation" },
      { id: "support", label: "Support" },
    ],
  },
];

const badgeItems: TreeNavigationItem[] = [
  {
    id: "projects",
    label: "Projects",
    icon: "📁",
    badge: "12",
    children: [
      { id: "active-projects", label: "Active", badge: "8" },
      { id: "archived-projects", label: "Archived", badge: "4" },
    ],
  },
  {
    id: "tasks",
    label: "Tasks",
    icon: "📋",
    badge: "5",
    children: [
      { id: "pending-tasks", label: "Pending", badge: "3" },
      { id: "completed-tasks", label: "Completed", badge: "2" },
    ],
  },
];

const disabledItems: TreeNavigationItem[] = [
  {
    id: "available",
    label: "Available section",
    children: [
      { id: "available-overview", label: "Overview" },
      { id: "available-details", label: "Details" },
    ],
  },
  {
    id: "restricted",
    label: "Restricted section",
    disabled: true,
    children: [
      { id: "restricted-settings", label: "Settings" },
    ],
  },
  {
    id: "disabled-page",
    label: "Disabled page",
    disabled: true,
  },
];

const linkItems: TreeNavigationItem[] = [
  {
    id: "website",
    label: "Website",
    href: "https://example.com",
    icon: "🌐",
  },
  {
    id: "products",
    label: "Products",
    icon: "📦",
    children: [
      {
        id: "product-one",
        label: "Product One",
        href: "https://example.com/products/one",
      },
      {
        id: "product-two",
        label: "Product Two",
        href: "https://example.com/products/two",
      },
    ],
  },
];

const componentProps: DocsProp[] = [
  {
    name: "items",
    type: "TreeNavigationItem[]",
    defaultValue: "—",
    description: "Hierarchical items displayed in the navigation tree.",
  },
  {
    name: "activeItemId",
    type: "string",
    defaultValue: "undefined",
    description: "ID of the currently active item.",
  },
  {
    name: "expandedIds",
    type: "string[]",
    defaultValue: "undefined",
    description: "Controlled list of expanded item IDs.",
  },
  {
    name: "defaultExpandedIds",
    type: "string[]",
    defaultValue: "[]",
    description: "Initial expanded item IDs for uncontrolled usage.",
  },
  {
    name: "onItemSelect",
    type: "(item: TreeNavigationItem) => void",
    defaultValue: "undefined",
    description: "Called when an enabled item is selected.",
  },
  {
    name: "onExpandedChange",
    type: "(expandedIds: string[]) => void",
    defaultValue: "undefined",
    description: "Called when the expanded item IDs change.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: '"Tree navigation"',
    description: "Accessible label for the navigation landmark.",
  },
  {
    name: "indent",
    type: "number",
    defaultValue: "16",
    description: "Indentation in pixels applied per nesting level.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the navigation element.",
  },
];

const itemProps: DocsProp[] = [
  {
    name: "id",
    type: "string",
    defaultValue: "—",
    description: "Unique identifier for the item.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "—",
    description: "Text displayed for the item.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional icon displayed before the label.",
  },
  {
    name: "href",
    type: "string",
    defaultValue: "undefined",
    description: "Optional destination URL. When provided, the item renders as a link.",
  },
  {
    name: "badge",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional content displayed as a badge.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents the item from being selected or expanded.",
  },
  {
    name: "children",
    type: "TreeNavigationItem[]",
    defaultValue: "undefined",
    description: "Nested child items.",
  },
];

export default function TreeNavigationDocumentation() {
  const [selectedItem, setSelectedItem] = useState("None");
  const [controlledExpanded, setControlledExpanded] = useState<string[]>([
    "controlled-root",
  ]);

  const controlledItems: TreeNavigationItem[] = [
    {
      id: "controlled-root",
      label: "Workspace",
      icon: "🏢",
      children: [
        {
          id: "controlled-projects",
          label: "Projects",
          icon: "📁",
          children: [
            { id: "controlled-project-one", label: "Project One" },
            { id: "controlled-project-two", label: "Project Two" },
          ],
        },
        { id: "controlled-team", label: "Team" },
      ],
    },
    {
      id: "controlled-settings",
      label: "Settings",
      icon: "⚙️",
      children: [
        { id: "controlled-profile", label: "Profile" },
        { id: "controlled-preferences", label: "Preferences" },
      ],
    },
  ];

  return (
    <div className="infinity-doc-page infinity-doc-tree-navigation">
      <DocsPageHeader
        category="Navigation"
        title="Tree Navigation"
        description="A hierarchical navigation component for displaying nested pages, categories, folders, and structured content."
        metadata={["Nested navigation", "Expandable items", "Accessible"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Create a navigation tree by providing items with nested children. Use defaultExpandedIds to specify which branches are initially open."
      >
        <DocsPreview title="Basic tree navigation">
          <div className="infinity-doc-tree-navigation-preview">
            <TreeNavigation
              items={basicItems}
              defaultExpandedIds={["getting-started", "components"]}
              activeItemId="introduction"
              onItemSelect={(item) => setSelectedItem(item.label)}
            />
          </div>
          <p className="infinity-doc-tree-navigation-status">
            Selected item: <strong>{selectedItem}</strong>
          </p>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic example"
          code={`import { TreeNavigation } from "@infinity/ui";

const items = [
  {
    id: "getting-started",
    label: "Getting Started",
    children: [
      { id: "introduction", label: "Introduction" },
      { id: "installation", label: "Installation" },
    ],
  },
  {
    id: "components",
    label: "Components",
    children: [
      { id: "buttons", label: "Buttons" },
      { id: "inputs", label: "Inputs" },
    ],
  },
];

<TreeNavigation
  items={items}
  defaultExpandedIds={["getting-started"]}
  activeItemId="introduction"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Nested navigation"
        description="Items can contain multiple levels of children. Each branch can be expanded or collapsed independently."
      >
        <DocsPreview title="Multiple nesting levels">
          <div className="infinity-doc-tree-navigation-preview">
            <TreeNavigation
              items={basicItems}
              defaultExpandedIds={[
                "getting-started",
                "components",
                "navigation",
              ]}
              activeItemId="tree-navigation"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Nested items"
          code={`const items = [
  {
    id: "components",
    label: "Components",
    children: [
      {
        id: "navigation",
        label: "Navigation",
        children: [
          { id: "breadcrumbs", label: "Breadcrumbs" },
          { id: "tree", label: "Tree Navigation" },
        ],
      },
    ],
  },
];

<TreeNavigation
  items={items}
  defaultExpandedIds={["components", "navigation"]}
  activeItemId="tree"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Icons and badges"
        description="Use icon and badge to add visual context to individual navigation items."
      >
        <DocsPreview title="Items with icons and badges">
          <div className="infinity-doc-tree-navigation-preview">
            <TreeNavigation
              items={badgeItems}
              defaultExpandedIds={["projects", "tasks"]}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Icons and badges"
          code={`const items = [
  {
    id: "projects",
    label: "Projects",
    icon: <FolderIcon />,
    badge: "12",
    children: [
      { id: "active", label: "Active", badge: "8" },
      { id: "archived", label: "Archived", badge: "4" },
    ],
  },
];

<TreeNavigation items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Disabled items"
        description="Disabled items cannot be selected. A disabled parent also disables its expand/collapse control."
      >
        <DocsPreview title="Disabled navigation items">
          <div className="infinity-doc-tree-navigation-preview">
            <TreeNavigation
              items={disabledItems}
              defaultExpandedIds={["available"]}
              onItemSelect={(item) => setSelectedItem(item.label)}
            />
          </div>
          <p className="infinity-doc-tree-navigation-status">
            Selected item: <strong>{selectedItem}</strong>
          </p>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled items"
          code={`const items = [
  {
    id: "available",
    label: "Available section",
  },
  {
    id: "restricted",
    label: "Restricted section",
    disabled: true,
    children: [
      { id: "settings", label: "Settings" },
    ],
  },
  {
    id: "disabled-page",
    label: "Disabled page",
    disabled: true,
  },
];

<TreeNavigation items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Link navigation"
        description="Provide href to render an item as an anchor. Items without href render as buttons."
      >
        <DocsPreview title="Navigation links">
          <div className="infinity-doc-tree-navigation-preview">
            <TreeNavigation
              items={linkItems}
              defaultExpandedIds={["products"]}
              activeItemId="product-one"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Link items"
          code={`const items = [
  {
    id: "website",
    label: "Website",
    href: "https://example.com",
  },
  {
    id: "products",
    label: "Products",
    children: [
      {
        id: "product-one",
        label: "Product One",
        href: "/products/one",
      },
    ],
  },
];

<TreeNavigation items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Active item"
        description="Set activeItemId to identify the currently active navigation item."
      >
        <DocsPreview title="Active item">
          <div className="infinity-doc-tree-navigation-preview">
            <TreeNavigation
              items={basicItems}
              defaultExpandedIds={["components", "navigation"]}
              activeItemId="tree-navigation"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Active item"
          code={`<TreeNavigation
  items={items}
  defaultExpandedIds={["components", "navigation"]}
  activeItemId="tree-navigation"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Controlled expansion"
        description="Pass expandedIds to control expanded branches from the parent component. Use onExpandedChange to receive the next expanded ID list."
      >
        <DocsPreview title="Controlled expanded state">
          <div className="infinity-doc-tree-navigation-interactive">
            <div className="infinity-doc-tree-navigation-preview">
              <TreeNavigation
                items={controlledItems}
                expandedIds={controlledExpanded}
                onExpandedChange={setControlledExpanded}
                activeItemId="controlled-project-one"
              />
            </div>
            <p className="infinity-doc-tree-navigation-status">
              Expanded IDs:{" "}
              <strong>
                {controlledExpanded.length
                  ? controlledExpanded.join(", ")
                  : "None"}
              </strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled expansion"
          code={`const [expandedIds, setExpandedIds] = useState([
  "workspace",
]);

<TreeNavigation
  items={items}
  expandedIds={expandedIds}
  onExpandedChange={setExpandedIds}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Uncontrolled expansion"
        description="Use defaultExpandedIds to set the initial expanded branches while allowing the component to manage subsequent expansion changes internally."
      >
        <DocsPreview title="Uncontrolled expansion">
          <div className="infinity-doc-tree-navigation-preview">
            <TreeNavigation
              items={basicItems}
              defaultExpandedIds={["getting-started"]}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Uncontrolled expansion"
          code={`<TreeNavigation
  items={items}
  defaultExpandedIds={[
    "getting-started",
    "components",
  ]}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Selection callback"
        description="Use onItemSelect to respond when an enabled item is selected."
      >
        <DocsPreview title="Item selection">
          <div className="infinity-doc-tree-navigation-interactive">
            <div className="infinity-doc-tree-navigation-preview">
              <TreeNavigation
                items={basicItems}
                defaultExpandedIds={["getting-started", "components"]}
                onItemSelect={(item) => setSelectedItem(item.label)}
              />
            </div>
            <p className="infinity-doc-tree-navigation-status">
              Selected item: <strong>{selectedItem}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Selection callback"
          code={`<TreeNavigation
  items={items}
  onItemSelect={(item) => {
    console.log("Selected:", item.id, item.label);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Custom indentation"
        description="Adjust indent to change the indentation distance applied to each nested level."
      >
        <DocsPreview title="Different indentation values">
          <div className="infinity-doc-tree-navigation-examples">
            <div className="infinity-doc-tree-navigation-example">
              <span className="infinity-doc-example-label">
                Compact indentation — 12px
              </span>
              <div className="infinity-doc-tree-navigation-preview">
                <TreeNavigation
                  items={basicItems}
                  defaultExpandedIds={["components", "navigation"]}
                  indent={12}
                />
              </div>
            </div>

            <div className="infinity-doc-tree-navigation-example">
              <span className="infinity-doc-example-label">
                Default indentation — 16px
              </span>
              <div className="infinity-doc-tree-navigation-preview">
                <TreeNavigation
                  items={basicItems}
                  defaultExpandedIds={["components", "navigation"]}
                  indent={16}
                />
              </div>
            </div>

            <div className="infinity-doc-tree-navigation-example">
              <span className="infinity-doc-example-label">
                Wide indentation — 24px
              </span>
              <div className="infinity-doc-tree-navigation-preview">
                <TreeNavigation
                  items={basicItems}
                  defaultExpandedIds={["components", "navigation"]}
                  indent={24}
                />
              </div>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom indentation"
          code={`<TreeNavigation
  items={items}
  defaultExpandedIds={["components"]}
  indent={24}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Accessibility"
        description="The component renders a navigation landmark, uses accessible labels for expand and collapse controls, and exposes expanded and active states."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Navigation landmark</strong>
            <p>
              Use ariaLabel to provide a meaningful name for the navigation
              region.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Expand and collapse controls</strong>
            <p>
              Branch controls expose aria-expanded and descriptive accessible
              labels.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Active item</strong>
            <p>
              The active item exposes aria-current="page".
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Disabled items</strong>
            <p>
              Disabled buttons and links cannot be activated.
            </p>
          </div>
        </div>

        <DocsCodeBlock
          title="Accessible navigation"
          code={`<TreeNavigation
  items={items}
  ariaLabel="Documentation navigation"
  activeItemId="introduction"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="API reference"
        description="Properties supported by the TreeNavigation component."
      >
        <DocsPropsTable props={componentProps} />

        <h3 className="infinity-doc-subheading">TreeNavigationItem</h3>
        <DocsPropsTable
          props={itemProps}
          note="Items can contain nested children to create additional navigation levels."
        />
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage guidelines"
        description="Recommendations for creating clear and maintainable tree navigation."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use clear hierarchy</strong>
            <p>
              Group related pages and categories under meaningful parent items.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keep labels concise</strong>
            <p>
              Use short, descriptive labels that are easy to scan.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use stable unique IDs</strong>
            <p>
              Every item should have a unique ID, including nested items.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Choose the right expansion mode</strong>
            <p>
              Use controlled expansion when the parent needs to manage the
              expanded state; otherwise use defaultExpandedIds.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use activeItemId deliberately</strong>
            <p>
              Keep the active item synchronized with the current page or
              selected navigation destination.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
