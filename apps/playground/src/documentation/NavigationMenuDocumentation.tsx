import { useState } from "react";
import { NavigationMenu, type NavigationMenuItem } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems: NavigationMenuItem[] = [
  { id: "home", label: "Home", href: "#home", active: true },
  { id: "products", label: "Products", href: "#products" },
  { id: "services", label: "Services", href: "#services" },
  { id: "about", label: "About", href: "#about" },
];

const nestedItems: NavigationMenuItem[] = [
  {
    id: "products",
    label: "Products",
    children: [
      { id: "all-products", label: "All Products", href: "#all-products" },
      {
        id: "categories",
        label: "Categories",
        children: [
          { id: "electronics", label: "Electronics", href: "#electronics" },
          { id: "accessories", label: "Accessories", href: "#accessories" },
        ],
      },
      { id: "featured", label: "Featured Products", href: "#featured" },
    ],
  },
  {
    id: "services",
    label: "Services",
    children: [
      { id: "consulting", label: "Consulting", href: "#consulting" },
      { id: "development", label: "Development", href: "#development" },
    ],
  },
  { id: "contact", label: "Contact", href: "#contact" },
];

const iconItems: NavigationMenuItem[] = [
  { id: "dashboard", label: "Dashboard", icon: "▦", href: "#dashboard", active: true },
  { id: "projects", label: "Projects", icon: "▤", href: "#projects" },
  { id: "reports", label: "Reports", icon: "▥", href: "#reports" },
  { id: "settings", label: "Settings", icon: "⚙", href: "#settings" },
];

const disabledItems: NavigationMenuItem[] = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "features", label: "Features", href: "#features" },
  { id: "coming-soon", label: "Coming Soon", disabled: true },
  { id: "contact", label: "Contact", href: "#contact" },
];

const navigationMenuProps: DocsProp[] = [
  {
    name: "items",
    type: "NavigationMenuItem[]",
    defaultValue: "Required",
    description: "Navigation items to display, including optional nested children.",
  },
  {
    name: "orientation",
    type: '"horizontal" | "vertical"',
    defaultValue: '"horizontal"',
    description: "Controls the direction of the navigation menu.",
  },
  {
    name: "variant",
    type: '"default" | "underline" | "pills"',
    defaultValue: '"default"',
    description: "Visual style applied to the navigation menu.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: '"Main navigation"',
    description: "Accessible label describing the navigation landmark.",
  },
  {
    name: "activeItemId",
    type: "string",
    defaultValue: "undefined",
    description: "ID of the currently active navigation item.",
  },
  {
    name: "onItemSelect",
    type: "(item: NavigationMenuItem) => void",
    defaultValue: "undefined",
    description: "Callback invoked when an enabled leaf item is selected.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the navigation element.",
  },
];

const navigationItemProps: DocsProp[] = [
  {
    name: "id",
    type: "string",
    defaultValue: "Required",
    description: "Unique identifier for the navigation item.",
  },
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Visible content displayed for the navigation item.",
  },
  {
    name: "href",
    type: "string",
    defaultValue: "undefined",
    description: "Destination URL. When provided on an enabled leaf item, the item renders as a link.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional icon or visual element displayed before the label.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables interaction with the item.",
  },
  {
    name: "active",
    type: "boolean",
    defaultValue: "false",
    description: "Marks this item as active.",
  },
  {
    name: "onSelect",
    type: "() => void",
    defaultValue: "undefined",
    description: "Callback invoked when an enabled leaf item is selected.",
  },
  {
    name: "children",
    type: "NavigationMenuItem[]",
    defaultValue: "undefined",
    description: "Nested navigation items displayed in a submenu.",
  },
];

export default function NavigationMenuDocumentation() {
  const [activeItem, setActiveItem] = useState("dashboard");
  const [selectedItem, setSelectedItem] = useState("None");

  const controlledItems: NavigationMenuItem[] = [
    { id: "dashboard", label: "Dashboard", href: "#dashboard" },
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "team", label: "Team", href: "#team" },
    { id: "settings", label: "Settings", href: "#settings" },
  ];

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Navigation"
        title="Navigation Menu"
        description="A flexible navigation component for organizing primary navigation links, nested menus, and application sections."
        metadata={["Horizontal and vertical layouts", "Nested navigation", "Three visual variants"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Create a navigation menu by providing an array of navigation items. Each item requires a unique ID and a label."
      >
        <DocsPreview title="Basic navigation">
          <div className="infinity-doc-navigation-demo">
            <NavigationMenu items={basicItems} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BasicNavigation.tsx"
          code={`import { NavigationMenu } from "@infinity/ui";

const items = [
  { id: "home", label: "Home", href: "#home", active: true },
  { id: "products", label: "Products", href: "#products" },
  { id: "services", label: "Services", href: "#services" },
  { id: "about", label: "About", href: "#about" },
];

export function BasicNavigation() {
  return <NavigationMenu items={items} />;
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Visual variants"
        description="Choose between the default, underline, and pills styles to match your interface."
      >
        <DocsPreview title="Navigation variants">
          <div className="infinity-doc-navigation-variants">
            <div className="infinity-doc-navigation-example">
              <span className="infinity-doc-example-label">Default</span>
              <NavigationMenu items={basicItems} variant="default" />
            </div>

            <div className="infinity-doc-navigation-example">
              <span className="infinity-doc-example-label">Underline</span>
              <NavigationMenu items={basicItems} variant="underline" />
            </div>

            <div className="infinity-doc-navigation-example">
              <span className="infinity-doc-example-label">Pills</span>
              <NavigationMenu items={basicItems} variant="pills" />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="NavigationVariants.tsx"
          code={`<NavigationMenu items={items} variant="default" />

<NavigationMenu items={items} variant="underline" />

<NavigationMenu items={items} variant="pills" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Horizontal orientation"
        description="Horizontal navigation is the default orientation and is suitable for headers, top navigation bars, and page-level navigation."
      >
        <DocsPreview title="Horizontal navigation">
          <div className="infinity-doc-navigation-demo">
            <NavigationMenu
              orientation="horizontal"
              variant="underline"
              items={basicItems}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="HorizontalNavigation.tsx"
          code={`<NavigationMenu
  items={items}
  orientation="horizontal"
  variant="underline"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Vertical orientation"
        description="Vertical navigation is useful for application sidebars, dashboards, and settings navigation."
      >
        <DocsPreview title="Vertical navigation">
          <div className="infinity-doc-navigation-vertical">
            <NavigationMenu
              items={iconItems}
              orientation="vertical"
              variant="default"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="VerticalNavigation.tsx"
          code={`<NavigationMenu
  items={items}
  orientation="vertical"
  variant="default"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Navigation with icons"
        description="Use the icon property to display an icon before an item's label. The icon accepts any ReactNode."
      >
        <DocsPreview title="Items with icons">
          <div className="infinity-doc-navigation-vertical">
            <NavigationMenu
              items={iconItems}
              orientation="vertical"
              variant="pills"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="NavigationWithIcons.tsx"
          code={`const items = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: <DashboardIcon />,
    href: "/dashboard",
    active: true,
  },
  {
    id: "projects",
    label: "Projects",
    icon: <ProjectsIcon />,
    href: "/projects",
  },
];

<NavigationMenu
  items={items}
  orientation="vertical"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Nested navigation"
        description="Add children to an item to create a submenu. Nested items can also contain their own children."
      >
        <DocsPreview title="Nested navigation">
          <div className="infinity-doc-navigation-demo infinity-doc-navigation-nested">
            <NavigationMenu items={nestedItems} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="NestedNavigation.tsx"
          code={`const items = [
  {
    id: "products",
    label: "Products",
    children: [
      {
        id: "all-products",
        label: "All Products",
        href: "/products",
      },
      {
        id: "categories",
        label: "Categories",
        children: [
          {
            id: "electronics",
            label: "Electronics",
            href: "/categories/electronics",
          },
          {
            id: "accessories",
            label: "Accessories",
            href: "/categories/accessories",
          },
        ],
      },
    ],
  },
];

<NavigationMenu items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Active navigation item"
        description="Use the active property on an individual item or activeItemId on the navigation component to identify the current section."
      >
        <DocsPreview title="Active item">
          <div className="infinity-doc-navigation-demo">
            <NavigationMenu
              items={basicItems}
              activeItemId="services"
              variant="underline"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ActiveNavigation.tsx"
          code={`<NavigationMenu
  items={items}
  activeItemId="services"
  variant="underline"
/>`}
        />

        <div className="infinity-doc-api-note">
          The component considers an item active when its active property is
          true or its ID matches activeItemId.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Disabled items"
        description="Set disabled to true to prevent an item from being selected or opened."
      >
        <DocsPreview title="Disabled navigation item">
          <div className="infinity-doc-navigation-demo">
            <NavigationMenu items={disabledItems} variant="pills" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="DisabledNavigation.tsx"
          code={`const items = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "features", label: "Features", href: "#features" },
  { id: "coming-soon", label: "Coming Soon", disabled: true },
  { id: "contact", label: "Contact", href: "#contact" },
];

<NavigationMenu items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Selection handling"
        description="Use onSelect on individual items or onItemSelect on the navigation component to respond to item selection."
      >
        <DocsPreview title="Selection callback">
          <div className="infinity-doc-navigation-interactive">
            <NavigationMenu
              items={[
                {
                  id: "overview",
                  label: "Overview",
                  onSelect: () => setSelectedItem("Overview"),
                },
                {
                  id: "analytics",
                  label: "Analytics",
                  onSelect: () => setSelectedItem("Analytics"),
                },
                {
                  id: "activity",
                  label: "Activity",
                  onSelect: () => setSelectedItem("Activity"),
                },
              ]}
              variant="pills"
              onItemSelect={(item) => setSelectedItem(String(item.label))}
            />

            <p className="infinity-doc-navigation-status">
              Selected item: <strong>{selectedItem}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="SelectionHandling.tsx"
          code={`const items = [
  {
    id: "overview",
    label: "Overview",
    onSelect: () => console.log("Overview selected"),
  },
  {
    id: "analytics",
    label: "Analytics",
  },
];

<NavigationMenu
  items={items}
  onItemSelect={(item) => {
    console.log("Selected:", item.id);
  }}
/>`}
        />

        <div className="infinity-doc-api-note">
          Selection callbacks are invoked for enabled leaf items. Items with
          children open or close their submenu instead of triggering selection.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Controlled active navigation"
        description="Manage the active item in your application state and update it when the user selects a different item."
      >
        <DocsPreview title="Interactive active navigation">
          <div className="infinity-doc-navigation-interactive">
            <NavigationMenu
              items={controlledItems}
              activeItemId={activeItem}
              variant="pills"
              onItemSelect={(item) => setActiveItem(item.id)}
            />

            <p className="infinity-doc-navigation-status">
              Active item: <strong>{activeItem}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ControlledNavigation.tsx"
          code={`import { useState } from "react";
import { NavigationMenu } from "@infinity/ui";

export function ControlledNavigation() {
  const [activeItem, setActiveItem] = useState("dashboard");

  const items = [
    { id: "dashboard", label: "Dashboard" },
    { id: "projects", label: "Projects" },
    { id: "team", label: "Team" },
  ];

  return (
    <NavigationMenu
      items={items}
      activeItemId={activeItem}
      onItemSelect={(item) => setActiveItem(item.id)}
      variant="pills"
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Accessibility and interaction"
        description="The navigation menu uses semantic navigation markup, accessible labels, and native buttons and links."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Navigation landmark</strong>
            <p>
              The component renders a nav element with an accessible label
              provided through ariaLabel.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Submenu controls</strong>
            <p>
              Items with children use buttons with aria-expanded and
              aria-controls to expose submenu state.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Current page</strong>
            <p>
              Active leaf items expose aria-current="page".
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Dismissal</strong>
            <p>
              Open submenus close when clicking outside the navigation or
              pressing Escape. Escape returns focus to the last opened submenu
              trigger.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="API reference"
        description="Properties accepted by the NavigationMenu component."
      >
        <DocsPropsTable props={navigationMenuProps} />

        <h3 className="infinity-doc-subheading">NavigationMenuItem</h3>
        <p className="infinity-doc-section-description">
          Each item in the items array supports the following properties.
        </p>
        <DocsPropsTable props={navigationItemProps} />
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage guidelines"
        description="Recommendations for using NavigationMenu consistently across your application."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use clear labels</strong>
            <p>
              Keep navigation labels short and descriptive so users can
              understand destinations quickly.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use nested items carefully</strong>
            <p>
              Group related destinations under meaningful parent items and
              avoid unnecessarily deep navigation trees.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep active state in sync</strong>
            <p>
              Use activeItemId when the current navigation item is managed by
              application state or routing.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use the right orientation</strong>
            <p>
              Prefer horizontal navigation for top-level site navigation and
              vertical navigation for application sidebars.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}