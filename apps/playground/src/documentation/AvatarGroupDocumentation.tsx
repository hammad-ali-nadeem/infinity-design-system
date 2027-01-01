
import {
  Avatar,
  AvatarGroup,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const avatarGroupProps: DocsProp[] = [
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Avatar elements displayed inside the group.",
  },
  {
    name: "max",
    type: "number",
    defaultValue: "undefined",
    description: "Maximum number of child elements displayed before showing the overflow count.",
  },
  {
    name: "size",
    type: '"xs" | "sm" | "md" | "lg"',
    defaultValue: "md",
    description: "Controls the AvatarGroup size variant, including the overflow indicator.",
  },
  {
    name: "spacing",
    type: "number",
    defaultValue: "8",
    description: "Controls the overlap spacing between group items in pixels.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: '"Avatar group"',
    description: "Accessible label applied to the group container.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class names.",
  },
];

export default function AvatarGroupDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="General"
        title="Avatar Group"
        description="A layout component that arranges multiple Avatar elements in an overlapping group, with optional limits and an automatic overflow indicator."
        metadata={["Overlapping layout", "Overflow indicator", "Accessible group"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Place multiple Avatar components inside AvatarGroup to create an overlapping collection."
      >
        <DocsPreview title="Default avatar group">
          <AvatarGroup>
            <Avatar name="John Smith" />
            <Avatar name="Sarah Johnson" />
            <Avatar name="Michael Brown" />
            <Avatar name="Emily Davis" />
          </AvatarGroup>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Avatar, AvatarGroup } from "@infinity/ui";

<AvatarGroup>
  <Avatar name="John Smith" />
  <Avatar name="Sarah Johnson" />
  <Avatar name="Michael Brown" />
  <Avatar name="Emily Davis" />
</AvatarGroup>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Group sizes"
        description="AvatarGroup supports four size variants: xs, sm, md, and lg. Child Avatar elements have their own independent size properties."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-avatar-group-stack">
            <div className="infinity-doc-avatar-group-example">
              <span>Extra small</span>
              <AvatarGroup size="xs">
                <Avatar size="xs" name="John Smith" />
                <Avatar size="xs" name="Sarah Johnson" />
                <Avatar size="xs" name="Michael Brown" />
              </AvatarGroup>
            </div>

            <div className="infinity-doc-avatar-group-example">
              <span>Small</span>
              <AvatarGroup size="sm">
                <Avatar size="sm" name="John Smith" />
                <Avatar size="sm" name="Sarah Johnson" />
                <Avatar size="sm" name="Michael Brown" />
              </AvatarGroup>
            </div>

            <div className="infinity-doc-avatar-group-example">
              <span>Medium</span>
              <AvatarGroup size="md">
                <Avatar size="md" name="John Smith" />
                <Avatar size="md" name="Sarah Johnson" />
                <Avatar size="md" name="Michael Brown" />
              </AvatarGroup>
            </div>

            <div className="infinity-doc-avatar-group-example">
              <span>Large</span>
              <AvatarGroup size="lg">
                <Avatar size="lg" name="John Smith" />
                <Avatar size="lg" name="Sarah Johnson" />
                <Avatar size="lg" name="Michael Brown" />
              </AvatarGroup>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Group sizes"
          code={`<AvatarGroup size="xs">
  <Avatar size="xs" name="John Smith" />
  <Avatar size="xs" name="Sarah Johnson" />
</AvatarGroup>

<AvatarGroup size="sm">
  <Avatar size="sm" name="John Smith" />
  <Avatar size="sm" name="Sarah Johnson" />
</AvatarGroup>

<AvatarGroup size="md">
  <Avatar size="md" name="John Smith" />
  <Avatar size="md" name="Sarah Johnson" />
</AvatarGroup>

<AvatarGroup size="lg">
  <Avatar size="lg" name="John Smith" />
  <Avatar size="lg" name="Sarah Johnson" />
</AvatarGroup>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Maximum visible avatars"
        description="Use max to limit the number of visible child elements. The component automatically calculates and displays the remaining count."
      >
        <DocsPreview title="Maximum visible items">
          <div className="infinity-doc-avatar-group-stack">
            <div className="infinity-doc-avatar-group-example">
              <span>Maximum 2</span>
              <AvatarGroup max={2}>
                <Avatar name="John Smith" />
                <Avatar name="Sarah Johnson" />
                <Avatar name="Michael Brown" />
                <Avatar name="Emily Davis" />
                <Avatar name="David Wilson" />
              </AvatarGroup>
            </div>

            <div className="infinity-doc-avatar-group-example">
              <span>Maximum 3</span>
              <AvatarGroup max={3}>
                <Avatar name="John Smith" />
                <Avatar name="Sarah Johnson" />
                <Avatar name="Michael Brown" />
                <Avatar name="Emily Davis" />
                <Avatar name="David Wilson" />
              </AvatarGroup>
            </div>

            <div className="infinity-doc-avatar-group-example">
              <span>Maximum 4</span>
              <AvatarGroup max={4}>
                <Avatar name="John Smith" />
                <Avatar name="Sarah Johnson" />
                <Avatar name="Michael Brown" />
                <Avatar name="Emily Davis" />
                <Avatar name="David Wilson" />
              </AvatarGroup>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Maximum visible avatars"
          code={`<AvatarGroup max={3}>
  <Avatar name="John Smith" />
  <Avatar name="Sarah Johnson" />
  <Avatar name="Michael Brown" />
  <Avatar name="Emily Davis" />
  <Avatar name="David Wilson" />
</AvatarGroup>

// Displays 3 avatars and an overflow indicator: +2`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Custom spacing"
        description="Control the overlap between child elements using the spacing property. Values are specified in pixels."
      >
        <DocsPreview title="Spacing variations">
          <div className="infinity-doc-avatar-group-stack">
            <div className="infinity-doc-avatar-group-example">
              <span>Compact — 4px</span>
              <AvatarGroup spacing={4}>
                <Avatar name="John Smith" />
                <Avatar name="Sarah Johnson" />
                <Avatar name="Michael Brown" />
              </AvatarGroup>
            </div>

            <div className="infinity-doc-avatar-group-example">
              <span>Default — 8px</span>
              <AvatarGroup spacing={8}>
                <Avatar name="John Smith" />
                <Avatar name="Sarah Johnson" />
                <Avatar name="Michael Brown" />
              </AvatarGroup>
            </div>

            <div className="infinity-doc-avatar-group-example">
              <span>Wide — 12px</span>
              <AvatarGroup spacing={12}>
                <Avatar name="John Smith" />
                <Avatar name="Sarah Johnson" />
                <Avatar name="Michael Brown" />
              </AvatarGroup>
            </div>

            <div className="infinity-doc-avatar-group-example">
              <span>Extra wide — 18px</span>
              <AvatarGroup spacing={18}>
                <Avatar name="John Smith" />
                <Avatar name="Sarah Johnson" />
                <Avatar name="Michael Brown" />
              </AvatarGroup>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom spacing"
          code={`<AvatarGroup spacing={4}>
  <Avatar name="John Smith" />
  <Avatar name="Sarah Johnson" />
</AvatarGroup>

<AvatarGroup spacing={8}>
  <Avatar name="John Smith" />
  <Avatar name="Sarah Johnson" />
</AvatarGroup>

<AvatarGroup spacing={12}>
  <Avatar name="John Smith" />
  <Avatar name="Sarah Johnson" />
</AvatarGroup>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Combining group properties"
        description="Combine size, maximum visible items, spacing, and accessibility labels to configure the group."
      >
        <DocsPreview title="Combined configuration">
          <AvatarGroup
            size="lg"
            max={3}
            spacing={10}
            label="Project team members"
          >
            <Avatar name="John Smith" size="lg" />
            <Avatar name="Sarah Johnson" size="lg" />
            <Avatar name="Michael Brown" size="lg" />
            <Avatar name="Emily Davis" size="lg" />
            <Avatar name="David Wilson" size="lg" />
            <Avatar name="Olivia Taylor" size="lg" />
          </AvatarGroup>
        </DocsPreview>

        <DocsCodeBlock
          title="Combined configuration"
          code={`<AvatarGroup
  size="lg"
  max={3}
  spacing={10}
  label="Project team members"
>
  <Avatar name="John Smith" size="lg" />
  <Avatar name="Sarah Johnson" size="lg" />
  <Avatar name="Michael Brown" size="lg" />
  <Avatar name="Emily Davis" size="lg" />
  <Avatar name="David Wilson" size="lg" />
  <Avatar name="Olivia Taylor" size="lg" />
</AvatarGroup>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Native HTML attributes"
        description="AvatarGroup supports standard div HTML attributes and forwards its ref to the underlying div element."
      >
        <DocsPreview title="Custom class and attributes">
          <AvatarGroup
            className="custom-team-group"
            id="project-team"
            aria-label="Development team"
          >
            <Avatar name="John Smith" />
            <Avatar name="Sarah Johnson" />
            <Avatar name="Michael Brown" />
          </AvatarGroup>
        </DocsPreview>

        <DocsCodeBlock
          title="HTML attributes"
          code={`<AvatarGroup
  className="custom-team-group"
  id="project-team"
  aria-label="Development team"
>
  <Avatar name="John Smith" />
  <Avatar name="Sarah Johnson" />
  <Avatar name="Michael Brown" />
</AvatarGroup>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="API reference"
        description="Complete properties supported by AvatarGroup."
      >
        <DocsPropsTable props={avatarGroupProps} />
      </DocsSection>

      <DocsSection
        number="08"
        title="Usage guidelines"
        description="Recommended practices for displaying collections of users."
      >
        <div className="infinity-doc-guidelines">
          <div>
            <strong>Use consistent child sizes</strong>
            <p>Keep child Avatar elements at matching sizes for a visually consistent group.</p>
          </div>

          <div>
            <strong>Limit visible items</strong>
            <p>Use max to prevent large collections from occupying excessive horizontal space.</p>
          </div>

          <div>
            <strong>Adjust overlap carefully</strong>
            <p>Choose spacing values that preserve enough visibility of each avatar.</p>
          </div>

          <div>
            <strong>Provide an accessible label</strong>
            <p>Describe the purpose of the group using the label property.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
