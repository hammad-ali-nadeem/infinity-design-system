
import { EmptyState, Button } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const emptyStateProps: DocsProp[] = [
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "Required",
    description: "The main heading displayed in the empty state.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional supporting content explaining the empty state.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional icon displayed when an image is not provided.",
  },
  {
    name: "image",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional visual content. Takes precedence over icon.",
  },
  {
    name: "action",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Primary action content, commonly a button.",
  },
  {
    name: "secondaryAction",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional secondary action displayed alongside the primary action.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the overall component size.",
  },
  {
    name: "variant",
    type: '"default" | "bordered" | "minimal"',
    defaultValue: '"default"',
    description: "Controls the visual presentation of the empty state.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class names for custom styling.",
  },
];

export default function EmptyStateDocumentation() {
  return (
    <div className="infinity-component-doc">
      <DocsPageHeader
        category="Feedback"
        title="Empty State"
        description="Guide users when a page, list, or section has no content to display, with helpful messaging and optional actions."
        metadata={["3 variants", "3 sizes", "Custom visuals"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="EmptyState provides a clear message when there is no content available, helping users understand the situation and what they can do next."
      >
        <DocsPreview
          title="Basic empty state"
          description="A simple empty state with a title and description."
        >
          <div className="infinity-doc-empty-state-container">
            <EmptyState
              title="No data available"
              description="There is currently no data to display here."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { EmptyState } from "@infinity/ui";

<EmptyState
  title="No data available"
  description="There is currently no data to display here."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose a visual variant that fits the surrounding interface."
      >
        <DocsPreview
          title="Available variants"
          description="Default, bordered, and minimal presentations."
        >
          <div className="infinity-doc-empty-state-list">
            <EmptyState
              variant="default"
              icon={<span>◇</span>}
              title="Default variant"
              description="A standard empty state presentation."
            />

            <EmptyState
              variant="bordered"
              icon={<span>▢</span>}
              title="Bordered variant"
              description="A bordered presentation for clearly defined sections."
            />

            <EmptyState
              variant="minimal"
              icon={<span>○</span>}
              title="Minimal variant"
              description="A simpler presentation with less visual emphasis."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<EmptyState
  variant="default"
  title="Default variant"
/>

<EmptyState
  variant="bordered"
  title="Bordered variant"
/>

<EmptyState
  variant="minimal"
  title="Minimal variant"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Sizes"
        description="Use the available sizes to suit different interface areas."
      >
        <DocsPreview
          title="Available sizes"
          description="Small, medium, and large empty states."
        >
          <div className="infinity-doc-empty-state-list">
            <EmptyState
              size="sm"
              icon={<span>◇</span>}
              title="Small empty state"
              description="Compact presentation."
            />

            <EmptyState
              size="md"
              icon={<span>◇</span>}
              title="Medium empty state"
              description="Default presentation."
            />

            <EmptyState
              size="lg"
              icon={<span>◇</span>}
              title="Large empty state"
              description="More prominent presentation."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size examples"
          code={`<EmptyState size="sm" title="Small empty state" />
<EmptyState size="md" title="Medium empty state" />
<EmptyState size="lg" title="Large empty state" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Icon"
        description="Provide an icon to give users a visual indication of the empty state."
      >
        <DocsPreview
          title="Custom icon"
          description="The icon is displayed when no image is provided."
        >
          <div className="infinity-doc-empty-state-container">
            <EmptyState
              icon={
                <span className="infinity-doc-empty-state-icon">
                  ☆
                </span>
              }
              title="No favorites yet"
              description="Items you save as favorites will appear here."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Icon example"
          code={`<EmptyState
  icon={<span>☆</span>}
  title="No favorites yet"
  description="Items you save as favorites will appear here."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Image"
        description="Use custom visual content when an illustration is more appropriate than an icon."
      >
        <DocsPreview
          title="Custom image content"
          description="The image property takes precedence over icon."
        >
          <div className="infinity-doc-empty-state-container">
            <EmptyState
              image={
                <div className="infinity-doc-empty-state-illustration">
                  <span>▧</span>
                </div>
              }
              title="Nothing here yet"
              description="Your content will appear here once it is available."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Image example"
          code={`<EmptyState
  image={<YourIllustration />}
  title="Nothing here yet"
  description="Your content will appear here once it is available."
/>`}
        />

        <div className="infinity-doc-api-note">
          The image property accepts ReactNode. You can provide an
          image element, SVG, illustration component, or other custom
          visual content.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Actions"
        description="Provide primary and secondary actions to help users move forward."
      >
        <DocsPreview
          title="Primary and secondary actions"
          description="Actions are displayed below the empty-state content."
        >
          <div className="infinity-doc-empty-state-container">
            <EmptyState
              icon={<span>＋</span>}
              title="No projects found"
              description="Create your first project to get started."
              action={
                <Button size="md">
                  Create project
                </Button>
              }
              secondaryAction={
                <Button size="md" variant="outline">
                  Learn more
                </Button>
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Actions example"
          code={`<EmptyState
  icon={<span>＋</span>}
  title="No projects found"
  description="Create your first project to get started."
  action={<Button>Create project</Button>}
  secondaryAction={<Button variant="outline">Learn more</Button>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Common use cases"
        description="Empty states can communicate different situations throughout an application."
      >
        <DocsPreview
          title="No search results"
          description="Explain that a search did not return matching content."
        >
          <div className="infinity-doc-empty-state-container">
            <EmptyState
              variant="minimal"
              icon={<span>⌕</span>}
              title="No results found"
              description="Try changing your search terms or adjusting your filters."
              action={
                <Button size="sm" variant="outline">
                  Clear filters
                </Button>
              }
            />
          </div>
        </DocsPreview>

        <DocsPreview
          title="Empty inbox"
          description="Provide a friendly message when there are no messages."
        >
          <div className="infinity-doc-empty-state-container">
            <EmptyState
              icon={<span>✉</span>}
              title="Your inbox is empty"
              description="New messages will appear here when you receive them."
            />
          </div>
        </DocsPreview>

        <DocsPreview
          title="No records"
          description="Help users understand an empty data table or record list."
        >
          <div className="infinity-doc-empty-state-container">
            <EmptyState
              variant="bordered"
              icon={<span>▤</span>}
              title="No records available"
              description="There are no records to show. Add a new record to get started."
              action={
                <Button size="sm">
                  Add record
                </Button>
              }
            />
          </div>
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="08"
        title="API reference"
        description="Properties supported by the EmptyState component."
      >
        <DocsPropsTable props={emptyStateProps} />

        <div className="infinity-doc-api-note">
          EmptyState also supports standard HTML div attributes through
          HTMLAttributes&lt;HTMLDivElement&gt;, except the native title
          attribute.
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Usage guidelines"
        description="Recommendations for creating helpful empty-state experiences."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Explain why the content is empty</strong>
            <p>
              Use a clear title and description to explain what users
              are seeing.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Offer a useful next step</strong>
            <p>
              Provide an action when users can create content, change
              filters, or navigate somewhere relevant.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose the appropriate visual variant</strong>
            <p>
              Use default for general empty states, bordered when a
              section needs a visible boundary, and minimal when a
              lighter presentation is preferred.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep visuals relevant</strong>
            <p>
              Use icons and illustrations that support the meaning of
              the empty state without distracting from its message.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use actions intentionally</strong>
            <p>
              Keep the primary action focused on the most useful next
              step and use the secondary action for an alternative.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
