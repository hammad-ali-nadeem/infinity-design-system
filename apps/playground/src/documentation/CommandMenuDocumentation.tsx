
import { useState } from "react";
import { CommandMenu, type CommandMenuItem } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const commandItems = [
  {
    id: "new-document",
    label: "New document",
    description: "Create a new document",
    keywords: ["create", "add", "file"],
  },
  {
    id: "open-document",
    label: "Open document",
    description: "Open an existing document",
    keywords: ["browse", "file"],
  },
  {
    id: "save-document",
    label: "Save document",
    description: "Save your current work",
    keywords: ["store", "export"],
  },
  {
    type: "separator" as const,
    id: "file-separator",
  },
  {
    id: "settings",
    label: "Settings",
    description: "Manage application preferences",
    keywords: ["preferences", "configuration"],
  },
  {
    id: "help",
    label: "Help center",
    description: "Find help and documentation",
    keywords: ["support", "guide"],
  },
];

const groupedCommandItems = [
  {
    id: "dashboard",
    label: "Go to dashboard",
    description: "Open the main dashboard",
    keywords: ["home", "overview"],
  },
  {
    id: "projects",
    label: "Go to projects",
    description: "Browse your projects",
    keywords: ["workspace"],
  },
  {
    type: "separator" as const,
    id: "actions-separator",
  },
  {
    id: "create-project",
    label: "Create project",
    description: "Start a new project",
    keywords: ["new", "add"],
  },
  {
    id: "invite-member",
    label: "Invite member",
    description: "Add someone to your workspace",
    keywords: ["team", "user"],
  },
];

const commandMenuProps: DocsProp[] = [
  {
    name: "items",
    type: "CommandMenuEntry[]",
    defaultValue: "required",
    description: "Commands and separator entries displayed in the menu.",
  },
  {
    name: "trigger",
    type: "ReactNode",
    defaultValue: '"Search commands..."',
    description: "Content displayed inside the trigger button.",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: '"Type a command or search..."',
    description: "Placeholder displayed in the search input.",
  },
  {
    name: "emptyMessage",
    type: "string",
    defaultValue: '"No commands found."',
    description: "Message displayed when no commands match the search.",
  },
  {
    name: "open",
    type: "boolean",
    defaultValue: "undefined",
    description: "Controls visibility when using controlled mode.",
  },
  {
    name: "defaultOpen",
    type: "boolean",
    defaultValue: "false",
    description: "Initial visibility in uncontrolled mode.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    defaultValue: "undefined",
    description: "Called when the menu requests a visibility change.",
  },
  {
    name: "onItemSelect",
    type: "(item: CommandMenuItem) => void",
    defaultValue: "undefined",
    description: "Called when a command is selected.",
  },
  {
    name: "menuSize",
    type: "MenuSize",
    defaultValue: '"md"',
    description: "Size passed to the underlying Menu component.",
  },
  {
    name: "menuVariant",
    type: "MenuVariant",
    defaultValue: '"default"',
    description: "Visual variant passed to the underlying Menu component.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: '"Command menu"',
    description: "Accessible name applied to the command dialog and underlying Menu.",
  },
  {
    name: "closeOnSelect",
    type: "boolean",
    defaultValue: "true",
    description: "Closes the command menu after a command is selected.",
  },
  {
    name: "shortcut",
    type: "boolean",
    defaultValue: "true",
    description: "Enables the Ctrl/Cmd + K shortcut and displays its shortcut hint.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the trigger and prevents the menu from opening.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional class name applied to the root element.",
  },
];

const commandItemProps: DocsProp[] = [
  {
    name: "id",
    type: "string",
    defaultValue: "required",
    description: "Unique identifier for the command.",
  },
  {
    name: "label",
    type: "MenuItem label",
    defaultValue: "required",
    description: "Command label displayed in the menu.",
  },
  {
    name: "description",
    type: "MenuItem description",
    defaultValue: "optional",
    description: "Optional command description. String descriptions are searchable.",
  },
  {
    name: "keywords",
    type: "string[]",
    defaultValue: "undefined",
    description: "Additional words that can match the search query.",
  },
  {
    name: "searchText",
    type: "string",
    defaultValue: "undefined",
    description: "Additional searchable text for the command.",
  },
];

const separatorProps: DocsProp[] = [
  {
    name: "type",
    type: '"separator"',
    defaultValue: "required",
    description: "Identifies the entry as a separator.",
  },
  {
    name: "id",
    type: "string",
    defaultValue: "required",
    description: "Unique identifier for the separator.",
  },
];

function CommandMenuDocumentation() {
  const [selectedCommand, setSelectedCommand] = useState("None selected");
  const [controlledOpen, setControlledOpen] = useState(false);
  const [persistentOpen, setPersistentOpen] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [shortcutEnabled, setShortcutEnabled] = useState(true);

  const handleSelect = (item: CommandMenuItem) => {
  setSelectedCommand(
    typeof item.label === "string" ? item.label : "Selected command"
  );
};

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Navigation"
        title="Command Menu"
        description="A searchable command interface that lets users quickly find and execute actions using a keyboard-friendly menu."
        metadata={["Searchable", "Keyboard shortcut", "Command interface"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Open the command menu to search and select available commands."
      >
        <DocsPreview
          title="Basic command menu"
          description="Open the menu and search for commands by their name or description."
        >
          <div className="infinity-doc-command-preview">
            <CommandMenu
              items={commandItems}
              onItemSelect={handleSelect}
            />
          </div>

          <div className="infinity-doc-command-selection">
            Selected command: <strong>{selectedCommand}</strong>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { CommandMenu } from "@infinity/ui";

const items = [
  {
    id: "new-document",
    label: "New document",
    description: "Create a new document",
    keywords: ["create", "add", "file"],
  },
  {
    id: "settings",
    label: "Settings",
    description: "Manage application preferences",
  },
];

function Example() {
  return (
    <CommandMenu
      items={items}
      onItemSelect={(item) => {
        console.log("Selected:", item.id);
      }}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Search and filtering"
        description="Commands are filtered as users type. Matching checks labels, descriptions, custom search text, and keywords."
      >
        <DocsPreview
          title="Searchable commands"
          description="Try searching for terms such as create, file, support, or preferences."
        >
          <div className="infinity-doc-command-preview">
            <CommandMenu
              items={commandItems}
              placeholder="Search files, actions, or settings..."
              trigger="Search everything..."
              onItemSelect={handleSelect}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Search keywords"
          code={`const items = [
  {
    id: "create",
    label: "New document",
    description: "Create a new document",
    keywords: ["file", "add", "write"],
    searchText: "start a document",
  },
];

<CommandMenu
  items={items}
  placeholder="Search commands..."
/>`}
        />

        <div className="infinity-doc-api-note">
          Search matching is case-insensitive and checks whether the
          entered query appears in the combined searchable text. It is
          substring matching rather than fuzzy search.
        </div>
      </DocsSection>

      <DocsSection
        number="03"
        title="Grouped commands"
        description="Use separator entries to organize related commands into visual groups."
      >
        <DocsPreview
          title="Command groups"
          description="Separators divide related navigation and action commands."
        >
          <div className="infinity-doc-command-preview">
            <CommandMenu
              items={groupedCommandItems}
              trigger="Browse workspace actions..."
              onItemSelect={handleSelect}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Separating command groups"
          code={`const items = [
  {
    id: "dashboard",
    label: "Go to dashboard",
  },
  {
    id: "projects",
    label: "Go to projects",
  },
  {
    type: "separator",
    id: "actions-separator",
  },
  {
    id: "create-project",
    label: "Create project",
  },
];

<CommandMenu items={items} />`}
        />

        <div className="infinity-doc-api-note">
          When a search query is entered, empty groups and unnecessary
          separators are removed. Separators are retained between
          matching command groups.
        </div>
      </DocsSection>

      <DocsSection
        number="04"
        title="Custom trigger and placeholder"
        description="Customize the trigger label and search input placeholder to match the purpose of the command menu."
      >
        <DocsPreview
          title="Custom labels"
          description="This example uses a workspace-specific trigger and search prompt."
        >
          <div className="infinity-doc-command-preview">
            <CommandMenu
              items={groupedCommandItems}
              trigger="Workspace actions"
              placeholder="Find a workspace action..."
              emptyMessage="No workspace actions match your search."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom labels"
          code={`<CommandMenu
  items={items}
  trigger="Workspace actions"
  placeholder="Find a workspace action..."
  emptyMessage="No workspace actions match your search."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Controlled visibility"
        description="Use open and onOpenChange when the parent component needs to control the command menu's visibility."
      >
        <DocsPreview
          title="Controlled command menu"
          description="The external button and command menu share the same visibility state."
        >
          <div className="infinity-doc-command-preview infinity-doc-command-controlled">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setControlledOpen(true)}
            >
              Open commands
            </button>

            <span className="infinity-doc-command-state">
              State: {controlledOpen ? "Open" : "Closed"}
            </span>

            <CommandMenu
              items={commandItems}
              open={controlledOpen}
              onOpenChange={setControlledOpen}
              onItemSelect={handleSelect}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled visibility"
          code={`const [open, setOpen] = useState(false);

<CommandMenu
  items={items}
  open={open}
  onOpenChange={setOpen}
/>`}
        />

        <div className="infinity-doc-api-note">
          In controlled mode, the parent must update the open value in
          response to onOpenChange. The component still reports requests
          to open or close through that callback.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Uncontrolled visibility"
        description="Use defaultOpen to specify the initial visibility while allowing the component to manage its own open state."
      >
        <DocsPreview
          title="Default open state"
          description="This example starts with the command menu open."
        >
          <div className="infinity-doc-command-preview">
            <CommandMenu
              items={commandItems}
              defaultOpen
              trigger="Commands initially open"
              shortcut={false}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Default open"
          code={`<CommandMenu
  items={items}
  defaultOpen
  trigger="Commands initially open"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Selection behavior"
        description="By default, selecting a command closes the menu. Set closeOnSelect to false when users should be able to select multiple commands without closing it."
      >
        <DocsPreview
          title="Keep menu open after selection"
          description="Select a command and the menu will remain open."
        >
          <div className="infinity-doc-command-preview">
            <CommandMenu
              items={commandItems}
              trigger="Select multiple commands..."
              closeOnSelect={false}
              onItemSelect={handleSelect}
            />
          </div>

          <div className="infinity-doc-command-selection">
            Last selected: <strong>{selectedCommand}</strong>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Keep menu open"
          code={`<CommandMenu
  items={items}
  closeOnSelect={false}
  onItemSelect={(item) => {
    console.log("Selected:", item);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Keyboard shortcut"
        description="The command menu supports Ctrl + K or Cmd + K to toggle visibility."
      >
        <DocsPreview
          title="Keyboard shortcut"
          description="Try pressing Ctrl + K on Windows/Linux or Cmd + K on macOS."
        >
          <div className="infinity-doc-command-preview">
            <CommandMenu
              items={commandItems}
              shortcut={shortcutEnabled}
              trigger="Open with keyboard shortcut"
            />
          </div>

          <div className="infinity-doc-command-shortcut-setting">
            <label>
              <input
                type="checkbox"
                checked={shortcutEnabled}
                onChange={(event) =>
                  setShortcutEnabled(event.target.checked)
                }
              />
              Enable global keyboard shortcut
            </label>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disable shortcut"
          code={`<CommandMenu
  items={items}
  shortcut={false}
/>`}
        />

        <div className="infinity-doc-api-note">
          The shortcut is registered on the document while enabled and
          the component is not disabled. The displayed trigger hint is
          currently "Ctrl K".
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Disabled state"
        description="Disable the command menu when its actions are unavailable."
      >
        <DocsPreview
          title="Disabled command menu"
          description="Toggle the disabled setting to enable or disable the trigger."
        >
          <div className="infinity-doc-command-preview">
            <CommandMenu
              items={commandItems}
              disabled={disabled}
              trigger="Command menu"
            />
          </div>

          <div className="infinity-doc-command-shortcut-setting">
            <label>
              <input
                type="checkbox"
                checked={disabled}
                onChange={(event) => setDisabled(event.target.checked)}
              />
              Disable command menu
            </label>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled command menu"
          code={`<CommandMenu
  items={items}
  disabled
/>`}
        />

        <div className="infinity-doc-api-note">
          Disabling an already open command menu closes it. The global
          keyboard shortcut is also inactive while disabled.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Dismissal behavior"
        description="The menu closes when users press Escape or click outside the command panel."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Escape key</strong>
            <p>
              Pressing Escape closes the open command menu.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Outside interaction</strong>
            <p>
              A pointer interaction outside the command panel closes
              the menu.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Selection</strong>
            <p>
              Selecting a command closes the menu by default. This can
              be changed with closeOnSelect.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Search reset</strong>
            <p>
              The search query is cleared whenever the menu is closed
              through its visibility update logic.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="API reference"
        description="Complete list of supported CommandMenu properties."
      >
        <DocsPropsTable props={commandMenuProps} />

        <div className="infinity-doc-api-note">
          CommandMenu also accepts standard HTML div attributes, except
          children, which is reserved by the component.
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="Command item types"
        description="Command items extend the MenuItem type, while separator entries use a dedicated separator shape."
      >
        <h3 className="infinity-doc-subheading">CommandMenuItem</h3>
        <DocsPropsTable
          props={commandItemProps}
          note="CommandMenuItem extends MenuItem, so it also supports the properties defined by the MenuItem type."
        />

        <h3 className="infinity-doc-subheading">CommandMenuSeparator</h3>
        <DocsPropsTable props={separatorProps} />

        <DocsCodeBlock
          title="Entry types"
          code={`export interface CommandMenuItem extends MenuItem {
  keywords?: string[];
  searchText?: string;
}

export interface CommandMenuSeparator {
  type: "separator";
  id: string;
}

export type CommandMenuEntry =
  | CommandMenuItem
  | CommandMenuSeparator;`}
        />
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage guidelines"
        description="Use the command menu to provide quick access to frequently used actions and navigation."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Keep commands recognizable</strong>
            <p>
              Use concise labels that clearly describe the action.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Add useful keywords</strong>
            <p>
              Include common alternative search terms to help users
              discover commands.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Group related actions</strong>
            <p>
              Use separators to distinguish navigation commands from
              application actions.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Avoid overcrowding</strong>
            <p>
              Prioritize useful commands rather than placing every
              application action in one menu.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default CommandMenuDocumentation;
