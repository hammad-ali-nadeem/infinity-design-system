
import { useState } from "react";
import {
  DataGrid,
  type DataGridBulkAction,
  type DataGridPinnedColumns,
  type TableColumn,
  type TableRowKey,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  status: string;
  salary: number;
}

const employees: Employee[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    email: "sarah@example.com",
    department: "Engineering",
    status: "Active",
    salary: 85000,
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael@example.com",
    department: "Design",
    status: "Active",
    salary: 72000,
  },
  {
    id: 3,
    name: "Emily Davis",
    email: "emily@example.com",
    department: "Marketing",
    status: "Pending",
    salary: 68000,
  },
  {
    id: 4,
    name: "James Wilson",
    email: "james@example.com",
    department: "Engineering",
    status: "Inactive",
    salary: 91000,
  },
  {
    id: 5,
    name: "Olivia Brown",
    email: "olivia@example.com",
    department: "Sales",
    status: "Active",
    salary: 76000,
  },
  {
    id: 6,
    name: "Daniel Martinez",
    email: "daniel@example.com",
    department: "Support",
    status: "Active",
    salary: 59000,
  },
  {
    id: 7,
    name: "Sophia Taylor",
    email: "sophia@example.com",
    department: "Design",
    status: "Pending",
    salary: 74000,
  },
  {
    id: 8,
    name: "William Anderson",
    email: "william@example.com",
    department: "Engineering",
    status: "Active",
    salary: 88000,
  },
  {
    id: 9,
    name: "Isabella Thomas",
    email: "isabella@example.com",
    department: "Marketing",
    status: "Inactive",
    salary: 65000,
  },
  {
    id: 10,
    name: "Benjamin Moore",
    email: "benjamin@example.com",
    department: "Sales",
    status: "Active",
    salary: 79000,
  },
  {
    id: 11,
    name: "Mia Jackson",
    email: "mia@example.com",
    department: "Support",
    status: "Active",
    salary: 61000,
  },
  {
    id: 12,
    name: "Ethan White",
    email: "ethan@example.com",
    department: "Engineering",
    status: "Pending",
    salary: 82000,
  },
];

const columns: TableColumn<Employee>[] = [
  {
    key: "name",
    title: "Employee",
    dataIndex: "name",
    sortable: true,
  },
  {
    key: "email",
    title: "Email",
    dataIndex: "email",
  },
  {
    key: "department",
    title: "Department",
    dataIndex: "department",
    sortable: true,
  },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
  },
  {
    key: "salary",
    title: "Salary",
    dataIndex: "salary",
    sortable: true,
    align: "right",
    render: (value) =>
      typeof value === "number"
        ? `$${value.toLocaleString()}`
        : "—",
  },
];

const compactColumns: TableColumn<Employee>[] = [
  {
    key: "name",
    title: "Employee",
    dataIndex: "name",
  },
  {
    key: "department",
    title: "Department",
    dataIndex: "department",
  },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
  },
];

const bulkActions: DataGridBulkAction<Employee>[] = [
  {
    key: "activate",
    label: "Activate",
    onClick: (keys, rows) => {
      console.log("Activate employees:", keys, rows);
    },
  },
  {
    key: "delete",
    label: "Delete",
    variant: "danger",
    onClick: (keys, rows) => {
      console.log("Delete employees:", keys, rows);
    },
  },
];

const componentProps: DocsProp[] = [
  {
    name: "columns",
    type: "TableColumn<T>[]",
    defaultValue: "—",
    description: "Column definitions inherited from the Table component.",
  },
  {
    name: "data",
    type: "T[]",
    defaultValue: "—",
    description: "Records displayed in the data grid.",
  },
  {
    name: "rowKey",
    type: "keyof T | (record: T) => TableRowKey",
    defaultValue: "—",
    description: "Property or function that identifies each row uniquely.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the Table loading state and disables pagination and bulk actions.",
  },
  {
    name: "searchable",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the search input.",
  },
  {
    name: "searchPlaceholder",
    type: "string",
    defaultValue: '"Search records..."',
    description: "Placeholder text for the search input.",
  },
  {
    name: "searchValue",
    type: "string",
    defaultValue: "undefined",
    description: "Controlled search value.",
  },
  {
    name: "defaultSearchValue",
    type: "string",
    defaultValue: '""',
    description: "Initial search value for uncontrolled usage.",
  },
  {
    name: "onSearchChange",
    type: "(value: string) => void",
    defaultValue: "undefined",
    description: "Called when the search value changes.",
  },
  {
    name: "searchAccessor",
    type: "(record: T) => string",
    defaultValue: "undefined",
    description: "Custom function that returns searchable text for a record.",
  },
  {
    name: "pagination",
    type: "boolean",
    defaultValue: "true",
    description: "Enables pagination and page-size controls.",
  },
  {
    name: "pageSize",
    type: "number",
    defaultValue: "10",
    description: "Initial page size. Subsequent changes are managed internally.",
  },
  {
    name: "pageSizeOptions",
    type: "number[]",
    defaultValue: "[5, 10, 20, 50]",
    description: "Available page sizes in the rows-per-page selector.",
  },
  {
    name: "currentPage",
    type: "number",
    defaultValue: "undefined",
    description: "Controlled current page.",
  },
  {
    name: "defaultCurrentPage",
    type: "number",
    defaultValue: "1",
    description: "Initial page for uncontrolled pagination.",
  },
  {
    name: "onPageChange",
    type: "(page: number, pageSize: number) => void",
    defaultValue: "undefined",
    description: "Called when the current page changes.",
  },
  {
    name: "onPageSizeChange",
    type: "(pageSize: number) => void",
    defaultValue: "undefined",
    description: "Called when the page size changes.",
  },
  {
    name: "size",
    type: "TableSize",
    defaultValue: '"md"',
    description: "Table size passed to the underlying Table component.",
  },
  {
    name: "selectable",
    type: "boolean",
    defaultValue: "false",
    description: "Enables row selection checkboxes.",
  },
  {
    name: "selectedRowKeys",
    type: "TableRowKey[]",
    defaultValue: "undefined",
    description: "Controlled selected row keys.",
  },
  {
    name: "defaultSelectedRowKeys",
    type: "TableRowKey[]",
    defaultValue: "[]",
    description: "Initial selected row keys for uncontrolled selection.",
  },
  {
    name: "onSelectionChange",
    type: "(keys, rows) => void",
    defaultValue: "undefined",
    description: "Called with the selected row keys and matching records.",
  },
  {
    name: "bulkActions",
    type: "DataGridBulkAction<T>[]",
    defaultValue: "[]",
    description: "Actions displayed when one or more rows are selected.",
  },
  {
    name: "clearSelectionLabel",
    type: "ReactNode",
    defaultValue: '"Clear selection"',
    description: "Label for the clear-selection button.",
  },
  {
    name: "striped",
    type: "boolean",
    defaultValue: "false",
    description: "Enables alternating row styling.",
  },
  {
    name: "bordered",
    type: "boolean",
    defaultValue: "false",
    description: "Enables table borders.",
  },
  {
    name: "hoverable",
    type: "boolean",
    defaultValue: "true",
    description: "Enables row hover styling.",
  },
  {
    name: "emptyText",
    type: "string",
    defaultValue: '"No records found"',
    description: "Message displayed when there are no matching records.",
  },
  {
    name: "showRecordCount",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the filtered record count in the toolbar.",
  },
  {
    name: "visibleColumnKeys",
    type: "string[]",
    defaultValue: "undefined",
    description: "Controlled list of visible column keys.",
  },
  {
    name: "defaultVisibleColumnKeys",
    type: "string[]",
    defaultValue: "undefined",
    description: "Initial visible column keys for uncontrolled usage.",
  },
  {
    name: "onVisibleColumnKeysChange",
    type: "(keys: string[]) => void",
    defaultValue: "undefined",
    description: "Called when visible columns change.",
  },
  {
    name: "columnVisibility",
    type: "boolean",
    defaultValue: "true",
    description: "Enables column visibility controls.",
  },
  {
    name: "columnOrder",
    type: "string[]",
    defaultValue: "undefined",
    description: "Controlled column order.",
  },
  {
    name: "defaultColumnOrder",
    type: "string[]",
    defaultValue: "undefined",
    description: "Initial column order for uncontrolled usage.",
  },
  {
    name: "onColumnOrderChange",
    type: "(keys: string[]) => void",
    defaultValue: "undefined",
    description: "Called when the column order changes.",
  },
  {
    name: "columnReordering",
    type: "boolean",
    defaultValue: "true",
    description: "Enables drag-and-drop and arrow controls for reordering columns.",
  },
  {
    name: "pinnedColumnKeys",
    type: "DataGridPinnedColumns",
    defaultValue: "undefined",
    description: "Controlled mapping of column keys to left or right pin positions.",
  },
  {
    name: "defaultPinnedColumnKeys",
    type: "DataGridPinnedColumns",
    defaultValue: "{}",
    description: "Initial pinned columns for uncontrolled usage.",
  },
  {
    name: "onPinnedColumnKeysChange",
    type: "(keys: DataGridPinnedColumns) => void",
    defaultValue: "undefined",
    description: "Called when pinned columns change.",
  },
  {
    name: "columnPinning",
    type: "boolean",
    defaultValue: "true",
    description: "Enables column pinning controls.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class applied to the DataGrid root.",
  },
];

const bulkActionProps: DocsProp[] = [
  {
    name: "key",
    type: "string",
    defaultValue: "—",
    description: "Unique action identifier.",
  },
  {
    name: "label",
    type: "ReactNode",
    defaultValue: "—",
    description: "Content displayed inside the action button.",
  },
  {
    name: "variant",
    type: '"default" | "danger"',
    defaultValue: '"default"',
    description: "Visual style of the bulk action button.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the action button.",
  },
  {
    name: "onClick",
    type: "(selectedKeys, selectedRows) => void",
    defaultValue: "—",
    description: "Called with the currently selected row keys and records.",
  },
];

export default function DataGridDocumentation() {
  const [selectedKeys, setSelectedKeys] = useState<TableRowKey[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [visibleKeys, setVisibleKeys] = useState<string[]>([
    "name",
    "department",
    "status",
  ]);
  const [columnOrder, setColumnOrder] = useState([
    "name",
    "email",
    "department",
    "status",
    "salary",
  ]);
  const [pinnedKeys, setPinnedKeys] = useState<DataGridPinnedColumns>({
    name: "left",
  });

  return (
    <div className="infinity-doc-page infinity-doc-data-grid">
      <DocsPageHeader
        category="Data Display"
        title="Data Grid"
        description="An advanced data management component combining tables, searching, pagination, row selection, bulk actions, and flexible column controls."
        metadata={["Data management", "Search and pagination", "Column controls"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Provide columns, records, and a unique row key. The DataGrid includes searching, pagination, record count, and column management by default."
      >
        <DocsPreview title="Basic data grid">
          <DataGrid
            columns={columns}
            data={employees}
            rowKey="id"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Basic example"
          code={`import { DataGrid } from "@infinity/ui";

const columns = [
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
  },
  {
    key: "department",
    title: "Department",
    dataIndex: "department",
  },
];

<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Search"
        description="Search records using the built-in search field. By default, primitive values from the configured dataIndex columns are searched."
      >
        <DocsPreview title="Search employees">
          <DataGrid
            columns={compactColumns}
            data={employees}
            rowKey="id"
            pageSize={5}
            columnVisibility={false}
            columnReordering={false}
            columnPinning={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Search configuration"
          code={`<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  searchable
  searchPlaceholder="Search employees..."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Custom search accessor"
        description="Use searchAccessor when the default searchable column values are not sufficient or you need to control exactly what text is searched."
      >
        <DocsPreview title="Search custom record content">
          <DataGrid
            columns={compactColumns}
            data={employees}
            rowKey="id"
            searchAccessor={(record) =>
              [
                record.name,
                record.email,
                record.department,
                record.status,
              ].join(" ")
            }
            searchPlaceholder="Search name, email, department..."
            pageSize={5}
            columnVisibility={false}
            columnReordering={false}
            columnPinning={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Custom search accessor"
          code={`<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  searchAccessor={(record) =>
    [
      record.name,
      record.email,
      record.department,
      record.status,
    ].join(" ")
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Controlled search"
        description="Use searchValue and onSearchChange to manage the search input from the parent component."
      >
        <DocsPreview title="Controlled search">
          <div className="infinity-doc-data-grid-interactive">
            <DataGrid
              columns={compactColumns}
              data={employees}
              rowKey="id"
              searchValue={searchValue}
              onSearchChange={setSearchValue}
              searchPlaceholder="Type to search..."
              pageSize={5}
              columnVisibility={false}
              columnReordering={false}
              columnPinning={false}
            />
            <p className="infinity-doc-data-grid-status">
              Search value: <strong>{searchValue || "Empty"}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled search"
          code={`const [search, setSearch] = useState("");

<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  searchValue={search}
  onSearchChange={setSearch}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Pagination"
        description="Pagination is enabled by default. Choose the initial page size and available page-size options."
      >
        <DocsPreview title="Pagination with page-size options">
          <DataGrid
            columns={compactColumns}
            data={employees}
            rowKey="id"
            pageSize={5}
            pageSizeOptions={[5, 10, 20]}
            columnVisibility={false}
            columnReordering={false}
            columnPinning={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Pagination"
          code={`<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  pagination
  pageSize={5}
  pageSizeOptions={[5, 10, 20, 50]}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Controlled pagination"
        description="Use currentPage and onPageChange when the parent component needs to manage the current page."
      >
        <DocsPreview title="Controlled current page">
          <div className="infinity-doc-data-grid-interactive">
            <DataGrid
              columns={compactColumns}
              data={employees}
              rowKey="id"
              currentPage={currentPage}
              onPageChange={(page) => setCurrentPage(page)}
              pageSize={5}
              columnVisibility={false}
              columnReordering={false}
              columnPinning={false}
            />
            <p className="infinity-doc-data-grid-status">
              Current page: <strong>{currentPage}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled pagination"
          code={`const [currentPage, setCurrentPage] = useState(1);

<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  currentPage={currentPage}
  onPageChange={(page, pageSize) => {
    setCurrentPage(page);
    console.log("Page size:", pageSize);
  }}
  pageSize={5}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disable pagination"
        description="Set pagination to false to display all filtered records without page navigation."
      >
        <DocsPreview title="All matching records">
          <DataGrid
            columns={compactColumns}
            data={employees.slice(0, 5)}
            rowKey="id"
            pagination={false}
            pageSize={5}
            columnVisibility={false}
            columnReordering={false}
            columnPinning={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Without pagination"
          code={`<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  pagination={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Row selection"
        description="Enable selectable to add row checkboxes. Selected row keys and records are available through onSelectionChange."
      >
        <DocsPreview title="Select employees">
          <div className="infinity-doc-data-grid-interactive">
            <DataGrid
              columns={compactColumns}
              data={employees}
              rowKey="id"
              selectable
              selectedRowKeys={selectedKeys}
              onSelectionChange={(keys) => setSelectedKeys(keys)}
              pageSize={5}
              columnVisibility={false}
              columnReordering={false}
              columnPinning={false}
            />
            <p className="infinity-doc-data-grid-status">
              Selected IDs:{" "}
              <strong>
                {selectedKeys.length ? selectedKeys.join(", ") : "None"}
              </strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled row selection"
          code={`const [selectedKeys, setSelectedKeys] = useState([]);

<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  selectable
  selectedRowKeys={selectedKeys}
  onSelectionChange={(keys, rows) => {
    setSelectedKeys(keys);
    console.log("Selected records:", rows);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Bulk actions"
        description="Provide bulkActions to display an action bar whenever one or more rows are selected."
      >
        <DocsPreview title="Select rows to reveal bulk actions">
          <DataGrid
            columns={compactColumns}
            data={employees}
            rowKey="id"
            selectable
            bulkActions={[
              {
                key: "activate",
                label: "Activate",
                onClick: (keys, rows) => {
                  alert(`Activate ${rows.length} selected employees`);
                  console.log(keys, rows);
                },
              },
              {
                key: "delete",
                label: "Delete",
                variant: "danger",
                onClick: (keys, rows) => {
                  alert(`Delete ${rows.length} selected employees`);
                  console.log(keys, rows);
                },
              },
            ]}
            pageSize={5}
            columnVisibility={false}
            columnReordering={false}
            columnPinning={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Bulk actions"
          code={`const bulkActions = [
  {
    key: "activate",
    label: "Activate",
    onClick: (selectedKeys, selectedRows) => {
      console.log("Activate:", selectedRows);
    },
  },
  {
    key: "delete",
    label: "Delete",
    variant: "danger",
    onClick: (selectedKeys, selectedRows) => {
      console.log("Delete:", selectedKeys);
    },
  },
];

<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  selectable
  bulkActions={bulkActions}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Clear selection"
        description="The bulk action bar includes a clear-selection control. Customize its label with clearSelectionLabel."
      >
        <DocsPreview title="Custom clear-selection label">
          <DataGrid
            columns={compactColumns}
            data={employees}
            rowKey="id"
            selectable
            defaultSelectedRowKeys={[1, 2]}
            clearSelectionLabel="Deselect all"
            pageSize={5}
            columnVisibility={false}
            columnReordering={false}
            columnPinning={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Clear selection label"
          code={`<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  selectable
  defaultSelectedRowKeys={[1, 2]}
  clearSelectionLabel="Deselect all"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Column visibility"
        description="The Columns menu lets users show or hide individual columns. At least one column always remains visible."
      >
        <DocsPreview title="Manage visible columns">
          <div className="infinity-doc-data-grid-interactive">
            <DataGrid
              columns={columns}
              data={employees}
              rowKey="id"
              defaultVisibleColumnKeys={["name", "department", "status"]}
              pageSize={5}
              columnReordering={false}
              columnPinning={false}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Column visibility"
          code={`<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  columnVisibility
  defaultVisibleColumnKeys={[
    "name",
    "department",
    "status",
  ]}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="Controlled column visibility"
        description="Use visibleColumnKeys and onVisibleColumnKeysChange to manage visible columns externally."
      >
        <DocsPreview title="Controlled visible columns">
          <div className="infinity-doc-data-grid-interactive">
            <DataGrid
              columns={columns}
              data={employees}
              rowKey="id"
              visibleColumnKeys={visibleKeys}
              onVisibleColumnKeysChange={setVisibleKeys}
              pageSize={5}
              columnReordering={false}
              columnPinning={false}
            />
            <p className="infinity-doc-data-grid-status">
              Visible columns: <strong>{visibleKeys.join(", ")}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled column visibility"
          code={`const [visibleKeys, setVisibleKeys] = useState([
  "name",
  "department",
  "status",
]);

<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  visibleColumnKeys={visibleKeys}
  onVisibleColumnKeysChange={setVisibleKeys}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="13"
        title="Column reordering"
        description="Enable columnReordering to let users drag column entries or use the arrow controls in the Columns menu to change their order."
      >
        <DocsPreview title="Reorder columns">
          <DataGrid
            columns={columns}
            data={employees}
            rowKey="id"
            columnReordering
            pageSize={5}
            columnVisibility={false}
            columnPinning={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Column reordering"
          code={`<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  columnReordering
/>`}
        />
      </DocsSection>

      <DocsSection
        number="14"
        title="Controlled column order"
        description="Use columnOrder and onColumnOrderChange to control the order of columns from the parent component."
      >
        <DocsPreview title="Controlled column order">
          <div className="infinity-doc-data-grid-interactive">
            <DataGrid
              columns={columns}
              data={employees}
              rowKey="id"
              columnOrder={columnOrder}
              onColumnOrderChange={setColumnOrder}
              pageSize={5}
              columnVisibility={false}
              columnPinning={false}
            />
            <p className="infinity-doc-data-grid-status">
              Column order: <strong>{columnOrder.join(", ")}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled column order"
          code={`const [columnOrder, setColumnOrder] = useState([
  "name",
  "email",
  "department",
  "status",
  "salary",
]);

<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  columnOrder={columnOrder}
  onColumnOrderChange={setColumnOrder}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="15"
        title="Column pinning"
        description="Use the Columns menu to pin columns to the left or right side. Pinned columns use the underlying Table component's fixed-column behavior."
      >
        <DocsPreview title="Pin columns">
          <DataGrid
            columns={columns}
            data={employees}
            rowKey="id"
            defaultPinnedColumnKeys={{
              name: "left",
              salary: "right",
            }}
            pageSize={5}
            columnVisibility={false}
            columnReordering={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Default pinned columns"
          code={`<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  defaultPinnedColumnKeys={{
    name: "left",
    salary: "right",
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="16"
        title="Controlled column pinning"
        description="Use pinnedColumnKeys and onPinnedColumnKeysChange to manage pinned columns externally."
      >
        <DocsPreview title="Controlled pinned columns">
          <div className="infinity-doc-data-grid-interactive">
            <DataGrid
              columns={columns}
              data={employees}
              rowKey="id"
              pinnedColumnKeys={pinnedKeys}
              onPinnedColumnKeysChange={setPinnedKeys}
              pageSize={5}
              columnVisibility={false}
              columnReordering={false}
            />
            <p className="infinity-doc-data-grid-status">
              Pinned columns:{" "}
              <strong>
                {Object.entries(pinnedKeys)
                  .map(([key, side]) => `${key}: ${side}`)
                  .join(", ") || "None"}
              </strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled pinning"
          code={`const [pinnedKeys, setPinnedKeys] =
  useState({
    name: "left",
  });

<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  pinnedColumnKeys={pinnedKeys}
  onPinnedColumnKeysChange={setPinnedKeys}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="17"
        title="Disable column controls"
        description="Individually disable visibility, reordering, or pinning controls. The Columns menu disappears when all three features are disabled."
      >
        <DocsPreview title="Data grid without column controls">
          <DataGrid
            columns={compactColumns}
            data={employees}
            rowKey="id"
            columnVisibility={false}
            columnReordering={false}
            columnPinning={false}
            pageSize={5}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Disable column controls"
          code={`<DataGrid
  columns={columns}
  data={employees}
  rowKey="id"
  columnVisibility={false}
  columnReordering={false}
  columnPinning={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="18"
        title="Table appearance"
        description="DataGrid forwards the table appearance options to the underlying Table component."
      >
        <DocsPreview title="Appearance options">
          <div className="infinity-doc-data-grid-examples">
            <div className="infinity-doc-data-grid-example">
              <span className="infinity-doc-example-label">Striped</span>
              <DataGrid
                columns={compactColumns}
                data={employees.slice(0, 4)}
                rowKey="id"
                striped
                pagination={false}
                columnVisibility={false}
                columnReordering={false}
                columnPinning={false}
              />
            </div>

            <div className="infinity-doc-data-grid-example">
              <span className="infinity-doc-example-label">Bordered</span>
              <DataGrid
                columns={compactColumns}
                data={employees.slice(0, 4)}
                rowKey="id"
                bordered
                pagination={false}
                columnVisibility={false}
                columnReordering={false}
                columnPinning={false}
              />
            </div>

            <div className="infinity-doc-data-grid-example">
              <span className="infinity-doc-example-label">Small size</span>
              <DataGrid
                columns={compactColumns}
                data={employees.slice(0, 4)}
                rowKey="id"
                size="sm"
                pagination={false}
                columnVisibility={false}
                columnReordering={false}
                columnPinning={false}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Appearance options"
          code={`<DataGrid
  columns={columns}
  data={data}
  rowKey="id"
  size="md"
  striped
  bordered
  hoverable
/>`}
        />
      </DocsSection>

      <DocsSection
        number="19"
        title="Loading state"
        description="Set loading to display the underlying Table loading state and prevent pagination and bulk actions while loading."
      >
        <DocsPreview title="Loading data grid">
          <DataGrid
            columns={compactColumns}
            data={employees}
            rowKey="id"
            loading
            selectable
            defaultSelectedRowKeys={[1]}
            bulkActions={bulkActions}
            pageSize={5}
            columnVisibility={false}
            columnReordering={false}
            columnPinning={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Loading"
          code={`<DataGrid
  columns={columns}
  data={data}
  rowKey="id"
  loading
/>`}
        />
      </DocsSection>

      <DocsSection
        number="20"
        title="Empty state"
        description="Customize the message displayed when no records match the current search or the supplied data array is empty."
      >
        <DocsPreview title="Custom empty state">
          <DataGrid
            columns={compactColumns}
            data={[]}
            rowKey="id"
            emptyText="No employees found. Try adjusting your search."
            columnVisibility={false}
            columnReordering={false}
            columnPinning={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Empty state"
          code={`<DataGrid
  columns={columns}
  data={[]}
  rowKey="id"
  emptyText="No employees found."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="21"
        title="Record count"
        description="The toolbar displays the number of filtered records by default. Use showRecordCount to hide it."
      >
        <DocsPreview title="Without record count">
          <DataGrid
            columns={compactColumns}
            data={employees}
            rowKey="id"
            showRecordCount={false}
            pageSize={5}
            columnVisibility={false}
            columnReordering={false}
            columnPinning={false}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Hide record count"
          code={`<DataGrid
  columns={columns}
  data={data}
  rowKey="id"
  showRecordCount={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="22"
        title="API reference"
        description="Properties supported by the DataGrid component."
      >
        <DocsPropsTable
          props={componentProps}
          note="DataGrid is a generic component. The T type represents the record structure used by the data and column definitions."
        />

        <h3 className="infinity-doc-subheading">DataGridBulkAction</h3>
        <DocsPropsTable
          props={bulkActionProps}
          note="Bulk action callbacks receive the currently selected row keys and matching records."
        />

        <h3 className="infinity-doc-subheading">DataGridPinnedColumns</h3>
        <DocsCodeBlock
          title="Pinned columns type"
          code={`type DataGridPinnedColumns = Record<
  string,
  "left" | "right"
>;

const pinnedColumns: DataGridPinnedColumns = {
  name: "left",
  salary: "right",
};`}
        />
      </DocsSection>

      <DocsSection
        number="23"
        title="Usage guidelines"
        description="Recommendations for building practical data management interfaces."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use stable row identifiers</strong>
            <p>
              Every record should have a unique and consistent rowKey.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use custom search when necessary</strong>
            <p>
              Provide searchAccessor when records contain values that are not
              covered by the default searchable column data.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep bulk actions relevant</strong>
            <p>
              Offer actions that make sense for the currently selected records.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep at least one useful column visible</strong>
            <p>
              The component automatically retains a visible column when users
              attempt to hide every column.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use controlled state when necessary</strong>
            <p>
              Controlled props allow the parent component to synchronize search,
              pagination, selection, and column preferences.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose a suitable page size</strong>
            <p>
              Balance the amount of information displayed with the available
              space in the interface.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
