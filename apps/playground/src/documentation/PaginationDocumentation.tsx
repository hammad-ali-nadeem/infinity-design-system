import { useState } from "react";
import { Pagination } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const paginationProps: DocsProp[] = [
  {
    name: "totalItems",
    type: "number",
    defaultValue: "Required",
    description: "Total number of records across all pages.",
  },
  {
    name: "pageSize",
    type: "number",
    defaultValue: "10",
    description:
      "Number of records per page. When page-size selection is enabled, this initializes the internal page size.",
  },
  {
    name: "page",
    type: "number",
    defaultValue: "undefined",
    description:
      "Current page for controlled pagination. When supplied, the parent must update it in response to onPageChange.",
  },
  {
    name: "defaultPage",
    type: "number",
    defaultValue: "1",
    description:
      "Initial page for uncontrolled pagination. Ignored when page is supplied.",
  },
  {
    name: "onPageChange",
    type: "(page: number) => void",
    defaultValue: "undefined",
    description:
      "Callback invoked when the user selects a different page.",
  },
  {
    name: "onPageSizeChange",
    type: "(pageSize: number) => void",
    defaultValue: "undefined",
    description:
      "Callback invoked when the user selects a different page size.",
  },
  {
    name: "pageSizeOptions",
    type: "number[]",
    defaultValue: "[10, 20, 50, 100]",
    description:
      "Available page-size options displayed in the page-size selector.",
  },
  {
    name: "showPageSize",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the rows-per-page selector.",
  },
  {
    name: "showItemCount",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the current item range and total item count.",
  },
  {
    name: "showFirstLast",
    type: "boolean",
    defaultValue: "false",
    description: "Displays buttons for navigating to the first and last pages.",
  },
  {
    name: "siblingCount",
    type: "number",
    defaultValue: "1",
    description:
      "Number of page buttons displayed on each side of the current page when the total page count is greater than seven.",
  },
  {
    name: "variant",
    type: '"default" | "pills" | "outline"',
    defaultValue: '"default"',
    description: "Controls the visual style of pagination buttons.",
  },
  {
    name: "color",
    type: '"default" | "primary" | "success" | "danger"',
    defaultValue: '"default"',
    description: "Sets the pagination color scheme.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the size of pagination controls.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables page navigation and page-size selection.",
  },
  {
    name: "previousLabel",
    type: "ReactNode",
    defaultValue: '"Previous"',
    description: "Custom content for the previous-page button.",
  },
  {
    name: "nextLabel",
    type: "ReactNode",
    defaultValue: '"Next"',
    description: "Custom content for the next-page button.",
  },
];

export default function PaginationDocumentation() {
  const [controlledPage, setControlledPage] = useState(4);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Navigation"
        title="Pagination"
        description="Pagination divides large collections of records into manageable pages, allowing users to move through content and control how much data is displayed at once."
        metadata={["Navigation component", "Controlled and uncontrolled"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Provide the total number of records. Pagination calculates the number of pages using the configured page size."
      >
        <DocsPreview title="Default pagination">
          <Pagination totalItems={100} />
        </DocsPreview>

        <DocsCodeBlock
          title="Basic example"
          code={`import { Pagination } from "@infinity/ui";

export function Example() {
  return <Pagination totalItems={100} />;
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose from the default, pill, and outline visual styles."
      >
        <DocsPreview title="Available variants">
          <div className="infinity-doc-pagination-group">
            <div className="infinity-doc-example-label">Default</div>
            <Pagination totalItems={100} variant="default" />

            <div className="infinity-doc-example-label">Pills</div>
            <Pagination totalItems={100} variant="pills" />

            <div className="infinity-doc-example-label">Outline</div>
            <Pagination totalItems={100} variant="outline" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<Pagination totalItems={100} variant="default" />
<Pagination totalItems={100} variant="pills" />
<Pagination totalItems={100} variant="outline" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Colors"
        description="Apply a color scheme to match the pagination controls to your interface."
      >
        <DocsPreview title="Available colors">
          <div className="infinity-doc-pagination-group">
            <div className="infinity-doc-example-label">Default</div>
            <Pagination totalItems={100} color="default" />

            <div className="infinity-doc-example-label">Primary</div>
            <Pagination totalItems={100} color="primary" />

            <div className="infinity-doc-example-label">Success</div>
            <Pagination totalItems={100} color="success" />

            <div className="infinity-doc-example-label">Danger</div>
            <Pagination totalItems={100} color="danger" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Color examples"
          code={`<Pagination totalItems={100} color="default" />
<Pagination totalItems={100} color="primary" />
<Pagination totalItems={100} color="success" />
<Pagination totalItems={100} color="danger" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Sizes"
        description="Use small, medium, or large pagination controls."
      >
        <DocsPreview title="Size options">
          <div className="infinity-doc-pagination-group">
            <div className="infinity-doc-example-label">Small</div>
            <Pagination totalItems={100} size="sm" />

            <div className="infinity-doc-example-label">Medium</div>
            <Pagination totalItems={100} size="md" />

            <div className="infinity-doc-example-label">Large</div>
            <Pagination totalItems={100} size="lg" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size examples"
          code={`<Pagination totalItems={100} size="sm" />
<Pagination totalItems={100} size="md" />
<Pagination totalItems={100} size="lg" />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Item count"
        description="Enable showItemCount to display the visible record range and the total number of records."
      >
        <DocsPreview title="Pagination with item count">
          <Pagination
            totalItems={248}
            pageSize={10}
            defaultPage={3}
            showItemCount
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Item count example"
          code={`<Pagination
  totalItems={248}
  pageSize={10}
  defaultPage={3}
  showItemCount
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Page size selector"
        description="Allow users to choose how many records are displayed on each page."
      >
        <DocsPreview title="Rows per page">
          <Pagination
            totalItems={248}
            pageSize={10}
            pageSizeOptions={[5, 10, 25, 50]}
            showPageSize
            showItemCount
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Page size example"
          code={`<Pagination
  totalItems={248}
  pageSize={10}
  pageSizeOptions={[5, 10, 25, 50]}
  showPageSize
  showItemCount
/>`}
        />

        <div className="infinity-doc-api-note">
          <strong>Page size behaviour:</strong> Changing the page size
          calculates a new page so that the first item from the previously
          visible page remains within the new page range. The component calls
          both onPageSizeChange and onPageChange when these callbacks are
          provided.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="First and last page controls"
        description="Enable showFirstLast to add direct navigation to the beginning and end of the page sequence."
      >
        <DocsPreview title="First and last controls">
          <Pagination
            totalItems={500}
            defaultPage={5}
            showFirstLast
          />
        </DocsPreview>

        <DocsCodeBlock
          title="First and last example"
          code={`<Pagination
  totalItems={500}
  defaultPage={5}
  showFirstLast
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Page number display"
        description="Use siblingCount to control how many page numbers appear around the current page when there are more than seven pages."
      >
        <DocsPreview title="Different sibling counts">
          <div className="infinity-doc-pagination-group">
            <div className="infinity-doc-example-label">
              One sibling on each side
            </div>
            <Pagination
              totalItems={500}
              defaultPage={8}
              siblingCount={1}
            />

            <div className="infinity-doc-example-label">
              Two siblings on each side
            </div>
            <Pagination
              totalItems={500}
              defaultPage={8}
              siblingCount={2}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Sibling count examples"
          code={`<Pagination
  totalItems={500}
  defaultPage={8}
  siblingCount={1}
/>

<Pagination
  totalItems={500}
  defaultPage={8}
  siblingCount={2}
/>`}
        />

        <div className="infinity-doc-api-note">
          When there are seven or fewer pages, all page numbers are displayed
          regardless of siblingCount.
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Custom navigation labels"
        description="Replace the default Previous and Next text with custom React content."
      >
        <DocsPreview title="Custom labels">
          <Pagination
            totalItems={100}
            previousLabel="← Back"
            nextLabel="Continue →"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Custom label example"
          code={`<Pagination
  totalItems={100}
  previousLabel="← Back"
  nextLabel="Continue →"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Controlled pagination"
        description="Use the page property when the current page is managed by a parent component."
      >
        <DocsPreview title="Controlled current page">
          <div className="infinity-doc-pagination-controlled">
            <div className="infinity-doc-pagination-status">
              Current page: <strong>{controlledPage}</strong>
            </div>

            <Pagination
              totalItems={200}
              pageSize={10}
              page={controlledPage}
              onPageChange={setControlledPage}
              showFirstLast
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled example"
          code={`import { useState } from "react";
import { Pagination } from "@infinity/ui";

export function Example() {
  const [page, setPage] = useState(4);

  return (
    <Pagination
      totalItems={200}
      pageSize={10}
      page={page}
      onPageChange={setPage}
      showFirstLast
    />
  );
}`}
        />

        <div className="infinity-doc-api-note">
          <strong>Controlled mode:</strong> When page is supplied, the
          component uses that value as the current page. Update the parent
          state in onPageChange to reflect the user's selection.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Disabled state"
        description="Set disabled to prevent page navigation and page-size changes."
      >
        <DocsPreview title="Disabled pagination">
          <div className="infinity-doc-pagination-group">
            <Pagination totalItems={100} defaultPage={3} disabled />

            <Pagination
              totalItems={248}
              showPageSize
              showItemCount
              disabled
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled example"
          code={`<Pagination
  totalItems={100}
  defaultPage={3}
  disabled
/>`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="API reference"
        description="Complete properties supported by the Pagination component."
      >
        <DocsPropsTable props={paginationProps} />
      </DocsSection>

      <DocsSection
        number="13"
        title="Usage guidelines"
        description="Follow these recommendations when adding pagination to your interface."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use an accurate total item count</strong>
            <p>
              Provide the total number of records so the component can
              calculate the correct number of pages.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose a suitable page size</strong>
            <p>
              Keep the number of records per page appropriate for the content
              and available screen space.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use controlled mode when needed</strong>
            <p>
              Manage the page value in the parent when pagination must stay
              synchronized with external data or application state.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Show item counts when useful</strong>
            <p>
              Enable showItemCount when users benefit from knowing which
              records they are currently viewing.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep navigation accessible</strong>
            <p>
              The component provides a labelled navigation landmark and
              marks the active page using aria-current.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}