
import { useState } from "react";
import { List, type ListItemData } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems: ListItemData[] = [
  {
    id: 1,
    title: "Getting Started",
    description: "Learn the basics and set up your project.",
    meta: "Documentation",
  },
  {
    id: 2,
    title: "Components",
    description: "Explore the available UI components.",
    meta: "UI Library",
  },
  {
    id: 3,
    title: "Theming",
    description: "Customize colors, typography and appearance.",
    meta: "Customization",
  },
];

const detailedItems: ListItemData[] = [
  {
    id: 1,
    title: "Project Overview",
    description: "Review the project goals and requirements.",
    leading: <span className="infinity-doc-list-icon">01</span>,
    trailing: <span className="infinity-doc-list-status">Complete</span>,
    meta: "Updated recently",
  },
  {
    id: 2,
    title: "Design System",
    description: "Create reusable components and design tokens.",
    leading: <span className="infinity-doc-list-icon">02</span>,
    trailing: <span className="infinity-doc-list-status">In progress</span>,
    meta: "Updated yesterday",
  },
  {
    id: 3,
    title: "Development",
    description: "Implement the application features.",
    leading: <span className="infinity-doc-list-icon">03</span>,
    trailing: <span className="infinity-doc-list-status">Pending</span>,
    meta: "Not started",
  },
];

const props: DocsProp[] = [
  { name: "items", type: "ListItemData[]", defaultValue: "Required", description: "Data used to render the list items." },
  { name: "ordered", type: "boolean", defaultValue: "false", description: "Renders an ordered list (ol) instead of an unordered list (ul)." },
  { name: "size", type: '"sm" | "md" | "lg"', defaultValue: '"md"', description: "Controls the list size." },
  { name: "variant", type: '"default" | "bordered" | "card"', defaultValue: '"default"', description: "Controls the visual style of the list." },
  { name: "divided", type: "boolean", defaultValue: "true", description: "Displays dividers between list items." },
  { name: "hoverable", type: "boolean", defaultValue: "false", description: "Enables hover styling on list items." },
  { name: "loading", type: "boolean", defaultValue: "false", description: "Displays loading skeleton items instead of the supplied items." },
  { name: "loadingCount", type: "number", defaultValue: "3", description: "Sets the number of skeleton items while loading. Minimum is one." },
  { name: "emptyText", type: "ReactNode", defaultValue: '"No items to display"', description: "Content displayed when the items array is empty." },
  { name: "itemKey", type: "(item, index) => string | number", defaultValue: "undefined", description: "Custom function for generating item keys." },
  { name: "renderItem", type: "(item, index) => ReactNode", defaultValue: "undefined", description: "Custom renderer that replaces the default item content." },
  { name: "onItemClick", type: "(item, index) => void", defaultValue: "undefined", description: "Called when an enabled clickable item is activated." },
  { name: "className", type: "string", defaultValue: "undefined", description: "Additional CSS class applied to the list." },
];

const itemProps: DocsProp[] = [
  { name: "id", type: "string | number", defaultValue: "undefined", description: "Optional item identifier and default React key." },
  { name: "title", type: "ReactNode", defaultValue: "undefined", description: "Primary item heading." },
  { name: "description", type: "ReactNode", defaultValue: "undefined", description: "Secondary descriptive text." },
  { name: "content", type: "ReactNode", defaultValue: "undefined", description: "Additional body content." },
  { name: "leading", type: "ReactNode", defaultValue: "undefined", description: "Content displayed before the main item content." },
  { name: "trailing", type: "ReactNode", defaultValue: "undefined", description: "Content displayed after the main item content." },
  { name: "meta", type: "ReactNode", defaultValue: "undefined", description: "Additional metadata displayed below the main content." },
  { name: "disabled", type: "boolean", defaultValue: "false", description: "Disables item interaction and applies disabled styling." },
];

export default function ListDocumentation() {
  const [clickedItem, setClickedItem] = useState("None");

  const [orderedItems, setOrderedItems] = useState<ListItemData[]>([
    { id: 1, title: "First step", description: "Create your project." },
    { id: 2, title: "Second step", description: "Install the dependencies." },
    { id: 3, title: "Third step", description: "Start building your application." },
  ]);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Display"
        title="List"
        description="Display a collection of related items in a structured vertical layout, with support for custom content, interactive items, loading states and multiple visual variants."
        metadata={["React", "Data Display", "Interactive"]}
      />

      <DocsSection number="01" title="Basic Usage" description="Render a simple list using item titles, descriptions and metadata.">
        <DocsPreview title="Basic List">
          <List items={basicItems} />
        </DocsPreview>
        <DocsCodeBlock title="Basic List" code={`import { List } from "@infinity/ui";

const items = [
  {
    id: 1,
    title: "Getting Started",
    description: "Learn the basics and set up your project.",
    meta: "Documentation",
  },
  {
    id: 2,
    title: "Components",
    description: "Explore the available UI components.",
    meta: "UI Library",
  },
];

<List items={items} />`} />
      </DocsSection>

      <DocsSection number="02" title="List Variants" description="Choose between the default, bordered and card visual styles.">
        <DocsPreview title="Default Variant">
          <List items={basicItems} variant="default" />
        </DocsPreview>
        <DocsPreview title="Bordered Variant">
          <List items={basicItems} variant="bordered" />
        </DocsPreview>
        <DocsPreview title="Card Variant">
          <List items={basicItems} variant="card" />
        </DocsPreview>
        <DocsCodeBlock title="Variants" code={`<List items={items} variant="default" />
<List items={items} variant="bordered" />
<List items={items} variant="card" />`} />
      </DocsSection>

      <DocsSection number="03" title="List Sizes" description="Use small, medium or large sizing depending on the density required.">
        <DocsPreview title="Small">
          <List items={basicItems} size="sm" />
        </DocsPreview>
        <DocsPreview title="Medium">
          <List items={basicItems} size="md" />
        </DocsPreview>
        <DocsPreview title="Large">
          <List items={basicItems} size="lg" />
        </DocsPreview>
        <DocsCodeBlock title="Sizes" code={`<List items={items} size="sm" />
<List items={items} size="md" />
<List items={items} size="lg" />`} />
      </DocsSection>

      <DocsSection number="04" title="Ordered List" description="Use ordered lists when the sequence or ranking of items matters.">
        <DocsPreview title="Ordered List">
          <List items={orderedItems} ordered />
        </DocsPreview>
        <DocsCodeBlock title="Ordered List" code={`<List
  ordered
  items={[
    {
      id: 1,
      title: "First step",
      description: "Create your project.",
    },
    {
      id: 2,
      title: "Second step",
      description: "Install the dependencies.",
    },
  ]}
/>`} />
      </DocsSection>

      <DocsSection number="05" title="Leading and Trailing Content" description="Add supplementary content before and after the main item content.">
        <DocsPreview title="Custom Item Content">
          <List items={detailedItems} />
        </DocsPreview>
        <DocsCodeBlock title="Leading and Trailing" code={`const items = [
  {
    id: 1,
    title: "Project Overview",
    description: "Review the project goals.",
    leading: <span>01</span>,
    trailing: <span>Complete</span>,
    meta: "Updated recently",
  },
];

<List items={items} />`} />
      </DocsSection>

      <DocsSection number="06" title="Additional Item Content" description="Use the content property for extra body content within an item.">
        <DocsPreview title="Item Body Content">
          <List
            items={[
              {
                id: 1,
                title: "Release Notes",
                description: "Version 2.4.0",
                content: "Includes improvements to performance, accessibility and component consistency.",
                meta: "Published December 2026",
              },
              {
                id: 2,
                title: "Maintenance Update",
                description: "Version 2.3.5",
                content: "Includes bug fixes and minor improvements.",
                meta: "Published November 2026",
              },
            ]}
          />
        </DocsPreview>
        <DocsCodeBlock title="Content Property" code={`<List
  items={[
    {
      id: 1,
      title: "Release Notes",
      description: "Version 2.4.0",
      content: "Includes performance improvements.",
      meta: "Published December 2026",
    },
  ]}
/>`} />
      </DocsSection>

      <DocsSection number="07" title="Dividers" description="Control whether separators appear between list items.">
        <DocsPreview title="Divided">
          <List items={basicItems} divided />
        </DocsPreview>
        <DocsPreview title="Without Dividers">
          <List items={basicItems} divided={false} />
        </DocsPreview>
        <DocsCodeBlock title="Dividers" code={`<List items={items} divided />
<List items={items} divided={false} />`} />
      </DocsSection>

      <DocsSection number="08" title="Hoverable Items" description="Enable hover styling for list items.">
        <DocsPreview title="Hoverable">
          <List items={basicItems} hoverable />
        </DocsPreview>
        <DocsCodeBlock title="Hoverable" code={`<List items={items} hoverable />`} />
      </DocsSection>

      <DocsSection number="09" title="Clickable Items" description="Provide an onItemClick callback to make enabled list items keyboard and pointer interactive.">
        <DocsPreview title="Interactive List">
          <List
            items={basicItems}
            onItemClick={(item, index) => {
              setClickedItem(String(item.title ?? index + 1));
            }}
          />
          <p className="infinity-doc-api-note">
            Selected item: <strong>{clickedItem}</strong>
          </p>
        </DocsPreview>
        <DocsCodeBlock title="Clickable Items" code={`<List
  items={items}
  onItemClick={(item, index) => {
    console.log("Selected:", item, index);
  }}
/>`} />
      </DocsSection>

      <DocsSection number="10" title="Disabled Items" description="Disabled items cannot be activated by pointer or keyboard interaction.">
        <DocsPreview title="Disabled Item">
          <List
            items={[
              { id: 1, title: "Available item", description: "This item is enabled." },
              { id: 2, title: "Disabled item", description: "This item cannot be selected.", disabled: true },
              { id: 3, title: "Another available item", description: "This item is enabled." },
            ]}
            onItemClick={(item) => setClickedItem(String(item.title))}
          />
          <p className="infinity-doc-api-note">
            Last selected item: <strong>{clickedItem}</strong>
          </p>
        </DocsPreview>
        <DocsCodeBlock title="Disabled Items" code={`<List
  items={[
    { id: 1, title: "Available item" },
    {
      id: 2,
      title: "Disabled item",
      disabled: true,
    },
  ]}
  onItemClick={(item) => console.log(item)}
/>`} />
      </DocsSection>

      <DocsSection number="11" title="Loading State" description="Display skeleton placeholders while list content is being loaded.">
        <DocsPreview title="Loading">
          <List items={[]} loading />
        </DocsPreview>
        <DocsCodeBlock title="Loading" code={`<List
  items={[]}
  loading
/>`} />
      </DocsSection>

      <DocsSection number="12" title="Loading Count" description="Customize the number of skeleton items displayed during loading.">
        <DocsPreview title="Five Loading Items">
          <List items={[]} loading loadingCount={5} />
        </DocsPreview>
        <DocsCodeBlock title="Loading Count" code={`<List
  items={[]}
  loading
  loadingCount={5}
/>`} />
      </DocsSection>

      <DocsSection number="13" title="Empty State" description="Provide custom content when the list has no items.">
        <DocsPreview title="Custom Empty Message">
          <List
            items={[]}
            emptyText="There are currently no projects."
          />
        </DocsPreview>
        <DocsCodeBlock title="Empty State" code={`<List
  items={[]}
  emptyText="There are currently no projects."
/>`} />
      </DocsSection>

      <DocsSection number="14" title="Custom Item Rendering" description="Use renderItem to replace the default item layout with your own React content.">
        <DocsPreview title="Custom Renderer">
          <List
            items={basicItems}
            renderItem={(item, index) => (
              <div className="infinity-doc-list-custom">
                <strong>{index + 1}. {item.title}</strong>
                <span>{item.description}</span>
                <small>{item.meta}</small>
              </div>
            )}
          />
        </DocsPreview>
        <DocsCodeBlock title="Custom Rendering" code={`<List
  items={items}
  renderItem={(item, index) => (
    <div>
      <strong>
        {index + 1}. {item.title}
      </strong>
      <p>{item.description}</p>
      <small>{item.meta}</small>
    </div>
  )}
/>`} />
      </DocsSection>

      <DocsSection number="15" title="Custom Item Keys" description="Use itemKey when your items need a custom stable key instead of the default id or array index.">
        <DocsPreview title="Custom Keys">
          <List
            items={basicItems}
            itemKey={(item, index) => `list-item-${item.id ?? index}`}
          />
        </DocsPreview>
        <DocsCodeBlock title="Custom Item Keys" code={`<List
  items={items}
  itemKey={(item, index) =>
    \`list-item-\${item.id ?? index}\`
  }
/>`} />
      </DocsSection>

      <DocsSection number="16" title="Controlled Interactive Example" description="Combine list item interaction with application state.">
        <DocsPreview title="Select an Item">
          <List
            items={orderedItems}
            hoverable
            onItemClick={(item) => setClickedItem(String(item.title))}
          />
          <p className="infinity-doc-api-note">
            Current selection: <strong>{clickedItem}</strong>
          </p>
        </DocsPreview>
        <DocsCodeBlock title="Interactive Example" code={`const [selected, setSelected] = useState("");

<List
  items={items}
  hoverable
  onItemClick={(item) => {
    setSelected(String(item.title));
  }}
/>

<p>Selected: {selected}</p>`} />
      </DocsSection>

      <DocsSection number="17" title="List Item API" description="Properties supported by each ListItemData object.">
        <DocsPropsTable props={itemProps} />
      </DocsSection>

      <DocsSection number="18" title="Component API" description="Properties supported by the List component.">
        <DocsPropsTable props={props} />
      </DocsSection>

      <DocsSection number="19" title="Accessibility" description="The component uses native ordered and unordered list elements and provides keyboard activation for clickable items.">
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Semantic lists</strong>
            <p>Use ordered lists for sequential content and unordered lists for collections without a required order.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keyboard interaction</strong>
            <p>Clickable items can be activated with Enter or Space.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Disabled items</strong>
            <p>Disabled items are excluded from pointer and keyboard activation.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Custom rendering</strong>
            <p>When using renderItem, provide suitable semantic markup and accessible content in your custom renderer.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
