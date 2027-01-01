import { useState } from "react";
import { Menu, type MenuItem } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems: MenuItem[] = [
  { id: "profile", label: "My Profile" },
  { id: "settings", label: "Settings" },
  { id: "help", label: "Help & Support" },
  { id: "logout", label: "Log out" },
];

const detailedItems: MenuItem[] = [
  {
    id: "edit",
    label: "Edit",
    description: "Modify this item",
    shortcut: "Ctrl + E",
  },
  {
    id: "duplicate",
    label: "Duplicate",
    description: "Create a copy",
    shortcut: "Ctrl + D",
  },
  {
    id: "archive",
    label: "Archive",
    description: "Move to archived items",
  },
  {
    id: "delete",
    label: "Delete",
    description: "Permanently remove this item",
    danger: true,
  },
];

const separatorItems = [
  { id: "new", label: "New file" },
  { id: "open", label: "Open file" },
  { type: "separator" as const, id: "separator-1" },
  { id: "save", label: "Save" },
  { id: "save-as", label: "Save as" },
  { type: "separator" as const, id: "separator-2" },
  { id: "close", label: "Close" },
];

const disabledItems: MenuItem[] = [
  { id: "available", label: "Available action" },
  { id: "disabled-1", label: "Unavailable action", disabled: true },
  { id: "another", label: "Another available action" },
  { id: "disabled-2", label: "Restricted action", disabled: true },
];

const menuProps: DocsProp[] = [
  {
    name: "items",
    type: "MenuEntry[]",
    defaultValue: "Required",
    description: "Menu entries containing menu items or separators.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the size of menu items.",
  },
  {
    name: "variant",
    type: '"default" | "bordered" | "compact"',
    defaultValue: '"default"',
    description: "Controls the visual style of the menu.",
  },
  {
    name: "color",
    type: '"default" | "primary"',
    defaultValue: '"default"',
    description: "Sets the menu color scheme.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: '"Menu"',
    description: "Accessible label for the menu.",
  },
  {
    name: "onItemSelect",
    type: "(item: MenuItem) => void",
    defaultValue: "undefined",
    description: "Callback invoked when an enabled menu item is selected.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the root element.",
  },
];

const menuItemProps: DocsProp[] = [
  {
    name: "id",
    type: "string",
    defaultValue: "Required",
    description: "Unique identifier for the menu item.",
  },
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Main content displayed for the menu item.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional icon displayed before the label.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Additional descriptive text displayed below the label.",
  },
  {
    name: "shortcut",
    type: "string",
    defaultValue: "undefined",
    description: "Keyboard shortcut text displayed at the end of the item.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the menu item and prevents selection.",
  },
  {
    name: "danger",
    type: "boolean",
    defaultValue: "false",
    description: "Applies the danger styling to the menu item.",
  },
  {
    name: "onSelect",
    type: "() => void",
    defaultValue: "undefined",
    description: "Callback invoked when this item is selected.",
  },
];

export default function MenuDocumentation() {
  const [selectedAction, setSelectedAction] = useState("None");
  const [selectedItem, setSelectedItem] = useState("No item selected");

  const interactiveItems: MenuItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
      onSelect: () => setSelectedItem("Dashboard"),
    },
    {
      id: "projects",
      label: "Projects",
      onSelect: () => setSelectedItem("Projects"),
    },
    {
      id: "reports",
      label: "Reports",
      onSelect: () => setSelectedItem("Reports"),
    },
  ];

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Navigation"
        title="Menu"
        description="A flexible menu component for presenting a list of actions and navigation choices, with support for separators, descriptions, shortcuts, and keyboard navigation."
        metadata={["Navigation", "Interactive", "Accessible"]}
      />

      <DocsSection
        number="01"
        title="Basic Menu"
        description="Create a simple menu using an array of menu items. Each item requires a unique id and a label."
      >
        <DocsPreview title="Default menu">
          <div className="infinity-doc-menu-demo">
            <Menu items={basicItems} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Menu } from "@infinity/ui";

const items = [
  { id: "profile", label: "My Profile" },
  { id: "settings", label: "Settings" },
  { id: "help", label: "Help & Support" },
  { id: "logout", label: "Log out" },
];

export function Example() {
  return <Menu items={items} />;
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Sizes"
        description="Use the size property to control the overall sizing of menu items."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-menu-examples">
            <div className="infinity-doc-menu-demo">
              <span className="infinity-doc-example-label">Small</span>
              <Menu size="sm" items={basicItems} />
            </div>

            <div className="infinity-doc-menu-demo">
              <span className="infinity-doc-example-label">Medium</span>
              <Menu size="md" items={basicItems} />
            </div>

            <div className="infinity-doc-menu-demo">
              <span className="infinity-doc-example-label">Large</span>
              <Menu size="lg" items={basicItems} />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size variants"
          code={`<Menu size="sm" items={items} />
<Menu size="md" items={items} />
<Menu size="lg" items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Variants"
        description="Choose between the default, bordered, and compact visual styles."
      >
        <DocsPreview title="Menu variants">
          <div className="infinity-doc-menu-examples">
            <div className="infinity-doc-menu-demo">
              <span className="infinity-doc-example-label">Default</span>
              <Menu variant="default" items={basicItems} />
            </div>

            <div className="infinity-doc-menu-demo">
              <span className="infinity-doc-example-label">Bordered</span>
              <Menu variant="bordered" items={basicItems} />
            </div>

            <div className="infinity-doc-menu-demo">
              <span className="infinity-doc-example-label">Compact</span>
              <Menu variant="compact" items={basicItems} />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant options"
          code={`<Menu variant="default" items={items} />
<Menu variant="bordered" items={items} />
<Menu variant="compact" items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Colors"
        description="Use the color property to select the default or primary color scheme."
      >
        <DocsPreview title="Color options">
          <div className="infinity-doc-menu-examples">
            <div className="infinity-doc-menu-demo">
              <span className="infinity-doc-example-label">Default</span>
              <Menu color="default" items={basicItems} />
            </div>

            <div className="infinity-doc-menu-demo">
              <span className="infinity-doc-example-label">Primary</span>
              <Menu color="primary" items={basicItems} />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Color options"
          code={`<Menu color="default" items={items} />
<Menu color="primary" items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Icons, Descriptions and Shortcuts"
        description="Menu items support optional icons, descriptive text, and keyboard shortcut labels."
      >
        <DocsPreview title="Detailed menu items">
          <div className="infinity-doc-menu-demo">
            <Menu items={detailedItems} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Detailed menu items"
          code={`const items = [
  {
    id: "edit",
    label: "Edit",
    description: "Modify this item",
    shortcut: "Ctrl + E",
  },
  {
    id: "duplicate",
    label: "Duplicate",
    description: "Create a copy",
    shortcut: "Ctrl + D",
  },
  {
    id: "delete",
    label: "Delete",
    description: "Permanently remove this item",
    danger: true,
  },
];

<Menu items={items} />`}
        />

        <div className="infinity-doc-api-note">
          The <code>icon</code> property accepts any ReactNode. You can pass
          your own icon component or another React element.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Separators"
        description="Use separator entries to visually divide related groups of menu items."
      >
        <DocsPreview title="Menu with separators">
          <div className="infinity-doc-menu-demo">
            <Menu items={separatorItems} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Adding separators"
          code={`const items = [
  { id: "new", label: "New file" },
  { id: "open", label: "Open file" },

  { type: "separator", id: "separator-1" },

  { id: "save", label: "Save" },
  { id: "save-as", label: "Save as" },

  { type: "separator", id: "separator-2" },

  { id: "close", label: "Close" },
];

<Menu items={items} />`}
        />

        <div className="infinity-doc-api-note">
          A separator requires <code>type: "separator"</code> and a unique
          <code> id</code>. It does not behave like a selectable menu item.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled Items"
        description="Disable individual items when an action is unavailable. Disabled items cannot be selected or focused through menu keyboard navigation."
      >
        <DocsPreview title="Disabled menu items">
          <div className="infinity-doc-menu-demo">
            <Menu items={disabledItems} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled items"
          code={`const items = [
  { id: "available", label: "Available action" },
  {
    id: "disabled",
    label: "Unavailable action",
    disabled: true,
  },
  { id: "another", label: "Another available action" },
];

<Menu items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Danger Items"
        description="Use danger to visually distinguish destructive or potentially harmful actions."
      >
        <DocsPreview title="Danger styling">
          <div className="infinity-doc-menu-demo">
            <Menu
              items={[
                { id: "edit", label: "Edit" },
                { id: "duplicate", label: "Duplicate" },
                { id: "delete", label: "Delete", danger: true },
              ]}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Danger item"
          code={`const items = [
  { id: "edit", label: "Edit" },
  { id: "duplicate", label: "Duplicate" },
  {
    id: "delete",
    label: "Delete",
    danger: true,
  },
];

<Menu items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Handling Selection"
        description="Handle selection at the individual item level using onSelect, or handle all selections through the Menu component's onItemSelect callback."
      >
        <DocsPreview title="Interactive selection">
          <div className="infinity-doc-menu-controlled">
            <div className="infinity-doc-menu-demo">
              <Menu
                items={interactiveItems}
                onItemSelect={(item) => setSelectedAction(item.id)}
              />
            </div>

            <div className="infinity-doc-menu-status">
              <div>
                Selected through item callback: <strong>{selectedItem}</strong>
              </div>
              <div>
                Selected item ID: <strong>{selectedAction}</strong>
              </div>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Selection callback"
          code={`const items = [
  {
    id: "dashboard",
    label: "Dashboard",
    onSelect: () => console.log("Dashboard selected"),
  },
  {
    id: "projects",
    label: "Projects",
    onSelect: () => console.log("Projects selected"),
  },
];

<Menu
  items={items}
  onItemSelect={(item) => {
    console.log("Selected item:", item);
  }}
/>`}
        />

        <div className="infinity-doc-api-note">
          When an enabled item is selected, its <code>onSelect</code> callback
          runs first, followed by the menu-level <code>onItemSelect</code>{" "}
          callback. Disabled items trigger neither callback.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Keyboard Navigation"
        description="The menu supports keyboard navigation between enabled menu items."
      >
        <DocsPreview title="Keyboard interactions">
          <div className="infinity-doc-menu-demo">
            <Menu items={basicItems} />
          </div>

          <div className="infinity-doc-menu-keyboard">
            <div><kbd>Arrow Down</kbd> Move to the next enabled item.</div>
            <div><kbd>Arrow Up</kbd> Move to the previous enabled item.</div>
            <div><kbd>Home</kbd> Focus the first enabled item.</div>
            <div><kbd>End</kbd> Focus the last enabled item.</div>
          </div>
        </DocsPreview>

        <div className="infinity-doc-api-note">
          Navigation wraps around when reaching either end of the enabled
          items. Separators and disabled items are skipped. Keyboard navigation
          moves focus without automatically selecting an item.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Accessibility"
        description="The Menu component uses menu-related ARIA roles and keyboard focus management."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Menu role</strong>
            <p>
              The menu list uses <code>role="menu"</code> and an accessible
              label supplied through <code>ariaLabel</code>.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Menu item role</strong>
            <p>
              Selectable entries use <code>role="menuitem"</code>.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keyboard focus</strong>
            <p>
              The first enabled item receives the initial tab stop. Arrow keys,
              Home, and End move focus between enabled items.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Separators</strong>
            <p>
              Separator entries use <code>role="separator"</code> and are
              excluded from keyboard navigation.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="API Reference"
        description="Properties accepted by the Menu component."
      >
        <DocsPropsTable props={menuProps} />

        <h3 className="infinity-doc-subheading">MenuItem properties</h3>
        <DocsPropsTable props={menuItemProps} />

        <h3 className="infinity-doc-subheading">MenuSeparator properties</h3>
        <DocsPropsTable
          props={[
            {
              name: "type",
              type: '"separator"',
              defaultValue: '"separator"',
              description: "Identifies the entry as a separator.",
            },
            {
              name: "id",
              type: "string",
              defaultValue: "Required",
              description: "Unique identifier for the separator.",
            },
          ]}
        />
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage Guidelines"
        description="Recommendations for using Menu consistently across your application."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use unique IDs</strong>
            <p>
              Give every menu item and separator a unique identifier.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Group related actions</strong>
            <p>
              Use separators to organize related actions into clear sections.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Explain unavailable actions</strong>
            <p>
              Use disabled items when an action is temporarily unavailable.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Highlight destructive actions</strong>
            <p>
              Use danger styling for actions such as deleting or permanently
              removing content.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep labels clear</strong>
            <p>
              Use concise labels and descriptions that communicate the purpose
              of each action.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}