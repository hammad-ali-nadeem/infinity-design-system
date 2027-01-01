import { useState } from "react";
import {
  ContextMenu,
  type MenuEntry,
  type MenuItem,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems: MenuEntry[] = [
  { id: "cut", label: "Cut", shortcut: "Ctrl + X" },
  { id: "copy", label: "Copy", shortcut: "Ctrl + C" },
  { id: "paste", label: "Paste", shortcut: "Ctrl + V" },
];

const editingItems: MenuEntry[] = [
  { id: "edit", label: "Edit", shortcut: "Ctrl + E" },
  { id: "duplicate", label: "Duplicate" },
  { id: "separator-1", type: "separator" },
  { id: "archive", label: "Archive" },
  { id: "delete", label: "Delete", danger: true },
];

const disabledItems: MenuEntry[] = [
  { id: "open", label: "Open" },
  { id: "rename", label: "Rename", disabled: true },
  { id: "duplicate", label: "Duplicate" },
  { id: "delete", label: "Delete", danger: true },
];

const contextMenuProps: DocsProp[] = [
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Content that acts as the right-click and keyboard context-menu target.",
  },
  {
    name: "items",
    type: "MenuEntry[]",
    defaultValue: "Required",
    description: "Menu items and separators displayed when the context menu opens.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents the context menu from opening and closes it if already open.",
  },
  {
    name: "menuSize",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the size of the embedded Menu.",
  },
  {
    name: "menuVariant",
    type: '"default" | "bordered" | "compact"',
    defaultValue: '"default"',
    description: "Controls the visual variant of the embedded Menu.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: '"Context menu"',
    description: "Accessible label passed to the embedded Menu.",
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
    description: "Content displayed as the menu item's label.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional icon displayed with the menu item.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional supporting description for the menu item.",
  },
  {
    name: "shortcut",
    type: "string",
    defaultValue: "undefined",
    description: "Optional keyboard shortcut text displayed with the item.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents the item from being selected.",
  },
  {
    name: "danger",
    type: "boolean",
    defaultValue: "false",
    description: "Applies the danger styling to the item.",
  },
  {
    name: "onSelect",
    type: "() => void",
    defaultValue: "undefined",
    description: "Callback invoked when the item is selected.",
  },
];

export default function ContextMenuDocumentation() {
  const [selectedAction, setSelectedAction] = useState("None");
  const [disabled, setDisabled] = useState(false);

  const handleSelection = (item: MenuItem) => {
    setSelectedAction(String(item.label));
  };

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Navigation"
        title="Context Menu"
        description="A contextual action menu that appears at the pointer position when users right-click a target or invoke the context-menu keyboard command."
        metadata={[
          "Right-click interaction",
          "Keyboard support",
          "Viewport-aware positioning",
        ]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Wrap any content with ContextMenu and provide the actions that should appear when the user right-clicks the target."
      >
        <DocsPreview
          title="Right-click the target"
          description="Try right-clicking the area below to open its context menu."
        >
          <div className="infinity-doc-context-target">
            <ContextMenu items={basicItems}>
              <div className="infinity-doc-context-surface">
                <span className="infinity-doc-context-symbol">⋯</span>
                <strong>Right-click anywhere here</strong>
                <span>Open the context menu to see available actions.</span>
              </div>
            </ContextMenu>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BasicContextMenu.tsx"
          code={`import { ContextMenu } from "@infinity/ui";

const items = [
  { id: "cut", label: "Cut", shortcut: "Ctrl + X" },
  { id: "copy", label: "Copy", shortcut: "Ctrl + C" },
  { id: "paste", label: "Paste", shortcut: "Ctrl + V" },
];

export function BasicContextMenu() {
  return (
    <ContextMenu items={items}>
      <div>
        Right-click this content
      </div>
    </ContextMenu>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Menu variants"
        description="Use the menuVariant property to select the visual style of the embedded Menu."
      >
        <DocsPreview
          title="Menu variants"
          description="Right-click each target to preview its menu style."
        >
          <div className="infinity-doc-context-examples">
            <div className="infinity-doc-context-example">
              <span className="infinity-doc-example-label">Default</span>
              <ContextMenu items={editingItems} menuVariant="default">
                <div className="infinity-doc-context-card">
                  Default menu
                  <span>Right-click</span>
                </div>
              </ContextMenu>
            </div>

            <div className="infinity-doc-context-example">
              <span className="infinity-doc-example-label">Bordered</span>
              <ContextMenu items={editingItems} menuVariant="bordered">
                <div className="infinity-doc-context-card">
                  Bordered menu
                  <span>Right-click</span>
                </div>
              </ContextMenu>
            </div>

            <div className="infinity-doc-context-example">
              <span className="infinity-doc-example-label">Compact</span>
              <ContextMenu items={editingItems} menuVariant="compact">
                <div className="infinity-doc-context-card">
                  Compact menu
                  <span>Right-click</span>
                </div>
              </ContextMenu>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ContextMenuVariants.tsx"
          code={`<ContextMenu
  items={items}
  menuVariant="default"
>
  <div>Default menu</div>
</ContextMenu>

<ContextMenu
  items={items}
  menuVariant="bordered"
>
  <div>Bordered menu</div>
</ContextMenu>

<ContextMenu
  items={items}
  menuVariant="compact"
>
  <div>Compact menu</div>
</ContextMenu>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Menu sizes"
        description="The menuSize property controls the size of the embedded menu."
      >
        <DocsPreview
          title="Available sizes"
          description="Right-click each target to open the corresponding menu."
        >
          <div className="infinity-doc-context-examples">
            <div className="infinity-doc-context-example">
              <span className="infinity-doc-example-label">Small</span>
              <ContextMenu items={basicItems} menuSize="sm">
                <div className="infinity-doc-context-card">
                  Small menu
                  <span>Right-click</span>
                </div>
              </ContextMenu>
            </div>

            <div className="infinity-doc-context-example">
              <span className="infinity-doc-example-label">Medium</span>
              <ContextMenu items={basicItems} menuSize="md">
                <div className="infinity-doc-context-card">
                  Medium menu
                  <span>Right-click</span>
                </div>
              </ContextMenu>
            </div>

            <div className="infinity-doc-context-example">
              <span className="infinity-doc-example-label">Large</span>
              <ContextMenu items={basicItems} menuSize="lg">
                <div className="infinity-doc-context-card">
                  Large menu
                  <span>Right-click</span>
                </div>
              </ContextMenu>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ContextMenuSizes.tsx"
          code={`<ContextMenu items={items} menuSize="sm">
  <div>Small menu</div>
</ContextMenu>

<ContextMenu items={items} menuSize="md">
  <div>Medium menu</div>
</ContextMenu>

<ContextMenu items={items} menuSize="lg">
  <div>Large menu</div>
</ContextMenu>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Separators and danger items"
        description="Use separator entries to group related actions and danger to visually identify destructive actions."
      >
        <DocsPreview
          title="Grouped actions"
          description="Right-click the target to view grouped actions."
        >
          <div className="infinity-doc-context-target">
            <ContextMenu items={editingItems}>
              <div className="infinity-doc-context-surface">
                <strong>Project document</strong>
                <span>Right-click to edit, duplicate, archive, or delete.</span>
              </div>
            </ContextMenu>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ContextMenuItems.tsx"
          code={`const items = [
  { id: "edit", label: "Edit" },
  { id: "duplicate", label: "Duplicate" },
  { id: "separator-1", type: "separator" },
  { id: "archive", label: "Archive" },
  {
    id: "delete",
    label: "Delete",
    danger: true,
  },
];

<ContextMenu items={items}>
  <div>Project document</div>
</ContextMenu>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Disabled menu items"
        description="Individual menu items can be disabled without disabling the entire context menu."
      >
        <DocsPreview
          title="Disabled action"
          description="Right-click the target to see the disabled Rename action."
        >
          <div className="infinity-doc-context-target">
            <ContextMenu items={disabledItems}>
              <div className="infinity-doc-context-surface">
                <strong>File with restricted actions</strong>
                <span>The Rename action is disabled.</span>
              </div>
            </ContextMenu>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="DisabledContextMenuItem.tsx"
          code={`const items = [
  { id: "open", label: "Open" },
  {
    id: "rename",
    label: "Rename",
    disabled: true,
  },
  { id: "duplicate", label: "Duplicate" },
  { id: "delete", label: "Delete", danger: true },
];

<ContextMenu items={items}>
  <div>Right-click this file</div>
</ContextMenu>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Selection handling"
        description="Use onItemSelect to respond when a user selects an enabled menu item."
      >
        <DocsPreview
          title="Interactive selection"
          description="Right-click the target and select an action."
        >
          <div className="infinity-doc-context-interactive">
            <ContextMenu
              items={editingItems}
              onItemSelect={handleSelection}
            >
              <div className="infinity-doc-context-surface">
                <strong>Action selection demo</strong>
                <span>Right-click and choose an action.</span>
              </div>
            </ContextMenu>

            <p className="infinity-doc-context-status">
              Selected action: <strong>{selectedAction}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ContextMenuSelection.tsx"
          code={`const handleItemSelect = (item) => {
  console.log("Selected:", item.id);
};

<ContextMenu
  items={items}
  onItemSelect={handleItemSelect}
>
  <div>Right-click this content</div>
</ContextMenu>`}
        />

        <div className="infinity-doc-api-note">
          Selecting an enabled item invokes its own onSelect callback first,
          followed by the ContextMenu onItemSelect callback. The menu then
          closes and focus returns to the target.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled context menu"
        description="Set disabled to true to prevent the context menu from opening."
      >
        <DocsPreview
          title="Toggle disabled state"
          description="Change the setting and try right-clicking the target."
        >
          <div className="infinity-doc-context-interactive">
            <label className="infinity-doc-context-toggle">
              <input
                type="checkbox"
                checked={disabled}
                onChange={(event) => setDisabled(event.target.checked)}
              />
              Disable context menu
            </label>

            <ContextMenu items={basicItems} disabled={disabled}>
              <div
                className={[
                  "infinity-doc-context-surface",
                  disabled ? "infinity-doc-context-surface--disabled" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <strong>{disabled ? "Context menu disabled" : "Context menu enabled"}</strong>
                <span>
                  {disabled
                    ? "Right-click interaction is currently disabled."
                    : "Right-click here to open the menu."}
                </span>
              </div>
            </ContextMenu>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="DisabledContextMenu.tsx"
          code={`<ContextMenu
  items={items}
  disabled={true}
>
  <div>Context menu is disabled</div>
</ContextMenu>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Keyboard interaction"
        description="The context menu can be opened without a mouse using the Context Menu key or Shift + F10 when the target is focused."
      >
        <DocsPreview
          title="Keyboard-accessible target"
          description="Focus the target and press the Context Menu key or Shift + F10."
        >
          <div className="infinity-doc-context-target">
            <ContextMenu items={basicItems}>
              <div className="infinity-doc-context-surface">
                <strong>Keyboard interaction target</strong>
                <span>Tab to focus, then press Shift + F10.</span>
              </div>
            </ContextMenu>
          </div>
        </DocsPreview>

        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Open menu</strong>
            <p>
              Right-click, press the Context Menu key, or use Shift + F10
              while the target is focused.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Close menu</strong>
            <p>
              Press Escape or click outside the context menu.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Restore focus</strong>
            <p>
              Escape and item selection return focus to the context menu
              target.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Positioning and viewport boundaries"
        description="The menu opens at the pointer position and adjusts its position to remain within the visible browser viewport."
      >
        <DocsPreview
          title="Pointer-based positioning"
          description="Right-click different areas of the target to see the menu follow the pointer."
        >
          <div className="infinity-doc-context-position-demo">
            <ContextMenu items={editingItems}>
              <div className="infinity-doc-context-position-target">
                <span>Right-click anywhere inside this area</span>
                <span className="infinity-doc-context-position-hint">
                  The menu opens near your pointer.
                </span>
              </div>
            </ContextMenu>
          </div>
        </DocsPreview>

        <div className="infinity-doc-api-note">
          Menu coordinates are calculated relative to the browser viewport.
          When necessary, the component adjusts the menu position to keep it
          at least 8 pixels inside the viewport edges.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Accessibility"
        description="ContextMenu provides keyboard access and accessibility attributes for its interactive target."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Keyboard focus</strong>
            <p>
              The target is focusable when the component is enabled.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Context menu attributes</strong>
            <p>
              The target exposes aria-haspopup, aria-expanded, and
              aria-controls to describe the menu relationship and state.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Initial menu focus</strong>
            <p>
              When the menu opens, focus moves to the first enabled menu item.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Focus restoration</strong>
            <p>
              Escape and item selection return focus to the original target.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="API reference"
        description="Properties accepted by the ContextMenu component."
      >
        <DocsPropsTable props={contextMenuProps} />

        <h3 className="infinity-doc-subheading">MenuItem properties</h3>
        <p className="infinity-doc-section-description">
          Each menu item supports the following properties. ContextMenu also
          accepts separator entries using the MenuEntry type.
        </p>

        <DocsPropsTable props={menuItemProps} />

        <div className="infinity-doc-api-note">
          MenuEntry is a union of MenuItem and MenuSeparator. A separator
          requires a unique id and type set to "separator".
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="Usage guidelines"
        description="Recommendations for using context menus effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Keep actions relevant</strong>
            <p>
              Only include actions that make sense for the content being
              right-clicked.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide keyboard access</strong>
            <p>
              Make sure users can focus the target and invoke its context
              menu without a mouse.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use danger styling carefully</strong>
            <p>
              Reserve danger for destructive or irreversible actions.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Don't rely only on right-click</strong>
            <p>
              Important actions should also be available through another
              visible interaction in your interface.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}