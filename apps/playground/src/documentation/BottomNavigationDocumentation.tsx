import { useState } from "react";
import {
  BottomNavigation,
  type BottomNavigationItem,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicItems: BottomNavigationItem[] = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "search", label: "Search", icon: "⌕" },
  { id: "favorites", label: "Favorites", icon: "♡" },
  { id: "profile", label: "Profile", icon: "♙" },
];

const badgeItems: BottomNavigationItem[] = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "messages", label: "Messages", icon: "✉", badge: "3" },
  { id: "notifications", label: "Alerts", icon: "♧", badge: "9+" },
  { id: "profile", label: "Profile", icon: "♙" },
];

const disabledItems: BottomNavigationItem[] = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "search", label: "Search", icon: "⌕" },
  { id: "downloads", label: "Downloads", icon: "⇩", disabled: true },
  { id: "profile", label: "Profile", icon: "♙" },
];

const linkItems: BottomNavigationItem[] = [
  { id: "home", label: "Home", icon: "⌂", href: "#home" },
  { id: "explore", label: "Explore", icon: "⌕", href: "#explore" },
  { id: "saved", label: "Saved", icon: "♡", href: "#saved" },
  { id: "account", label: "Account", icon: "♙", href: "#account" },
];

const bottomNavigationProps: DocsProp[] = [
  {
    name: "items",
    type: "BottomNavigationItem[]",
    defaultValue: "Required",
    description: "Navigation items displayed in the bottom navigation bar.",
  },
  {
    name: "activeItemId",
    type: "string",
    defaultValue: "undefined",
    description: "Controls the currently active item when provided.",
  },
  {
    name: "defaultActiveItemId",
    type: "string",
    defaultValue: "First enabled item ID",
    description: "Sets the initial active item in uncontrolled mode.",
  },
  {
    name: "onItemSelect",
    type: "(item: BottomNavigationItem) => void",
    defaultValue: "undefined",
    description: "Callback invoked when an enabled item is selected.",
  },
  {
    name: "position",
    type: '"static" | "fixed"',
    defaultValue: '"static"',
    description: "Controls whether the navigation is in normal document flow or fixed positioning.",
  },
  {
    name: "variant",
    type: '"default" | "bordered" | "elevated"',
    defaultValue: '"default"',
    description: "Visual style of the navigation bar.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: '"Bottom navigation"',
    description: "Accessible label for the navigation landmark.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the navigation element.",
  },
];

const bottomNavigationItemProps: DocsProp[] = [
  {
    name: "id",
    type: "string",
    defaultValue: "Required",
    description: "Unique identifier for the navigation item.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "Required",
    description: "Text displayed as the navigation item's label.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional icon displayed with the navigation item.",
  },
  {
    name: "href",
    type: "string",
    defaultValue: "undefined",
    description: "Optional destination URL. When provided, the item renders as a link.",
  },
  {
    name: "badge",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional badge content displayed with the item.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the item and prevents selection or navigation.",
  },
];

export default function BottomNavigationDocumentation() {
  const [selectedItem, setSelectedItem] = useState("None");
  const [activeItem, setActiveItem] = useState("home");

  const controlledItems: BottomNavigationItem[] = [
    { id: "home", label: "Home", icon: "⌂" },
    { id: "explore", label: "Explore", icon: "⌕" },
    { id: "activity", label: "Activity", icon: "◷" },
    { id: "account", label: "Account", icon: "♙" },
  ];

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Navigation"
        title="Bottom Navigation"
        description="A compact navigation component designed for application layouts, mobile interfaces, and frequently accessed destinations."
        metadata={[
          "Static and fixed positioning",
          "Controlled and uncontrolled state",
          "Icons and badges",
        ]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Provide an array of navigation items. The first enabled item becomes active by default."
      >
        <DocsPreview title="Basic bottom navigation">
          <div className="infinity-doc-bottom-navigation-demo">
            <BottomNavigation items={basicItems} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BasicBottomNavigation.tsx"
          code={`import { BottomNavigation } from "@infinity/ui";

const items = [
  { id: "home", label: "Home", icon: <HomeIcon /> },
  { id: "search", label: "Search", icon: <SearchIcon /> },
  { id: "favorites", label: "Favorites", icon: <HeartIcon /> },
  { id: "profile", label: "Profile", icon: <UserIcon /> },
];

export function BasicBottomNavigation() {
  return <BottomNavigation items={items} />;
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Visual variants"
        description="Choose between default, bordered, and elevated styles to suit your application layout."
      >
        <DocsPreview title="Available variants">
          <div className="infinity-doc-bottom-navigation-examples">
            <div className="infinity-doc-bottom-navigation-example">
              <span className="infinity-doc-example-label">Default</span>
              <BottomNavigation
                items={basicItems}
                variant="default"
              />
            </div>

            <div className="infinity-doc-bottom-navigation-example">
              <span className="infinity-doc-example-label">Bordered</span>
              <BottomNavigation
                items={basicItems}
                variant="bordered"
              />
            </div>

            <div className="infinity-doc-bottom-navigation-example">
              <span className="infinity-doc-example-label">Elevated</span>
              <BottomNavigation
                items={basicItems}
                variant="elevated"
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BottomNavigationVariants.tsx"
          code={`<BottomNavigation
  items={items}
  variant="default"
/>

<BottomNavigation
  items={items}
  variant="bordered"
/>

<BottomNavigation
  items={items}
  variant="elevated"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Icons and labels"
        description="Use the icon property to display an icon alongside each navigation label. Icons accept any ReactNode."
      >
        <DocsPreview title="Navigation with icons">
          <div className="infinity-doc-bottom-navigation-demo">
            <BottomNavigation items={basicItems} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BottomNavigationIcons.tsx"
          code={`const items = [
  {
    id: "home",
    label: "Home",
    icon: <HomeIcon />,
  },
  {
    id: "search",
    label: "Search",
    icon: <SearchIcon />,
  },
  {
    id: "profile",
    label: "Profile",
    icon: <UserIcon />,
  },
];

<BottomNavigation items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Badges"
        description="Use the badge property to display additional information, such as unread message counts or notification indicators."
      >
        <DocsPreview title="Navigation badges">
          <div className="infinity-doc-bottom-navigation-demo">
            <BottomNavigation items={badgeItems} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BottomNavigationBadges.tsx"
          code={`const items = [
  { id: "home", label: "Home", icon: <HomeIcon /> },
  {
    id: "messages",
    label: "Messages",
    icon: <MessageIcon />,
    badge: "3",
  },
  {
    id: "notifications",
    label: "Alerts",
    icon: <BellIcon />,
    badge: "9+",
  },
];

<BottomNavigation items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Disabled items"
        description="Set disabled to true to prevent an individual navigation item from being selected or followed."
      >
        <DocsPreview title="Disabled navigation item">
          <div className="infinity-doc-bottom-navigation-demo">
            <BottomNavigation items={disabledItems} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BottomNavigationDisabled.tsx"
          code={`const items = [
  { id: "home", label: "Home" },
  { id: "search", label: "Search" },
  {
    id: "downloads",
    label: "Downloads",
    disabled: true,
  },
  { id: "profile", label: "Profile" },
];

<BottomNavigation items={items} />`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Link navigation"
        description="Provide href on an item to render it as an anchor element instead of a button."
      >
        <DocsPreview title="Navigation links">
          <div className="infinity-doc-bottom-navigation-demo">
            <BottomNavigation items={linkItems} />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BottomNavigationLinks.tsx"
          code={`const items = [
  {
    id: "home",
    label: "Home",
    href: "/",
  },
  {
    id: "explore",
    label: "Explore",
    href: "/explore",
  },
  {
    id: "saved",
    label: "Saved",
    href: "/saved",
  },
];

<BottomNavigation items={items} />`}
        />

        <div className="infinity-doc-api-note">
          Items with href render as links. Items without href render as
          buttons. Disabled links have their href removed and cannot navigate.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Controlled active item"
        description="Use activeItemId and onItemSelect to manage the active navigation item through your application state."
      >
        <DocsPreview title="Interactive controlled navigation">
          <div className="infinity-doc-bottom-navigation-interactive">
            <BottomNavigation
              items={controlledItems}
              activeItemId={activeItem}
              onItemSelect={(item) => setActiveItem(item.id)}
              variant="bordered"
            />

            <p className="infinity-doc-bottom-navigation-status">
              Active item: <strong>{activeItem}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ControlledBottomNavigation.tsx"
          code={`import { useState } from "react";
import { BottomNavigation } from "@infinity/ui";

export function ControlledBottomNavigation() {
  const [activeItem, setActiveItem] = useState("home");

  const items = [
    { id: "home", label: "Home" },
    { id: "explore", label: "Explore" },
    { id: "account", label: "Account" },
  ];

  return (
    <BottomNavigation
      items={items}
      activeItemId={activeItem}
      onItemSelect={(item) => setActiveItem(item.id)}
    />
  );
}`}
        />

        <div className="infinity-doc-api-note">
          When activeItemId is provided, the component is controlled and does
          not update its internal active state. The parent must update
          activeItemId when selection changes.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Uncontrolled active item"
        description="Without activeItemId, the component manages its own active state. Use defaultActiveItemId to choose the initial item."
      >
        <DocsPreview title="Default active item">
          <div className="infinity-doc-bottom-navigation-demo">
            <BottomNavigation
              items={basicItems}
              defaultActiveItemId="favorites"
              variant="elevated"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="UncontrolledBottomNavigation.tsx"
          code={`<BottomNavigation
  items={items}
  defaultActiveItemId="favorites"
/>`}
        />

        <div className="infinity-doc-api-note">
          If defaultActiveItemId is omitted, the first enabled item is
          selected initially. The default is only used when the component
          initializes.
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Selection callback"
        description="Use onItemSelect to respond when an enabled navigation item is selected."
      >
        <DocsPreview title="Selection handling">
          <div className="infinity-doc-bottom-navigation-interactive">
            <BottomNavigation
              items={basicItems}
              onItemSelect={(item) => setSelectedItem(item.label)}
            />

            <p className="infinity-doc-bottom-navigation-status">
              Last selected item: <strong>{selectedItem}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BottomNavigationSelection.tsx"
          code={`<BottomNavigation
  items={items}
  onItemSelect={(item) => {
    console.log("Selected item:", item.id);
  }}
/>`}
        />

        <div className="infinity-doc-api-note">
          Disabled items do not trigger the selection callback.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Static positioning"
        description="Static positioning keeps the navigation in the normal document layout."
      >
        <DocsPreview title="Static navigation">
          <div className="infinity-doc-bottom-navigation-demo">
            <BottomNavigation
              items={basicItems}
              position="static"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="StaticBottomNavigation.tsx"
          code={`<BottomNavigation
  items={items}
  position="static"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Fixed positioning"
        description="Fixed positioning is intended for persistent bottom navigation that remains visible while the page scrolls."
      >
        <DocsPreview
          title="Fixed positioning"
          description="The example below demonstrates the fixed positioning option. It is intentionally shown as code rather than fixed to this documentation page."
        >
          <div className="infinity-doc-bottom-navigation-fixed-preview">
            <div className="infinity-doc-bottom-navigation-placeholder">
              <span>Application content</span>
              <span>Fixed navigation stays at the viewport bottom.</span>
            </div>

            <div className="infinity-doc-bottom-navigation-fixed-sample">
              <span>Bottom navigation fixed to viewport</span>
              <span>position="fixed"</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="FixedBottomNavigation.tsx"
          code={`<BottomNavigation
  items={items}
  position="fixed"
  variant="elevated"
/>`}
        />

        <div className="infinity-doc-api-note">
          Fixed positioning is controlled by the component's CSS. Make sure
          your page content has enough bottom spacing so it is not hidden
          behind the navigation bar.
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="Accessibility"
        description="BottomNavigation uses semantic navigation markup and native links or buttons for its interactive items."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Navigation landmark</strong>
            <p>
              The component renders a nav element with an accessible label
              provided through ariaLabel.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Active page</strong>
            <p>
              Active items expose aria-current="page".
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Button state</strong>
            <p>
              Button items expose aria-pressed to communicate their active
              state.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Disabled items</strong>
            <p>
              Disabled buttons use the native disabled attribute. Disabled
              links expose aria-disabled and are removed from keyboard
              navigation.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="13"
        title="API reference"
        description="Properties accepted by the BottomNavigation component."
      >
        <DocsPropsTable props={bottomNavigationProps} />

        <h3 className="infinity-doc-subheading">
          BottomNavigationItem
        </h3>

        <p className="infinity-doc-section-description">
          Each object in the items array supports the following properties.
        </p>

        <DocsPropsTable props={bottomNavigationItemProps} />
      </DocsSection>

      <DocsSection
        number="14"
        title="Usage guidelines"
        description="Recommendations for using bottom navigation effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Keep navigation focused</strong>
            <p>
              Use bottom navigation for a small set of primary destinations
              that users access frequently.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use recognizable icons</strong>
            <p>
              Pair familiar icons with concise labels to make destinations
              easier to identify.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use badges selectively</strong>
            <p>
              Display badges only when additional information is useful,
              such as unread messages or pending notifications.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Account for fixed navigation</strong>
            <p>
              When using fixed positioning, provide sufficient bottom
              padding in the page content to prevent overlap.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}