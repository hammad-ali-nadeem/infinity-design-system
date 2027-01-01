import {
  DescriptionList,
  type DescriptionItem,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems: DescriptionItem[] = [
  {
    label: "Name",
    value: "John Smith",
  },
  {
    label: "Email",
    value: "john@example.com",
  },
  {
    label: "Phone",
    value: "+1 555 123 4567",
  },
  {
    label: "Address",
    value: "123 Main Street, New York",
  },
];

const profileItems: DescriptionItem[] = [
  {
    label: "Full Name",
    value: "Sarah Johnson",
    description: "Primary account holder",
  },
  {
    label: "Email Address",
    value: "sarah@example.com",
    description: "Verified email address",
  },
  {
    label: "Account Status",
    value: "Active",
    description: "Account is currently in good standing",
  },
  {
    label: "Member Since",
    value: "January 2024",
  },
];

const columnsItems: DescriptionItem[] = [
  { label: "Name", value: "John Smith" },
  { label: "Username", value: "johnsmith" },
  { label: "Email", value: "john@example.com" },
  { label: "Phone", value: "+1 555 123 4567" },
  { label: "Company", value: "Acme Corporation" },
  { label: "Department", value: "Engineering" },
  { label: "Role", value: "Frontend Developer" },
  { label: "Location", value: "New York, USA" },
];

const orderItems: DescriptionItem[] = [
  { label: "Order Number", value: "#ORD-2026-001" },
  { label: "Order Date", value: "January 1, 2027" },
  { label: "Customer", value: "Alex Morgan" },
  { label: "Payment Method", value: "Credit Card" },
  { label: "Subtotal", value: "$240.00" },
  { label: "Shipping", value: "$15.00" },
  { label: "Total", value: "$255.00" },
  { label: "Status", value: "Processing" },
];

const spanItems: DescriptionItem[] = [
  {
    label: "Product",
    value: "Professional Subscription",
    span: 2,
  },
  {
    label: "Plan",
    value: "Business",
  },
  {
    label: "Billing Cycle",
    value: "Annual",
  },
  {
    label: "Description",
    value: "Access to business features, reporting, and team collaboration tools.",
    span: 2,
  },
];

const basicCode = `import { DescriptionList } from "@infinity/ui";

const items = [
  { label: "Name", value: "John Smith" },
  { label: "Email", value: "john@example.com" },
  { label: "Phone", value: "+1 555 123 4567" },
  { label: "Address", value: "123 Main Street, New York" },
];

export function Example() {
  return <DescriptionList items={items} />;
}`;

const layoutCode = `import { DescriptionList } from "@infinity/ui";

const items = [
  { label: "Name", value: "John Smith" },
  { label: "Email", value: "john@example.com" },
  { label: "Phone", value: "+1 555 123 4567" },
];

export function Example() {
  return (
    <DescriptionList
      items={items}
      layout="vertical"
    />
  );
}`;

const variantCode = `import { DescriptionList } from "@infinity/ui";

const items = [
  { label: "Name", value: "John Smith" },
  { label: "Email", value: "john@example.com" },
  { label: "Status", value: "Active" },
];

export function Example() {
  return (
    <DescriptionList
      items={items}
      variant="bordered"
    />
  );
}`;

const columnsCode = `import { DescriptionList } from "@infinity/ui";

const items = [
  { label: "Name", value: "John Smith" },
  { label: "Username", value: "johnsmith" },
  { label: "Email", value: "john@example.com" },
  { label: "Phone", value: "+1 555 123 4567" },
];

export function Example() {
  return (
    <DescriptionList
      items={items}
      columns={2}
    />
  );
}`;

const labelWidthCode = `import { DescriptionList } from "@infinity/ui";

const items = [
  { label: "Name", value: "John Smith" },
  { label: "Email", value: "john@example.com" },
  { label: "Phone", value: "+1 555 123 4567" },
];

export function Example() {
  return (
    <DescriptionList
      items={items}
      labelWidth="140px"
    />
  );
}`;

const colonCode = `import { DescriptionList } from "@infinity/ui";

const items = [
  { label: "Name", value: "John Smith" },
  { label: "Email", value: "john@example.com" },
];

export function Example() {
  return (
    <DescriptionList
      items={items}
      colon
    />
  );
}`;

const spanCode = `import { DescriptionList } from "@infinity/ui";

const items = [
  {
    label: "Product",
    value: "Professional Subscription",
    span: 2,
  },
  {
    label: "Plan",
    value: "Business",
  },
  {
    label: "Billing Cycle",
    value: "Annual",
  },
];

export function Example() {
  return (
    <DescriptionList
      items={items}
      columns={2}
    />
  );
}`;

const customCode = `import { DescriptionList } from "@infinity/ui";

const items = [
  { label: "Name", value: "John Smith" },
  { label: "Status", value: "Active" },
];

export function Example() {
  return (
    <DescriptionList
      items={items}
      renderItem={(item) => (
        <div>
          <strong>{item.label}</strong>
          <div>{item.value}</div>
        </div>
      )}
    />
  );
}`;

const itemKeyCode = `import { DescriptionList } from "@infinity/ui";

const items = [
  { id: "name", label: "Name", value: "John Smith" },
  { id: "email", label: "Email", value: "john@example.com" },
];

export function Example() {
  return (
    <DescriptionList
      items={items}
      itemKey={(item) => item.id ?? ""}
    />
  );
}`;

const emptyCode = `import { DescriptionList } from "@infinity/ui";

export function Example() {
  return (
    <DescriptionList
      items={[]}
      emptyText="No customer information found"
    />
  );
}`;

const itemProps: DocsProp[] = [
  {
    name: "id",
    type: "string | number",
    defaultValue: "—",
    description: "Optional identifier used as the default React key.",
  },
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Label or name of the information field.",
  },
  {
    name: "value",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Value displayed for the information field.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "—",
    description: "Optional additional information displayed below the value.",
  },
  {
    name: "span",
    type: "number",
    defaultValue: "—",
    description: "Number of grid columns occupied by this item, limited by the columns property.",
  },
];

const componentProps: DocsProp[] = [
  {
    name: "items",
    type: "DescriptionItem[]",
    defaultValue: "Required",
    description: "Array of description items to display.",
  },
  {
    name: "layout",
    type: '"horizontal" | "vertical"',
    defaultValue: '"horizontal"',
    description: "Controls the arrangement of labels and values.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the component size.",
  },
  {
    name: "variant",
    type: '"default" | "bordered" | "card"',
    defaultValue: '"default"',
    description: "Controls the visual presentation.",
  },
  {
    name: "columns",
    type: "1 | 2 | 3 | 4",
    defaultValue: "1",
    description: "Number of grid columns.",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "false",
    description: "Enables the bordered styling class.",
  },
  {
    name: "colon",
    type: "boolean",
    defaultValue: "false",
    description: "Adds a colon after each default-rendered label.",
  },
  {
    name: "labelWidth",
    type: "string | number",
    defaultValue: "—",
    description: "Sets the CSS custom property for label width. Numeric values are converted to pixels.",
  },
  {
    name: "emptyText",
    type: "ReactNode",
    defaultValue: '"No information available"',
    description: "Content displayed when the items array is empty.",
  },
  {
    name: "renderItem",
    type: "(item, index) => ReactNode",
    defaultValue: "—",
    description: "Custom renderer that replaces the default item layout.",
  },
  {
    name: "itemKey",
    type: "(item, index) => string | number",
    defaultValue: "—",
    description: "Custom function for generating item keys.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS class applied to the root element.",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "—",
    description: "Inline styles applied to the root element.",
  },
  {
    name: "...props",
    type: "HTMLAttributes<HTMLDivElement>",
    defaultValue: "—",
    description: "Additional native div HTML attributes.",
  },
];

export default function DescriptionListDocumentation() {
  return (
    <div className="infinity-doc-page infinity-doc-description-list">
      <DocsPageHeader
        category="Data Display"
        title="Description List"
        description="Present structured information as readable label and value pairs, with flexible layouts and visual variants."
        metadata={[
          "Horizontal and vertical layouts",
          "Configurable columns",
          "Custom item rendering",
        ]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Pass an array of label and value pairs to display structured information."
      >
        <DocsPreview title="Basic description list">
          <DescriptionList items={basicItems} />
        </DocsPreview>
        <DocsCodeBlock title="Basic usage" code={basicCode} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Layout"
        description="Choose between horizontal and vertical arrangements for labels and values."
      >
        <DocsPreview title="Horizontal layout">
          <DescriptionList items={profileItems} layout="horizontal" />
        </DocsPreview>

        <DocsPreview title="Vertical layout">
          <DescriptionList items={profileItems} layout="vertical" />
        </DocsPreview>

        <DocsCodeBlock title="Vertical layout" code={layoutCode} />
      </DocsSection>

      <DocsSection
        number="03"
        title="Visual Variants"
        description="Choose a visual variant to suit the surrounding interface."
      >
        <DocsPreview title="Default variant">
          <DescriptionList items={basicItems} variant="default" />
        </DocsPreview>

        <DocsPreview title="Bordered variant">
          <DescriptionList items={basicItems} variant="bordered" />
        </DocsPreview>

        <DocsPreview title="Card variant">
          <DescriptionList items={basicItems} variant="card" />
        </DocsPreview>

        <DocsCodeBlock title="Bordered variant" code={variantCode} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Sizes"
        description="Use the size property to adjust the overall scale of the description list."
      >
        <DocsPreview title="Small">
          <DescriptionList items={basicItems} size="sm" />
        </DocsPreview>

        <DocsPreview title="Medium">
          <DescriptionList items={basicItems} size="md" />
        </DocsPreview>

        <DocsPreview title="Large">
          <DescriptionList items={basicItems} size="lg" />
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="05"
        title="Columns"
        description="Display information in one, two, three, or four columns."
      >
        <DocsPreview title="One column">
          <DescriptionList items={columnsItems.slice(0, 4)} columns={1} />
        </DocsPreview>

        <DocsPreview title="Two columns">
          <DescriptionList items={columnsItems} columns={2} />
        </DocsPreview>

        <DocsPreview title="Three columns">
          <DescriptionList items={columnsItems} columns={3} />
        </DocsPreview>

        <DocsPreview title="Four columns">
          <DescriptionList items={columnsItems} columns={4} />
        </DocsPreview>

        <DocsCodeBlock title="Two columns" code={columnsCode} />
      </DocsSection>

      <DocsSection
        number="06"
        title="Label Width"
        description="Set labelWidth to customize the label width through a CSS custom property."
      >
        <DocsPreview title="Custom label width">
          <DescriptionList
            items={basicItems}
            labelWidth="140px"
          />
        </DocsPreview>

        <DocsPreview title="Numeric label width">
          <DescriptionList
            items={basicItems}
            labelWidth={180}
          />
        </DocsPreview>

        <DocsCodeBlock title="Label width" code={labelWidthCode} />
      </DocsSection>

      <DocsSection
        number="07"
        title="Colon"
        description="Enable colon to append a colon after each default-rendered label."
      >
        <DocsPreview title="Labels with colons">
          <DescriptionList items={basicItems} colon />
        </DocsPreview>

        <DocsCodeBlock title="Colon" code={colonCode} />
      </DocsSection>

      <DocsSection
        number="08"
        title="Bordered Styling"
        description="The bordered property enables the bordered styling class independently of the selected variant."
      >
        <DocsPreview title="Bordered description list">
          <DescriptionList
            items={profileItems}
            bordered
          />
        </DocsPreview>

        <DocsPreview title="Bordered card variant">
          <DescriptionList
            items={profileItems}
            variant="card"
            bordered
          />
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="09"
        title="Item Description"
        description="Add supplementary information below a value using the description property."
      >
        <DocsPreview title="Values with descriptions">
          <DescriptionList items={profileItems} />
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="10"
        title="Column Spanning"
        description="Use the span property on an item to make it occupy multiple grid columns."
      >
        <DocsPreview title="Items spanning columns">
          <DescriptionList
            items={spanItems}
            columns={2}
          />
        </DocsPreview>

        <DocsCodeBlock title="Column spanning" code={spanCode} />
      </DocsSection>

      <DocsSection
        number="11"
        title="Custom Item Rendering"
        description="Use renderItem to replace the default label and value layout with your own content."
      >
        <DocsPreview title="Custom item content">
          <DescriptionList
            items={basicItems}
            renderItem={(item) => (
              <div className="infinity-doc-description-custom">
                <strong>{item.label}</strong>
                <div>{item.value}</div>
              </div>
            )}
          />
        </DocsPreview>

        <DocsCodeBlock title="Custom renderer" code={customCode} />
      </DocsSection>

      <DocsSection
        number="12"
        title="Custom Item Keys"
        description="Use itemKey to generate keys when you need custom identification logic."
      >
        <DocsPreview title="Items with custom keys">
          <DescriptionList
            items={[
              { id: "name", label: "Name", value: "John Smith" },
              { id: "email", label: "Email", value: "john@example.com" },
              { id: "status", label: "Status", value: "Active" },
            ]}
            itemKey={(item) => item.id ?? ""}
          />
        </DocsPreview>

        <DocsCodeBlock title="Custom item keys" code={itemKeyCode} />
      </DocsSection>

      <DocsSection
        number="13"
        title="Empty State"
        description="When the items array is empty, the component displays emptyText."
      >
        <DocsPreview title="Default empty state">
          <DescriptionList items={[]} />
        </DocsPreview>

        <DocsPreview title="Custom empty message">
          <DescriptionList
            items={[]}
            emptyText="No customer information found"
          />
        </DocsPreview>

        <DocsCodeBlock title="Empty state" code={emptyCode} />
      </DocsSection>

      <DocsSection
        number="14"
        title="Item API"
        description="Properties supported by each DescriptionItem."
      >
        <DocsPropsTable props={itemProps} />
      </DocsSection>

      <DocsSection
        number="15"
        title="Component API"
        description="Properties available on the DescriptionList component."
      >
        <DocsPropsTable
          props={componentProps}
          note="The component also accepts native div HTML attributes, except children, which are managed internally."
        />
      </DocsSection>

      <DocsSection
        number="16"
        title="Implementation Notes"
        description="A few details to consider when using DescriptionList."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Required item content</strong>
            <p>Each item requires both label and value properties.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Column spanning</strong>
            <p>The span value is constrained to the configured number of columns and a minimum of one.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Custom rendering</strong>
            <p>When renderItem is provided, the default label, value, and description markup is replaced.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Empty items</strong>
            <p>When no items are supplied, the component displays the configured emptyText content.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}