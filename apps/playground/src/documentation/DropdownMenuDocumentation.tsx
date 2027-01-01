import { useState } from "react";
import { Button, DropdownMenu, type MenuItem } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems: MenuItem[] = [
  { id: "profile", label: "My Profile" },
  { id: "settings", label: "Settings" },
  { id: "help", label: "Help & Support" },
  { id: "logout", label: "Log out", danger: true },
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
    id: "delete",
    label: "Delete",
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

const dropdownProps: DocsProp[] = [
  {
    name: "trigger",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Content displayed inside the dropdown trigger button.",
  },
  {
    name: "items",
    type: "MenuEntry[]",
    defaultValue: "Required",
    description: "Menu items and separators displayed in the dropdown.",
  },
  {
    name: "open",
    type: "boolean",
    defaultValue: "undefined",
    description: "Controls the open state when using controlled mode.",
  },
  {
    name: "defaultOpen",
    type: "boolean",
    defaultValue: "false",
    description: "Initial open state when using uncontrolled mode.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    defaultValue: "undefined",
    description: "Callback invoked when the dropdown open state changes.",
  },
  {
    name: "placement",
    type: '"bottom" | "top"',
    defaultValue: '"bottom"',
    description: "Positions the dropdown panel above or below the trigger.",
  },
  {
    name: "align",
    type: '"start" | "end"',
    defaultValue: '"start"',
    description: "Aligns the dropdown panel with the start or end of the trigger.",
  },
  {
    name: "menuSize",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the size of the embedded Menu component.",
  },
  {
    name: "menuVariant",
    type: '"default" | "bordered" | "compact"',
    defaultValue: '"bordered"',
    description: "Controls the visual variant of the embedded Menu component.",
  },
  {
    name: "closeOnSelect",
    type: "boolean",
    defaultValue: "true",
    description: "Closes the dropdown after a menu item is selected.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the trigger and prevents the dropdown from opening.",
  },
  {
    name: "triggerAriaLabel",
    type: "string",
    defaultValue: '"Open menu"',
    description: "Accessible label for the trigger button.",
  },
  {
    name: "triggerClassName",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the trigger button.",
  },
  {
    name: "menuAriaLabel",
    type: "string",
    defaultValue: '"Dropdown menu"',
    description: "Accessible label passed to the embedded Menu component.",
  },
  {
    name: "onItemSelect",
    type: "(item: MenuItem) => void",
    defaultValue: "undefined",
    description: "Callback invoked when a menu item is selected.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the root element.",
  },
];

export default function DropdownMenuDocumentation() {
  const [selectedItem, setSelectedItem] = useState("None");
  const [controlledOpen, setControlledOpen] = useState(false);
  const [persistentOpen, setPersistentOpen] = useState(false);

  const selectionItems: MenuItem[] = [
    {
      id: "dashboard",
      label: "Dashboard",
    },
    {
      id: "projects",
      label: "Projects",
    },
    {
      id: "reports",
      label: "Reports",
    },
  ];

  const handleItems: MenuItem[] = [
    {
      id: "edit",
      label: "Edit",
      onSelect: () => setSelectedItem("Edit"),
    },
    {
      id: "duplicate",
      label: "Duplicate",
      onSelect: () => setSelectedItem("Duplicate"),
    },
    {
      id: "archive",
      label: "Archive",
      onSelect: () => setSelectedItem("Archive"),
    },
  ];

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Navigation"
        title="Dropdown Menu"
        description="A trigger-based menu component that displays an interactive menu panel with configurable positioning, alignment, visibility, and selection behavior."
        metadata={["Navigation", "Interactive", "Accessible"]}
      />

      <DocsSection
        number="01"
        title="Basic Dropdown"
        description="Provide a trigger and an array of menu items. Clicking the trigger opens or closes the menu."
      >
        <DocsPreview title="Basic dropdown menu">
          <div className="infinity-doc-dropdown-demo">
            <DropdownMenu
              trigger="Account"
              items={basicItems}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { DropdownMenu } from "@infinity/ui";

const items = [
  { id: "profile", label: "My Profile" },
  { id: "settings", label: "Settings" },
  { id: "help", label: "Help & Support" },
  { id: "logout", label: "Log out", danger: true },
];

export function Example() {
  return (
    <DropdownMenu
      trigger="Account"
      items={items}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Placement"
        description="Use placement to display the dropdown panel above or below its trigger."
      >
        <DocsPreview title="Dropdown placement">
          <div className="infinity-doc-dropdown-examples">
            <div className="infinity-doc-dropdown-demo">
              <span className="infinity-doc-example-label">Bottom</span>
              <DropdownMenu
                trigger="Open below"
                placement="bottom"
                items={basicItems}
              />
            </div>

            <div className="infinity-doc-dropdown-demo infinity-doc-dropdown-top-demo">
              <span className="infinity-doc-example-label">Top</span>
              <DropdownMenu
                trigger="Open above"
                placement="top"
                items={basicItems}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Placement options"
          code={`<DropdownMenu
  trigger="Open below"
  placement="bottom"
  items={items}
/>

<DropdownMenu
  trigger="Open above"
  placement="top"
  items={items}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Alignment"
        description="Align the dropdown panel with the start or end edge of its trigger."
      >
        <DocsPreview title="Dropdown alignment">
          <div className="infinity-doc-dropdown-align-demo">
            <div className="infinity-doc-dropdown-align-item">
              <span className="infinity-doc-example-label">Start</span>
              <DropdownMenu
                trigger="Start aligned"
                align="start"
                items={basicItems}
              />
            </div>

            <div className="infinity-doc-dropdown-align-item">
              <span className="infinity-doc-example-label">End</span>
              <DropdownMenu
                trigger="End aligned"
                align="end"
                items={basicItems}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Alignment options"
          code={`<DropdownMenu
  trigger="Start aligned"
  align="start"
  items={items}
/>

<DropdownMenu
  trigger="End aligned"
  align="end"
  items={items}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Menu Sizes"
        description="Use menuSize to configure the size of the embedded Menu component."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-dropdown-examples">
            <div className="infinity-doc-dropdown-demo">
              <span className="infinity-doc-example-label">Small</span>
              <DropdownMenu
                trigger="Small menu"
                menuSize="sm"
                items={basicItems}
              />
            </div>

            <div className="infinity-doc-dropdown-demo">
              <span className="infinity-doc-example-label">Medium</span>
              <DropdownMenu
                trigger="Medium menu"
                menuSize="md"
                items={basicItems}
              />
            </div>

            <div className="infinity-doc-dropdown-demo">
              <span className="infinity-doc-example-label">Large</span>
              <DropdownMenu
                trigger="Large menu"
                menuSize="lg"
                items={basicItems}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Menu sizes"
          code={`<DropdownMenu
  trigger="Small menu"
  menuSize="sm"
  items={items}
/>

<DropdownMenu
  trigger="Medium menu"
  menuSize="md"
  items={items}
/>

<DropdownMenu
  trigger="Large menu"
  menuSize="lg"
  items={items}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Menu Variants"
        description="Configure the appearance of the embedded Menu using menuVariant."
      >
        <DocsPreview title="Available menu variants">
          <div className="infinity-doc-dropdown-examples">
            <div className="infinity-doc-dropdown-demo">
              <span className="infinity-doc-example-label">Default</span>
              <DropdownMenu
                trigger="Default variant"
                menuVariant="default"
                items={basicItems}
              />
            </div>

            <div className="infinity-doc-dropdown-demo">
              <span className="infinity-doc-example-label">Bordered</span>
              <DropdownMenu
                trigger="Bordered variant"
                menuVariant="bordered"
                items={basicItems}
              />
            </div>

            <div className="infinity-doc-dropdown-demo">
              <span className="infinity-doc-example-label">Compact</span>
              <DropdownMenu
                trigger="Compact variant"
                menuVariant="compact"
                items={basicItems}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Menu variants"
          code={`<DropdownMenu
  trigger="Default variant"
  menuVariant="default"
  items={items}
/>

<DropdownMenu
  trigger="Bordered variant"
  menuVariant="bordered"
  items={items}
/>

<DropdownMenu
  trigger="Compact variant"
  menuVariant="compact"
  items={items}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Custom Trigger"
        description="The trigger accepts any ReactNode, allowing you to use buttons, icons, or custom trigger content."
      >
        <DocsPreview title="Custom trigger content">
          <div className="infinity-doc-dropdown-examples">
            <div className="infinity-doc-dropdown-demo">
              <span className="infinity-doc-example-label">Text trigger</span>
              <DropdownMenu
                trigger="More actions"
                items={basicItems}
              />
            </div>

            <div className="infinity-doc-dropdown-demo">
              <span className="infinity-doc-example-label">Custom trigger</span>
              <DropdownMenu
                trigger={
                  <span className="infinity-doc-dropdown-custom-trigger">
                    <span aria-hidden="true">⋮</span>
                    Actions
                  </span>
                }
                items={basicItems}
                triggerAriaLabel="Open actions menu"
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom trigger"
          code={`<DropdownMenu
  trigger={
    <span>
      ⋮ Actions
    </span>
  }
  triggerAriaLabel="Open actions menu"
  items={items}
/>`}
        />

        <div className="infinity-doc-api-note">
          The component renders its own button around the trigger content.
          Provide trigger content rather than nesting another interactive button
          inside it.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Menu Items and Separators"
        description="DropdownMenu uses the same MenuEntry structure as Menu, including descriptions, shortcuts, danger states, disabled items, and separators."
      >
        <DocsPreview title="Detailed dropdown menu">
          <div className="infinity-doc-dropdown-demo">
            <DropdownMenu
              trigger="File actions"
              items={[
                ...detailedItems.slice(0, 2),
                { type: "separator", id: "separator-1" },
                ...detailedItems.slice(2),
              ]}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Dropdown menu entries"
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
  },
  {
    type: "separator",
    id: "separator-1",
  },
  {
    id: "delete",
    label: "Delete",
    danger: true,
  },
];

<DropdownMenu
  trigger="File actions"
  items={items}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Close on Selection"
        description="By default, selecting an enabled menu item closes the dropdown. Set closeOnSelect to false to keep it open."
      >
        <DocsPreview title="Selection behavior">
          <div className="infinity-doc-dropdown-examples">
            <div className="infinity-doc-dropdown-demo">
              <span className="infinity-doc-example-label">
                Close after selection
              </span>
              <DropdownMenu
                trigger="Default behavior"
                items={selectionItems}
                closeOnSelect
              />
            </div>

            <div className="infinity-doc-dropdown-demo">
              <span className="infinity-doc-example-label">
                Keep open after selection
              </span>
              <DropdownMenu
                trigger="Keep menu open"
                items={selectionItems}
                closeOnSelect={false}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Close behavior"
          code={`// Closes after selecting an item (default)
<DropdownMenu
  trigger="Actions"
  items={items}
  closeOnSelect={true}
/>

// Remains open after selecting an item
<DropdownMenu
  trigger="Actions"
  items={items}
  closeOnSelect={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Disabled Dropdown"
        description="Use disabled to prevent the trigger from opening the dropdown."
      >
        <DocsPreview title="Disabled trigger">
          <div className="infinity-doc-dropdown-demo">
            <DropdownMenu
              trigger="Unavailable actions"
              items={basicItems}
              disabled
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled dropdown"
          code={`<DropdownMenu
  trigger="Unavailable actions"
  items={items}
  disabled
/>`}
        />

        <div className="infinity-doc-api-note">
          If the dropdown is already open and disabled becomes true, the
          component closes it automatically.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Handling Selection"
        description="Use onItemSelect to respond to item selection from the dropdown."
      >
        <DocsPreview title="Interactive selection">
          <div className="infinity-doc-dropdown-controlled">
            <DropdownMenu
              trigger="Choose an action"
              items={handleItems}
              onItemSelect={(item) => setSelectedItem(item.label as string)}
            />

            <div className="infinity-doc-dropdown-status">
              Selected action: <strong>{selectedItem}</strong>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Selection callback"
          code={`const items = [
  { id: "edit", label: "Edit" },
  { id: "duplicate", label: "Duplicate" },
];

<DropdownMenu
  trigger="Choose an action"
  items={items}
  onItemSelect={(item) => {
    console.log("Selected:", item);
  }}
/>`}
        />

        <div className="infinity-doc-api-note">
          DropdownMenu calls its own <code>onItemSelect</code> callback when
          an item is selected. The individual item's <code>onSelect</code>{" "}
          callback is also handled by the embedded Menu component.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Controlled Visibility"
        description="Use open and onOpenChange when the dropdown visibility needs to be controlled by a parent component."
      >
        <DocsPreview title="Controlled dropdown">
          <div className="infinity-doc-dropdown-controlled">
            <div className="infinity-doc-dropdown-controls">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setControlledOpen(!controlledOpen)}
              >
                {controlledOpen ? "Close dropdown" : "Open dropdown"}
              </Button>

              <span className="infinity-doc-dropdown-status">
                State: <strong>{controlledOpen ? "Open" : "Closed"}</strong>
              </span>
            </div>

            <DropdownMenu
              trigger="Controlled menu"
              items={basicItems}
              open={controlledOpen}
              onOpenChange={setControlledOpen}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled example"
          code={`import { useState } from "react";
import { DropdownMenu } from "@infinity/ui";

export function Example() {
  const [open, setOpen] = useState(false);

  return (
    <DropdownMenu
      trigger="Controlled menu"
      items={items}
      open={open}
      onOpenChange={setOpen}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="Uncontrolled Visibility"
        description="Use defaultOpen to determine the initial visibility while allowing the component to manage its own state."
      >
        <DocsPreview title="Initially open dropdown">
          <div className="infinity-doc-dropdown-demo">
            <DropdownMenu
              trigger="Initially open"
              items={basicItems}
              defaultOpen
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Default open state"
          code={`<DropdownMenu
  trigger="Initially open"
  items={items}
  defaultOpen
/>`}
        />

        <div className="infinity-doc-api-note">
          <code>defaultOpen</code> only sets the initial state. Use{" "}
          <code>open</code> and <code>onOpenChange</code> for controlled
          visibility.
        </div>
      </DocsSection>

      <DocsSection
        number="13"
        title="Keyboard and Dismissal"
        description="DropdownMenu supports keyboard opening, focus management, Escape dismissal, and closing when clicking outside."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Open with Arrow Down</strong>
            <p>
              Focuses the first enabled menu item when opening the dropdown.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Open with Arrow Up</strong>
            <p>
              Focuses the last enabled menu item when opening the dropdown.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Escape</strong>
            <p>
              Closes the dropdown and returns focus to the trigger.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Click outside</strong>
            <p>
              Closes the dropdown when a pointer interaction occurs outside
              the dropdown wrapper.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Menu keyboard navigation</strong>
            <p>
              Once open, Arrow Up, Arrow Down, Home, and End move focus
              between enabled menu items.
            </p>
          </div>
        </div>

        <div className="infinity-doc-api-note">
          When an item is selected and <code>closeOnSelect</code> is enabled,
          focus returns to the trigger. Escape also returns focus to the
          trigger.
        </div>
      </DocsSection>

      <DocsSection
        number="14"
        title="Accessibility"
        description="The dropdown trigger and embedded menu expose accessible states and relationships."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Trigger semantics</strong>
            <p>
              The trigger is a button with <code>aria-haspopup="menu"</code>{" "}
              and an <code>aria-expanded</code> state.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Menu relationship</strong>
            <p>
              The trigger's <code>aria-controls</code> references the dropdown
              panel while the menu is available.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Accessible labels</strong>
            <p>
              Use <code>triggerAriaLabel</code> and <code>menuAriaLabel</code>{" "}
              to provide meaningful accessible names.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Focus management</strong>
            <p>
              Opening the dropdown moves focus into the menu. Escape and
              selection with automatic closing return focus to the trigger.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="15"
        title="API Reference"
        description="Properties accepted by the DropdownMenu component."
      >
        <DocsPropsTable props={dropdownProps} />
      </DocsSection>

      <DocsSection
        number="16"
        title="Usage Guidelines"
        description="Recommendations for using dropdown menus consistently."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use clear triggers</strong>
            <p>
              Make the trigger label communicate what users can expect to
              find in the dropdown.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep menus focused</strong>
            <p>
              Group related actions and avoid overwhelming users with too
              many menu entries.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose the appropriate placement</strong>
            <p>
              Select top or bottom placement and start or end alignment
              according to the surrounding layout.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use controlled state when needed</strong>
            <p>
              Use controlled visibility when another part of the application
              needs to coordinate the dropdown's open state.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}