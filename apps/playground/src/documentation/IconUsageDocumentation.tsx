
import { InfinityIcon } from "@infinity/icons";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const iconProps: DocsProp[] = [
  {
    name: "name",
    type: "IconName",
    defaultValue: "Required",
    description: "Public name of the icon from the generated icon catalogue.",
  },
  {
    name: "size",
    type: '"xs" | "sm" | "md" | "lg" | "xl" | number | string',
    defaultValue: '"md"',
    description: "Preset icon size or a custom CSS font-size value.",
  },
  {
    name: "color",
    type: "string",
    defaultValue: '"currentColor"',
    description: "Icon color. Accepts CSS color values.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Accessible name for meaningful icons. Without a label, the icon is hidden from assistive technology.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class names.",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "undefined",
    description: "Additional inline styles.",
  },
];

export default function IconUsageDocumentation() {
  return (
    <div className="icon-usage-documentation">
      <DocsPageHeader
        category="Icons"
        title="Icon Usage"
        description="Learn how to install, import, and use Infinity icons in React applications."
        metadata={[
          "React component",
          "TypeScript support",
          "Accessible rendering",
        ]}
      />

      <DocsSection
        number="01"
        title="Installation"
        description="The icon package is independent of the Infinity UI package. Install it only when your application needs Infinity icons."
      >
        <DocsCodeBlock
          title="Install icons"
          code={`pnpm add @infinity/icons`}
        />

        <DocsCodeBlock
          title="Install UI and icons together"
          code={`pnpm add @infinity/ui @infinity/icons`}
        />

        <div className="icon-docs-note">
          <strong>Important</strong>
          <p>
            Installing @infinity/ui does not require
            @infinity/icons. Both packages can be used independently.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="02"
        title="Importing icons"
        description="Import InfinityIcon from the separate icon package."
      >
        <DocsCodeBlock
          title="Import"
          code={`import { InfinityIcon } from "@infinity/icons";`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Basic usage"
        description="Provide a valid icon name using the name property."
      >
        <DocsPreview title="Basic icons">
          <div className="icon-usage-demo-row">
            <div>
              <InfinityIcon name="infinity-home" />
              <span>Home</span>
            </div>
            <div>
              <InfinityIcon name="infinity-search" />
              <span>Search</span>
            </div>
            <div>
              <InfinityIcon name="infinity-user" />
              <span>User</span>
            </div>
            <div>
              <InfinityIcon name="infinity-settings" />
              <span>Settings</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Example"
          code={`<InfinityIcon name="infinity-home" />
<InfinityIcon name="infinity-search" />
<InfinityIcon name="infinity-user" />
<InfinityIcon name="infinity-settings" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Icon sizes"
        description="Use five predefined sizes or provide your own CSS font-size value."
      >
        <DocsPreview title="Preset sizes">
          <div className="icon-usage-size-demo">
            {(["xs", "sm", "md", "lg", "xl"] as const).map(
              (size) => (
                <div key={size}>
                  <InfinityIcon
                    name="infinity-star"
                    size={size}
                  />
                  <span>{size}</span>
                </div>
              )
            )}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Preset sizes"
          code={`<InfinityIcon name="infinity-star" size="xs" />
<InfinityIcon name="infinity-star" size="sm" />
<InfinityIcon name="infinity-star" size="md" />
<InfinityIcon name="infinity-star" size="lg" />
<InfinityIcon name="infinity-star" size="xl" />`}
        />

        <DocsPreview title="Custom sizes">
          <div className="icon-usage-size-demo">
            <div>
              <InfinityIcon name="infinity-star" size={18} />
              <span>18px</span>
            </div>
            <div>
              <InfinityIcon name="infinity-star" size={28} />
              <span>28px</span>
            </div>
            <div>
              <InfinityIcon name="infinity-star" size="2.5rem" />
              <span>2.5rem</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom sizes"
          code={`<InfinityIcon name="infinity-star" size={18} />
<InfinityIcon name="infinity-star" size={28} />
<InfinityIcon name="infinity-star" size="2.5rem" />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Icon colors"
        description="Use the color property to customize the icon. By default, icons inherit the current text color."
      >
        <DocsPreview title="Color examples">
          <div className="icon-usage-color-demo">
            <div>
              <InfinityIcon
                name="infinity-heart"
                size="2rem"
                color="#DC2626"
              />
              <span>Red</span>
            </div>
            <div>
              <InfinityIcon
                name="infinity-check"
                size="2rem"
                color="#16A34A"
              />
              <span>Green</span>
            </div>
            <div>
              <InfinityIcon
                name="infinity-info"
                size="2rem"
                color="#2563EB"
              />
              <span>Blue</span>
            </div>
            <div>
              <InfinityIcon
                name="infinity-star"
                size="2rem"
                color="#D97706"
              />
              <span>Amber</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Color property"
          code={`<InfinityIcon
  name="infinity-heart"
  color="#DC2626"
/>

<InfinityIcon
  name="infinity-check"
  color="#16A34A"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Accessibility"
        description="Use label when an icon communicates meaningful information. Decorative icons are hidden from assistive technology automatically."
      >
        <DocsPreview title="Meaningful icon">
          <div className="icon-usage-accessibility-demo">
            <InfinityIcon
              name="infinity-warning"
              size="xl"
              color="#D97706"
              label="Warning"
            />
            <span>Warning: Please review this information.</span>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Accessible icon"
          code={`<InfinityIcon
  name="infinity-warning"
  label="Warning"
/>

// Decorative icon: no label required
<InfinityIcon name="infinity-home" />`}
        />

        <div className="icon-docs-note">
          <strong>Accessibility guidance</strong>
          <p>
            Icons without a label receive aria-hidden="true".
            Icons with a label receive role="img" and an
            accessible aria-label.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Component API"
        description="Properties supported by InfinityIcon."
      >
        <DocsPropsTable props={iconProps} />
        <div className="icon-docs-note">
          <strong>HTML attributes</strong>
          <p>
            InfinityIcon also accepts standard HTML span
            attributes except children, which is controlled
            by the component.
          </p>
        </div>
      </DocsSection>
    </div>
  );
}
