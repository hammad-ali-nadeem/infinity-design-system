import { Breadcrumbs } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Electronics", href: "/products/electronics" },
  { label: "Laptops" },
];

const breadcrumbProps: DocsProp[] = [
  {
    name: "items",
    type: "BreadcrumbItem[]",
    defaultValue: "Required",
    description:
      "The breadcrumb entries. Each item supports a label, optional href, onClick handler, and disabled state.",
  },
  {
    name: "separator",
    type: "ReactNode",
    defaultValue: '"/"',
    description: "Content displayed between breadcrumb items.",
  },
  {
    name: "variant",
    type: '"default" | "pills" | "minimal"',
    defaultValue: '"default"',
    description: "Controls the visual style of the breadcrumb navigation.",
  },
  {
    name: "color",
    type: '"default" | "primary" | "success" | "danger"',
    defaultValue: '"default"',
    description: "Sets the breadcrumb color scheme.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the overall breadcrumb size.",
  },
  {
    name: "maxItems",
    type: "number",
    defaultValue: "undefined",
    description:
      "Limits the number of visible items. When the list is longer, the first item and the last maxItems - 1 items remain visible, with an ellipsis between them. Values below 2 do not collapse the list.",
  },
  {
    name: "homeIcon",
    type: "ReactNode",
    defaultValue: "undefined",
    description:
      "Optional icon displayed before the label of the first breadcrumb item.",
  },
];

const breadcrumbItemProps: DocsProp[] = [
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "Required",
    description: "The content displayed for the breadcrumb item.",
  },
  {
    name: "href",
    type: "string",
    defaultValue: "undefined",
    description:
      "When provided on a non-current item, renders the item as an anchor link.",
  },
  {
    name: "onClick",
    type: "() => void",
    defaultValue: "undefined",
    description:
      "Click handler. Used by the anchor when href is provided, or by a button when href is omitted.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description:
      "Renders a non-current item as disabled text instead of a link or button.",
  },
];

export default function BreadcrumbsDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Navigation"
        title="Breadcrumbs"
        description="Breadcrumbs help users understand their current location within a hierarchy and navigate back to parent pages or sections."
        metadata={["Navigation component", "Accessible hierarchy"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Pass an array of breadcrumb items. The final item is automatically displayed as the current page."
      >
        <DocsPreview title="Default breadcrumbs">
          <Breadcrumbs items={basicItems} />
        </DocsPreview>

        <DocsCodeBlock
          title="Basic example"
          code={`import { Breadcrumbs } from "@infinity/ui";

const items = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Electronics", href: "/products/electronics" },
  { label: "Laptops" },
];

export function Example() {
  return <Breadcrumbs items={items} />;
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose between the default, pill-style, and minimal breadcrumb appearances."
      >
        <DocsPreview title="Available variants">
          <div className="infinity-doc-breadcrumb-group">
            <div className="infinity-doc-example-label">Default</div>
            <Breadcrumbs items={basicItems} variant="default" />

            <div className="infinity-doc-example-label">Pills</div>
            <Breadcrumbs items={basicItems} variant="pills" />

            <div className="infinity-doc-example-label">Minimal</div>
            <Breadcrumbs items={basicItems} variant="minimal" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<Breadcrumbs items={items} variant="default" />
<Breadcrumbs items={items} variant="pills" />
<Breadcrumbs items={items} variant="minimal" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Colors"
        description="Use the available color options to match the breadcrumb navigation to the surrounding interface."
      >
        <DocsPreview title="Color options">
          <div className="infinity-doc-breadcrumb-group">
            <div className="infinity-doc-example-label">Default</div>
            <Breadcrumbs items={basicItems} color="default" />

            <div className="infinity-doc-example-label">Primary</div>
            <Breadcrumbs items={basicItems} color="primary" />

            <div className="infinity-doc-example-label">Success</div>
            <Breadcrumbs items={basicItems} color="success" />

            <div className="infinity-doc-example-label">Danger</div>
            <Breadcrumbs items={basicItems} color="danger" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Color examples"
          code={`<Breadcrumbs items={items} color="default" />
<Breadcrumbs items={items} color="primary" />
<Breadcrumbs items={items} color="success" />
<Breadcrumbs items={items} color="danger" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Sizes"
        description="The size property supports small, medium, and large breadcrumb navigation."
      >
        <DocsPreview title="Size options">
          <div className="infinity-doc-breadcrumb-group">
            <div className="infinity-doc-example-label">Small</div>
            <Breadcrumbs items={basicItems} size="sm" />

            <div className="infinity-doc-example-label">Medium</div>
            <Breadcrumbs items={basicItems} size="md" />

            <div className="infinity-doc-example-label">Large</div>
            <Breadcrumbs items={basicItems} size="lg" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size examples"
          code={`<Breadcrumbs items={items} size="sm" />
<Breadcrumbs items={items} size="md" />
<Breadcrumbs items={items} size="lg" />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom separators"
        description="Replace the default slash separator with any React node."
      >
        <DocsPreview title="Separator options">
          <div className="infinity-doc-breadcrumb-group">
            <div className="infinity-doc-example-label">Chevron</div>
            <Breadcrumbs items={basicItems} separator="›" />

            <div className="infinity-doc-example-label">Arrow</div>
            <Breadcrumbs items={basicItems} separator="→" />

            <div className="infinity-doc-example-label">Dot</div>
            <Breadcrumbs items={basicItems} separator="•" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom separator"
          code={`<Breadcrumbs items={items} separator="›" />
<Breadcrumbs items={items} separator="→" />
<Breadcrumbs items={items} separator="•" />`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Home icon"
        description="Use homeIcon to add an icon before the first breadcrumb label."
      >
        <DocsPreview title="Breadcrumbs with home icon">
          <Breadcrumbs
            items={basicItems}
            homeIcon={<span aria-hidden="true">⌂</span>}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Home icon example"
          code={`<Breadcrumbs
  items={items}
  homeIcon={<span aria-hidden="true">⌂</span>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Collapsing long breadcrumb paths"
        description="Use maxItems to shorten long paths. The first item stays visible, followed by an ellipsis and the remaining items."
      >
        <DocsPreview title="Collapsed breadcrumb path">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Workspace", href: "/workspace" },
              { label: "Projects", href: "/projects" },
              { label: "Website Redesign", href: "/projects/website" },
              { label: "Tasks", href: "/projects/website/tasks" },
              { label: "Task Details" },
            ]}
            maxItems={3}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Maximum visible items"
          code={`const items = [
  { label: "Home", href: "/" },
  { label: "Workspace", href: "/workspace" },
  { label: "Projects", href: "/projects" },
  { label: "Website Redesign", href: "/projects/website" },
  { label: "Tasks", href: "/projects/website/tasks" },
  { label: "Task Details" },
];

<Breadcrumbs items={items} maxItems={3} />`}
        />

        <div className="infinity-doc-api-note">
          <strong>How maxItems works:</strong> When the item count exceeds
          maxItems, the first item is retained, an ellipsis is inserted, and
          the last maxItems - 1 items are displayed. For example, maxItems=3
          displays the first item, an ellipsis, and the last two items.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Clickable and disabled items"
        description="Non-current items can navigate using href, run an onClick handler, or be displayed as disabled."
      >
        <DocsPreview title="Different item behaviours">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Account", onClick: () => {} },
              { label: "Settings", disabled: true },
              { label: "Profile" },
            ]}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Item configuration"
          code={`const items = [
  { label: "Home", href: "/" },
  {
    label: "Account",
    onClick: () => {
      console.log("Account clicked");
    },
  },
  {
    label: "Settings",
    disabled: true,
  },
  { label: "Profile" },
];

<Breadcrumbs items={items} />`}
        />

        <div className="infinity-doc-api-note">
          <strong>Note:</strong> The final item is always rendered as the
          current page, regardless of its href, onClick, or disabled values.
          A non-current item without href is rendered as a button. That button
          is disabled when no onClick handler is provided.
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="API reference"
        description="Complete properties supported by the Breadcrumbs component."
      >
        <h3 className="infinity-doc-subheading">Breadcrumbs props</h3>
        <DocsPropsTable props={breadcrumbProps} />

        <h3 className="infinity-doc-subheading">BreadcrumbItem properties</h3>
        <DocsPropsTable props={breadcrumbItemProps} />
      </DocsSection>

      <DocsSection
        number="10"
        title="Usage guidelines"
        description="Follow these recommendations to keep breadcrumb navigation clear and predictable."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use a clear hierarchy</strong>
            <p>
              Show the user's path from a broad parent section to the current
              page.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep the current page last</strong>
            <p>
              The last item is automatically marked as the current page and
              is not rendered as a link or button.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use meaningful labels</strong>
            <p>
              Keep labels short and recognizable so users can understand
              where each breadcrumb leads.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Collapse long paths</strong>
            <p>
              Use maxItems when a deep hierarchy needs to fit within a
              limited navigation area.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use semantic navigation</strong>
            <p>
              The component renders a navigation landmark containing an
              ordered list, and marks the current page with aria-current.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}