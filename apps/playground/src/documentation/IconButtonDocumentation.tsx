import { IconButton } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const variantsCode = `import { IconButton } from "@infinity/ui";

export function IconButtonVariants() {
  return (
    <div>
      <IconButton
        icon={<span>+</span>}
        label="Add item"
        variant="primary"
      />

      <IconButton
        icon={<span>+</span>}
        label="Add item"
        variant="secondary"
      />

      <IconButton
        icon={<span>+</span>}
        label="Add item"
        variant="outline"
      />

      <IconButton
        icon={<span>+</span>}
        label="Add item"
        variant="ghost"
      />

      <IconButton
        icon={<span>×</span>}
        label="Delete item"
        variant="destructive"
      />
    </div>
  );
}`;

const sizesCode = `import { IconButton } from "@infinity/ui";

export function IconButtonSizes() {
  return (
    <div>
      <IconButton
        icon={<span>+</span>}
        label="Add item"
        size="sm"
      />

      <IconButton
        icon={<span>+</span>}
        label="Add item"
        size="md"
      />

      <IconButton
        icon={<span>+</span>}
        label="Add item"
        size="lg"
      />

      <IconButton
        icon={<span>+</span>}
        label="Add item"
        size="xl"
      />
    </div>
  );
}`;

const statesCode = `import { IconButton } from "@infinity/ui";

export function IconButtonStates() {
  return (
    <div>
      <IconButton
        icon={<span>✓</span>}
        label="Confirm"
      />

      <IconButton
        icon={<span>×</span>}
        label="Disabled action"
        disabled
      />

      <IconButton
        icon={<span>↻</span>}
        label="Refreshing"
        loading
      />
    </div>
  );
}`;

const tooltipCode = `import { IconButton } from "@infinity/ui";

export function IconButtonTooltip() {
  return (
    <IconButton
      icon={<span>?</span>}
      label="Help"
      tooltip="Get help with this section"
    />
  );
}`;

const implementationCode = `import { IconButton } from "@infinity/ui";

export function ToolbarActions() {
  return (
    <div>
      <IconButton
        icon={<span>+</span>}
        label="Add new item"
        variant="primary"
        size="md"
        onClick={() => console.log("Add item")}
      />

      <IconButton
        icon={<span>✎</span>}
        label="Edit item"
        variant="ghost"
        tooltip="Edit this item"
        onClick={() => console.log("Edit item")}
      />

      <IconButton
        icon={<span>×</span>}
        label="Delete item"
        variant="destructive"
        onClick={() => console.log("Delete item")}
      />
    </div>
  );
}`;

const iconButtonProps: DocsProp[] = [
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "Required",
    description: "The icon or visual content displayed inside the button.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "Required",
    description:
      "Accessible button label. Used as the button's aria-label and as the default tooltip text.",
  },
  {
    name: "variant",
    type: '"primary" | "secondary" | "outline" | "ghost" | "destructive"',
    defaultValue: '"ghost"',
    description: "Controls the visual appearance of the icon button.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg" | "xl"',
    defaultValue: '"md"',
    description: "Controls the dimensions of the icon button.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description:
      "Displays a loading spinner and disables the button while loading.",
  },
  {
    name: "tooltip",
    type: "string",
    defaultValue: "label",
    description:
      "Optional tooltip text. When omitted, the accessible label is used as the native title.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the button. The button is also disabled while loading.",
  },
  {
    name: "type",
    type: '"button" | "submit" | "reset"',
    defaultValue: '"button"',
    description: "Native HTML button type.",
  },
];

function IconButtonDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="GENERAL COMPONENTS"
        title="Icon Button"
        description="A compact button designed for icon-only actions. Use it for toolbars, tables, navigation controls, and other interfaces where space is limited."
        tag="Component"
      />

      <DocsSection
        number="01"
        title="Variants"
        description="Choose a visual style based on the importance and context of the action."
      >
        <DocsPreview
          title="Available variants"
          description="Icon Button provides five visual variants."
        >
          <div className="infinity-doc-icon-button-row">
            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>+</span>}
                label="Add item"
                variant="primary"
              />
              <span>Primary</span>
            </div>

            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>+</span>}
                label="Add item"
                variant="secondary"
              />
              <span>Secondary</span>
            </div>

            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>+</span>}
                label="Add item"
                variant="outline"
              />
              <span>Outline</span>
            </div>

            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>+</span>}
                label="Add item"
                variant="ghost"
              />
              <span>Ghost</span>
            </div>

            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>×</span>}
                label="Delete item"
                variant="destructive"
              />
              <span>Destructive</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={variantsCode}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Sizes"
        description="Four size options help maintain consistent proportions across different interface layouts."
      >
        <DocsPreview
          title="Available sizes"
          description="The default size is md."
        >
          <div className="infinity-doc-icon-button-row infinity-doc-icon-button-sizes">
            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>+</span>}
                label="Add item"
                size="sm"
              />
              <span>Small</span>
            </div>

            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>+</span>}
                label="Add item"
                size="md"
              />
              <span>Medium</span>
            </div>

            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>+</span>}
                label="Add item"
                size="lg"
              />
              <span>Large</span>
            </div>

            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>+</span>}
                label="Add item"
                size="xl"
              />
              <span>Extra large</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size examples"
          code={sizesCode}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="States"
        description="Icon Button supports disabled and loading states to communicate interaction availability."
      >
        <DocsPreview
          title="Button states"
          description="Loading automatically disables the button and replaces its icon with a spinner."
        >
          <div className="infinity-doc-icon-button-row">
            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>✓</span>}
                label="Confirm"
                variant="primary"
              />
              <span>Default</span>
            </div>

            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>×</span>}
                label="Disabled action"
                disabled
              />
              <span>Disabled</span>
            </div>

            <div className="infinity-doc-icon-button-example">
              <IconButton
                icon={<span>↻</span>}
                label="Refreshing"
                loading
              />
              <span>Loading</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="State examples"
          code={statesCode}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Tooltip"
        description="The tooltip property lets you provide additional descriptive text. If omitted, the button label is used."
      >
        <DocsPreview
          title="Custom tooltip"
          description="Hover over the button to see its native title tooltip."
        >
          <div className="infinity-doc-icon-button-row">
            <IconButton
              icon={<span>?</span>}
              label="Help"
              tooltip="Get help with this section"
              variant="outline"
            />

            <IconButton
              icon={<span>i</span>}
              label="More information"
              variant="ghost"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Tooltip example"
          code={tooltipCode}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Implementation"
        description="Use Icon Button for compact actions where the icon communicates the action and the label provides accessibility."
      >
        <DocsCodeBlock
          title="Toolbar actions"
          code={implementationCode}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="API Reference"
        description="Properties available on the IconButton component."
      >
        <DocsPropsTable
          props={iconButtonProps}
          note="IconButton also supports all standard HTML button attributes, including onClick, name, value, form, and aria-related attributes. It forwards its ref to the underlying HTML button element."
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Usage Guidelines"
        description="Follow these guidelines to make icon-only actions clear and accessible."
      >
        <ul className="infinity-doc-guidelines">
          <li>
            Always provide a meaningful label. It is used as the button's
            accessible name for assistive technologies.
          </li>
          <li>
            Choose icons that clearly communicate the action being performed.
          </li>
          <li>
            Use the destructive variant for actions that remove or permanently
            affect data.
          </li>
          <li>
            Use tooltips when the icon's meaning may not be immediately obvious.
          </li>
          <li>
            Use the loading state while an action is being processed to prevent
            repeated interaction.
          </li>
          <li>
            Keep icon sizing visually consistent when placing multiple icon
            buttons together.
          </li>
        </ul>
      </DocsSection>
    </div>
  );
}

export default IconButtonDocumentation;