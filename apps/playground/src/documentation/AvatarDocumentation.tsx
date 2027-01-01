
import { Avatar } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const avatarExample = `import { Avatar } from "@infinity/ui";

export function AvatarExample() {
  return (
    <>
      <Avatar name="John Smith" />

      <Avatar
        initials="JD"
        size="lg"
        shape="circle"
      />

      <Avatar
        name="Sarah Wilson"
        size="xl"
        shape="square"
      />

      <Avatar
        name="Alex Morgan"
        status="online"
        showStatus
      />

      <Avatar
        fallback={<span>?</span>}
        size="lg"
      />
    </>
  );
}`;

const props: DocsProp[] = [
  {
    name: "src",
    type: "string",
    defaultValue: "undefined",
    description: "Image URL displayed inside the avatar.",
  },
  {
    name: "alt",
    type: "string",
    defaultValue: "undefined",
    description: "Accessible name for the avatar image.",
  },
  {
    name: "name",
    type: "string",
    defaultValue: "undefined",
    description: "User name used to generate initials and the accessible label.",
  },
  {
    name: "initials",
    type: "string",
    defaultValue: "undefined",
    description: "Explicit initials displayed when an image or custom fallback is not used. Only the first two characters are displayed.",
  },
  {
    name: "fallback",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Custom content displayed when no image is available or the image fails to load.",
  },
  {
    name: "size",
    type: "AvatarSize",
    defaultValue: '"md"',
    description: "Controls the dimensions of the avatar.",
  },
  {
    name: "shape",
    type: "AvatarShape",
    defaultValue: '"circle"',
    description: "Controls whether the avatar is circular or square.",
  },
  {
    name: "status",
    type: "AvatarStatus",
    defaultValue: "undefined",
    description: "Defines the status indicator appearance.",
  },
  {
    name: "showStatus",
    type: "boolean",
    defaultValue: "false",
    description: "Controls whether the status indicator is displayed.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class names.",
  },
  {
    name: "HTML attributes",
    type: "HTMLAttributes<HTMLSpanElement>",
    defaultValue: "—",
    description: "Supports standard HTML span attributes and event handlers.",
  },
  {
    name: "ref",
    type: "HTMLSpanElement",
    defaultValue: "—",
    description: "Forwarded reference to the avatar span element.",
  },
];

const sizes = ["xs", "sm", "md", "lg", "xl", "2xl"] as const;

const statuses = [
  "online",
  "offline",
  "away",
  "busy",
] as const;

export default function AvatarDocumentation() {
  return (
    <article className="infinity-doc-page">
      <DocsPageHeader
        category="GENERAL COMPONENTS"
        title="Avatar"
        description="Avatars represent users and people through profile images, initials, or custom fallback content. They can also communicate presence and availability using status indicators."
        tag="Component"
        metadata={[
          "Package: @infinity/ui",
          "TypeScript supported",
          "Accessible markup",
        ]}
      />

      {/* 01 - Sizes */}
      <DocsSection
        number="01"
        title="Sizes"
        description="Six available sizes let you adapt avatars to different interface contexts, from compact lists to prominent profile displays."
      >
        <DocsPreview
          title="Available sizes"
          description="All six sizes are displayed below for comparison."
        >
          <div className="infinity-doc-avatar-row infinity-doc-avatar-sizes">
            {sizes.map((size) => (
              <div className="infinity-doc-avatar-example" key={size}>
                <Avatar initials="JD" size={size} />
                <span>{size}</span>
              </div>
            ))}
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 02 - Shapes */}
      <DocsSection
        number="02"
        title="Shapes"
        description="Choose between circular and square avatar shapes to suit your application's visual language."
      >
        <DocsPreview title="Avatar shapes">
          <div className="infinity-doc-avatar-row">
            <div className="infinity-doc-avatar-example">
              <Avatar initials="JD" size="xl" shape="circle" />
              <span>Circle</span>
            </div>

            <div className="infinity-doc-avatar-example">
              <Avatar initials="JD" size="xl" shape="square" />
              <span>Square</span>
            </div>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 03 - Initials */}
      <DocsSection
        number="03"
        title="Initials"
        description="When no image is available, avatars can display initials generated from a user's name or provided explicitly."
      >
        <DocsPreview
          title="Generated and custom initials"
          description="Name-based initials use the first character of up to two name parts."
        >
          <div className="infinity-doc-avatar-row">
            <div className="infinity-doc-avatar-example">
              <Avatar name="John Smith" size="xl" />
              <span>Generated: JS</span>
            </div>

            <div className="infinity-doc-avatar-example">
              <Avatar name="Sarah Wilson" size="xl" />
              <span>Generated: SW</span>
            </div>

            <div className="infinity-doc-avatar-example">
              <Avatar initials="JD" size="xl" />
              <span>Custom: JD</span>
            </div>

            <div className="infinity-doc-avatar-example">
              <Avatar initials="abc" size="xl" />
              <span>First two: AB</span>
            </div>

            <div className="infinity-doc-avatar-example">
              <Avatar size="xl" />
              <span>No name: ?</span>
            </div>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 04 - Images */}
      <DocsSection
        number="04"
        title="Profile images"
        description="Provide an image URL using the src property to display a user's profile picture."
      >
        <DocsPreview
          title="Image avatars"
          description="The component displays the image when it loads successfully."
        >
          <div className="infinity-doc-avatar-row">
            <div className="infinity-doc-avatar-example">
              <Avatar
                src="https://i.pravatar.cc/120?img=12"
                alt="Profile photo of Alex"
                size="xl"
              />
              <span>Image</span>
            </div>

            <div className="infinity-doc-avatar-example">
              <Avatar
                src="https://i.pravatar.cc/120?img=32"
                alt="Profile photo of Sarah"
                size="xl"
                shape="square"
              />
              <span>Square image</span>
            </div>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 05 - Fallback */}
      <DocsSection
        number="05"
        title="Fallback content"
        description="Provide custom React content to display when an image is unavailable or fails to load."
      >
        <DocsPreview
          title="Custom fallback"
          description="Fallback content takes priority over generated initials when no usable image is displayed."
        >
          <div className="infinity-doc-avatar-row">
            <div className="infinity-doc-avatar-example">
              <Avatar
                fallback={<span>?</span>}
                size="xl"
              />
              <span>Custom symbol</span>
            </div>

            <div className="infinity-doc-avatar-example">
              <Avatar
                name="John Smith"
                fallback={<span>JS</span>}
                size="xl"
              />
              <span>Custom initials</span>
            </div>

            <div className="infinity-doc-avatar-example">
              <Avatar
                src="https://invalid.example/avatar.png"
                name="Alex Morgan"
                size="xl"
              />
              <span>Image fallback</span>
            </div>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 06 - Status */}
      <DocsSection
        number="06"
        title="Status indicators"
        description="Display a small status indicator to communicate whether a user is online, offline, away, or busy."
      >
        <DocsPreview
          title="Available statuses"
          description="The showStatus property must be enabled and a status value must be provided."
        >
          <div className="infinity-doc-avatar-row">
            {statuses.map((status) => (
              <div className="infinity-doc-avatar-example" key={status}>
                <Avatar
                  initials="JD"
                  size="xl"
                  status={status}
                  showStatus
                />
                <span>{status}</span>
              </div>
            ))}
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 07 - Combined options */}
      <DocsSection
        number="07"
        title="Combined options"
        description="Combine sizes, shapes, custom initials, images, and status indicators to create different avatar appearances."
      >
        <DocsPreview title="Combined avatar configurations">
          <div className="infinity-doc-avatar-row">
            <div className="infinity-doc-avatar-example">
              <Avatar
                initials="JD"
                size="lg"
                shape="circle"
                status="online"
                showStatus
              />
              <span>Online circle</span>
            </div>

            <div className="infinity-doc-avatar-example">
              <Avatar
                initials="SW"
                size="lg"
                shape="square"
                status="busy"
                showStatus
              />
              <span>Busy square</span>
            </div>

            <div className="infinity-doc-avatar-example">
              <Avatar
                name="Alex Morgan"
                size="2xl"
                status="away"
                showStatus
              />
              <span>Away profile</span>
            </div>
          </div>
        </DocsPreview>
      </DocsSection>

      {/* 08 - Implementation */}
      <DocsSection
        number="08"
        title="Implementation"
        description="Import Avatar from the Infinity UI package and use it directly in your React components."
      >
        <DocsCodeBlock
          title="AvatarExample.tsx"
          code={avatarExample}
        />
      </DocsSection>

      {/* 09 - API Reference */}
      <DocsSection
        number="09"
        title="API Reference"
        description="Properties available when using the Avatar component."
      >
        <DocsPropsTable
          props={props}
          note="Avatar also supports standard HTML span attributes, including id, title, onClick, aria-label, data attributes and other native properties."
        />

        <div className="infinity-doc-type-reference">
          <h3>AvatarSize</h3>

          <div className="infinity-doc-type-list">
            {sizes.map((size) => (
              <code key={size}>"{size}"</code>
            ))}
          </div>

          <h3>AvatarShape</h3>

          <div className="infinity-doc-type-list">
            <code>"circle"</code>
            <code>"square"</code>
          </div>

          <h3>AvatarStatus</h3>

          <div className="infinity-doc-type-list">
            {statuses.map((status) => (
              <code key={status}>"{status}"</code>
            ))}
          </div>
        </div>
      </DocsSection>

      {/* 10 - Usage guidelines */}
      <DocsSection
        number="10"
        title="Usage guidelines"
        description="Recommendations for using avatars consistently and accessibly."
      >
        <ul className="infinity-doc-guidelines">
          <li>
            Provide meaningful alt or name values so avatars have an accessible label.
          </li>

          <li>
            Use consistent avatar sizes within the same interface context.
          </li>

          <li>
            Use initials as a fallback when profile images are unavailable.
          </li>

          <li>
            Enable showStatus only when the status information is relevant.
          </li>

          <li>
            Do not rely on status colors alone to communicate important information.
          </li>

          <li>
            Use square avatars consistently for applications that prefer a more structured profile appearance.
          </li>
        </ul>
      </DocsSection>

      {/* Bottom navigation */}
      <div className="infinity-doc-bottom-nav">
        <div className="infinity-doc-bottom-nav__item">
          <span>PREVIOUS</span>
          <strong>Badge</strong>
        </div>

        <div className="infinity-doc-bottom-nav__item infinity-doc-bottom-nav__item--next">
          <span>NEXT COMPONENT</span>
          <strong>Avatar Group →</strong>
        </div>
      </div>
    </article>
  );
}
