
import { useMemo, useState } from "react";
import {
  InfinityIcon,
  iconNames,
  type IconName,
} from "@infinity/icons";
import "@infinity/icons/style.css";
import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";

type IconFilter = "all" | "standard" | "alternate";

export default function IconLibraryDocumentation() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<IconFilter>("all");

  const filteredIcons = useMemo(() => {
    const query = search.trim().toLowerCase();

    return iconNames.filter((name) => {
      const isAlternate = name.endsWith("-alt");

      const matchesFilter =
        filter === "all" ||
        (filter === "alternate" && isAlternate) ||
        (filter === "standard" && !isAlternate);

      const matchesSearch =
        !query || name.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [search, filter]);

  const standardCount = iconNames.filter(
    (name) => !name.endsWith("-alt")
  ).length;

  const alternateCount = iconNames.length - standardCount;

  return (
    <div className="icon-library-documentation">
      <DocsPageHeader
        category="Icons"
        title="Icon Library"
        description="Explore the complete Infinity icon catalogue. Search, browse, and discover icons available through the optional @infinity/icons package."
        metadata={[
          `${iconNames.length} total icons`,
          `${standardCount} standard icons`,
          `${alternateCount} alternate icons`,
        ]}
      />

      <DocsSection
        number="01"
        title="Icon catalogue"
        description="Browse the generated icon collection. The catalogue automatically uses the exported iconNames array, so it stays synchronized with the icon font mapping."
      >
        <DocsPreview
          title="Explore icons"
          description="Search by icon name or filter the collection by variant."
        >
          <div className="icon-library-browser">
            <div className="icon-library-controls">
              <input
                className="icon-library-search"
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search icons..."
                aria-label="Search icons"
              />

              <div
                className="icon-library-filters"
                role="group"
                aria-label="Filter icons"
              >
                <button
                  type="button"
                  className={
                    filter === "all" ? "active" : ""
                  }
                  onClick={() => setFilter("all")}
                >
                  All ({iconNames.length})
                </button>

                <button
                  type="button"
                  className={
                    filter === "standard" ? "active" : ""
                  }
                  onClick={() => setFilter("standard")}
                >
                  Standard ({standardCount})
                </button>

                <button
                  type="button"
                  className={
                    filter === "alternate" ? "active" : ""
                  }
                  onClick={() => setFilter("alternate")}
                >
                  Alternate ({alternateCount})
                </button>
              </div>
            </div>

            <div className="icon-library-results">
              Showing {filteredIcons.length} of {iconNames.length} icons
            </div>

            {filteredIcons.length > 0 ? (
              <div className="icon-library-grid">
                {filteredIcons.map((name) => (
                  <div
                    className="icon-library-item"
                    key={name}
                    title={name}
                  >
                    <div className="icon-library-item-preview">
                      <InfinityIcon
                        name={name as IconName}
                        size="xl"
                      />
                    </div>

                    <span className="icon-library-item-name">
                      {name}
                    </span>

                    {name.endsWith("-alt") && (
                      <span className="icon-library-variant">
                        Alternate
                      </span>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="icon-library-empty">
                <InfinityIcon
                  name="infinity-search"
                  size="xl"
                />
                <strong>No icons found</strong>
                <span>Try another search term.</span>
              </div>
            )}
          </div>
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="02"
        title="Icon naming"
        description="Public icon names use the infinity- prefix. Alternate variants use the -alt suffix."
      >
        <DocsPreview title="Naming examples">
          <div className="icon-library-examples">
            <div>
              <InfinityIcon name="infinity-home" size="xl" />
              <code>infinity-home</code>
              <span>Standard icon</span>
            </div>

            <div>
              <InfinityIcon name="infinity-home-alt" size="xl" />
              <code>infinity-home-alt</code>
              <span>Alternate variant</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Importing icon names"
          code={`import {
  InfinityIcon,
  iconNames,
  type IconName,
} from "@infinity/icons";

// Complete generated catalogue
console.log(iconNames);

// Type-safe icon name
const name: IconName = "infinity-home";`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Using an icon from the library"
        description="Pass any supported icon name to the InfinityIcon component."
      >
        <DocsPreview title="Example icons">
          <div className="icon-library-featured">
            <div>
              <InfinityIcon name="infinity-home" size="2rem" />
              <span>Home</span>
            </div>
            <div>
              <InfinityIcon name="infinity-search" size="2rem" />
              <span>Search</span>
            </div>
            <div>
              <InfinityIcon name="infinity-user" size="2rem" />
              <span>User</span>
            </div>
            <div>
              <InfinityIcon name="infinity-settings" size="2rem" />
              <span>Settings</span>
            </div>
            <div>
              <InfinityIcon name="infinity-calendar" size="2rem" />
              <span>Calendar</span>
            </div>
            <div>
              <InfinityIcon name="infinity-shopping-cart" size="2rem" />
              <span>Shopping cart</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic icon rendering"
          code={`import { InfinityIcon } from "@infinity/icons";

export function Example() {
  return (
    <div>
      <InfinityIcon name="infinity-home" />
      <InfinityIcon name="infinity-search" />
      <InfinityIcon name="infinity-user" />
      <InfinityIcon name="infinity-settings-alt" />
    </div>
  );
}`}
        />
      </DocsSection>
    </div>
  );
}
