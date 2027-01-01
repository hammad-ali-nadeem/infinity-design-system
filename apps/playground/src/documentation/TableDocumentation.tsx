
import { useState } from "react";
import {
  Table,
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
];

const basicColumns: TableColumn<Employee>[] = [
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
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
  },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
  },
];

const sortableColumns: TableColumn<Employee>[] = [
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
    sortable: true,
  },
  {
    key: "department",
    title: "Department",
    dataIndex: "department",
    sortable: true,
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

const customSorterColumns: TableColumn<Employee>[] = [
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
    sorter: (a, b) => a.name.localeCompare(b.name),
  },
  {
    key: "salary",
    title: "Salary",
    dataIndex: "salary",
    sorter: (a, b) => a.salary - b.salary,
    align: "right",
    render: (value) =>
      typeof value === "number"
        ? `$${value.toLocaleString()}`
        : "—",
  },
];

const customRenderColumns: TableColumn<Employee>[] = [
  {
    key: "name",
    title: "Employee",
    dataIndex: "name",
    render: (value, record) => (
      <div className="infinity-doc-table-employee">
        <strong>{String(value)}</strong>
        <span>{record.email}</span>
      </div>
    ),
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
    render: (value) => (
      <span
        className={`infinity-doc-table-status infinity-doc-table-status--${String(
          value
        ).toLowerCase()}`}
      >
        {String(value)}
      </span>
    ),
  },
];

const alignedColumns: TableColumn<Employee>[] = [
  {
    key: "name",
    title: "Employee",
    dataIndex: "name",
    align: "left",
  },
  {
    key: "department",
    title: "Department",
    dataIndex: "department",
    align: "center",
  },
  {
    key: "salary",
    title: "Salary",
    dataIndex: "salary",
    align: "right",
    render: (value) =>
      typeof value === "number"
        ? `$${value.toLocaleString()}`
        : "—",
  },
];

const fixedColumns: TableColumn<Employee>[] = [
  {
    key: "name",
    title: "Employee",
    dataIndex: "name",
    width: 170,
    fixed: "left",
  },
  {
    key: "department",
    title: "Department",
    dataIndex: "department",
    width: 150,
  },
  {
    key: "email",
    title: "Email",
    dataIndex: "email",
    width: 210,
  },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
    width: 130,
  },
  {
    key: "salary",
    title: "Salary",
    dataIndex: "salary",
    width: 130,
    align: "right",
    fixed: "right",
    render: (value) =>
      typeof value === "number"
        ? `$${value.toLocaleString()}`
        : "—",
  },
];

const tableProps: DocsProp[] = [
  {
    name: "columns",
    type: "TableColumn<T>[]",
    defaultValue: "—",
    description: "Column definitions controlling headers, values, sorting, alignment, and rendering.",
  },
  {
    name: "data",
    type: "T[]",
    defaultValue: "—",
    description: "Array of records displayed in the table.",
  },
  {
    name: "rowKey",
    type: "keyof T | (record: T) => string | number",
    defaultValue: "—",
    description: "Property or function used to identify each row uniquely.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the table's size.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a loading overlay and skeleton rows.",
  },
  {
    name: "emptyText",
    type: "ReactNode",
    defaultValue: '"No data available"',
    description: "Content displayed when there are no records.",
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
    name: "selectable",
    type: "boolean",
    defaultValue: "false",
    description: "Displays row selection checkboxes.",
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
    type: "(selectedKeys, selectedRows) => void",
    defaultValue: "undefined",
    description: "Called when row selection changes, providing selected keys and matching records.",
  },
  {
    name: "onRowClick",
    type: "(record: T, index: number) => void",
    defaultValue: "undefined",
    description: "Called when a table row is clicked.",
  },
  {
    name: "caption",
    type: "string",
    defaultValue: "undefined",
    description: "Optional table caption.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class applied to the table wrapper.",
  },
];

const columnProps: DocsProp[] = [
  {
    name: "key",
    type: "string",
    defaultValue: "—",
    description: "Unique column identifier.",
  },
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "—",
    description: "Content displayed in the column header.",
  },
  {
    name: "dataIndex",
    type: "keyof T",
    defaultValue: "undefined",
    description: "Record property used to retrieve the cell value.",
  },
  {
    name: "width",
    type: "string | number",
    defaultValue: "undefined",
    description: "Column width.",
  },
  {
    name: "align",
    type: '"left" | "center" | "right"',
    defaultValue: '"left"',
    description: "Horizontal alignment of header and cell content.",
  },
  {
    name: "sortable",
    type: "boolean",
    defaultValue: "undefined",
    description: "Enables built-in sorting using the column's data value or sortValue.",
  },
  {
    name: "sorter",
    type: "boolean | (a: T, b: T) => number",
    defaultValue: "undefined",
    description: "Enables sorting or supplies a custom comparison function.",
  },
  {
    name: "sortValue",
    type: "(record: T) => string | number | null | undefined",
    defaultValue: "undefined",
    description: "Returns a custom value used by the built-in sorting logic.",
  },
  {
    name: "render",
    type: "(value, record, index) => ReactNode",
    defaultValue: "undefined",
    description: "Custom renderer for the cell content.",
  },
  {
    name: "fixed",
    type: '"left" | "right"',
    defaultValue: "undefined",
    description: "Pins the column to the left or right during horizontal scrolling.",
  },
];

export default function TableDocumentation() {
  const [selectedKeys, setSelectedKeys] = useState<TableRowKey[]>([2]);
  const [selectedEmployee, setSelectedEmployee] = useState("None");

  return (
    <div className="infinity-doc-page infinity-doc-table">
      <DocsPageHeader
        category="Data Display"
        title="Table"
        description="A flexible data table component for presenting structured information with sorting, selection, custom rendering, and fixed columns."
        metadata={["Data display", "Sorting", "Row selection"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Provide column definitions, records, and a unique row key to display tabular data."
      >
        <DocsPreview title="Basic table">
          <Table
            columns={basicColumns}
            data={employees}
            rowKey="id"
            caption="Employee directory"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Basic example"
          code={`import { Table } from "@infinity/ui";

interface Employee {
  id: number;
  name: string;
  department: string;
}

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

const data = [
  { id: 1, name: "Sarah Johnson", department: "Engineering" },
  { id: 2, name: "Michael Chen", department: "Design" },
];

<Table
  columns={columns}
  data={data}
  rowKey="id"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Table sizes"
        description="Choose a compact, standard, or spacious table size."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-table-examples">
            <div className="infinity-doc-table-example">
              <span className="infinity-doc-example-label">Small</span>
              <Table
                columns={basicColumns.slice(0, 3)}
                data={employees.slice(0, 2)}
                rowKey="id"
                size="sm"
              />
            </div>

            <div className="infinity-doc-table-example">
              <span className="infinity-doc-example-label">Medium</span>
              <Table
                columns={basicColumns.slice(0, 3)}
                data={employees.slice(0, 2)}
                rowKey="id"
                size="md"
              />
            </div>

            <div className="infinity-doc-table-example">
              <span className="infinity-doc-example-label">Large</span>
              <Table
                columns={basicColumns.slice(0, 3)}
                data={employees.slice(0, 2)}
                rowKey="id"
                size="lg"
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Table size"
          code={`<Table
  columns={columns}
  data={data}
  rowKey="id"
  size="sm"
/>

<Table
  columns={columns}
  data={data}
  rowKey="id"
  size="md"
/>

<Table
  columns={columns}
  data={data}
  rowKey="id"
  size="lg"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Table appearance"
        description="Combine striped, bordered, and hoverable options to customize the table's appearance."
      >
        <DocsPreview title="Appearance options">
          <div className="infinity-doc-table-examples">
            <div className="infinity-doc-table-example">
              <span className="infinity-doc-example-label">Striped</span>
              <Table
                columns={basicColumns.slice(0, 3)}
                data={employees.slice(0, 3)}
                rowKey="id"
                striped
              />
            </div>

            <div className="infinity-doc-table-example">
              <span className="infinity-doc-example-label">Bordered</span>
              <Table
                columns={basicColumns.slice(0, 3)}
                data={employees.slice(0, 3)}
                rowKey="id"
                bordered
              />
            </div>

            <div className="infinity-doc-table-example">
              <span className="infinity-doc-example-label">Striped and bordered</span>
              <Table
                columns={basicColumns.slice(0, 3)}
                data={employees.slice(0, 3)}
                rowKey="id"
                striped
                bordered
              />
            </div>

            <div className="infinity-doc-table-example">
              <span className="infinity-doc-example-label">Without hover effect</span>
              <Table
                columns={basicColumns.slice(0, 3)}
                data={employees.slice(0, 3)}
                rowKey="id"
                hoverable={false}
              />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Appearance options"
          code={`<Table
  columns={columns}
  data={data}
  rowKey="id"
  striped
  bordered
  hoverable
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Sortable columns"
        description="Enable sortable on a column to provide built-in ascending and descending sorting. Clicking again after descending clears the sort."
      >
        <DocsPreview title="Click a column header to sort">
          <Table
            columns={sortableColumns}
            data={employees}
            rowKey="id"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Sortable columns"
          code={`const columns = [
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
    sortable: true,
  },
  {
    key: "salary",
    title: "Salary",
    dataIndex: "salary",
    sortable: true,
  },
];

<Table
  columns={columns}
  data={employees}
  rowKey="id"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom sorting"
        description="Use sorter to provide a custom comparison function, or sortValue to provide a custom value for the built-in sorting logic."
      >
        <DocsPreview title="Custom comparison functions">
          <Table
            columns={customSorterColumns}
            data={employees}
            rowKey="id"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Custom sorter"
          code={`const columns = [
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
    sorter: (a, b) => a.name.localeCompare(b.name),
  },
  {
    key: "salary",
    title: "Salary",
    dataIndex: "salary",
    sorter: (a, b) => a.salary - b.salary,
  },
];

<Table columns={columns} data={employees} rowKey="id" />`}
        />

        <DocsPreview title="Custom sort value">
          <Table
            columns={[
              {
                key: "name",
                title: "Name",
                dataIndex: "name",
              },
              {
                key: "salary",
                title: "Salary",
                dataIndex: "salary",
                sortable: true,
                sortValue: (record) => record.salary,
              },
            ]}
            data={employees}
            rowKey="id"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="sortValue"
          code={`{
  key: "salary",
  title: "Salary",
  dataIndex: "salary",
  sortable: true,
  sortValue: (record) => record.salary,
}`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Custom cell rendering"
        description="Use render to customize the content displayed in a cell. The renderer receives the cell value, complete record, and row index."
      >
        <DocsPreview title="Custom cell content">
          <Table
            columns={customRenderColumns}
            data={employees}
            rowKey="id"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Custom rendering"
          code={`const columns = [
  {
    key: "name",
    title: "Employee",
    dataIndex: "name",
    render: (value, record) => (
      <div>
        <strong>{String(value)}</strong>
        <span>{record.email}</span>
      </div>
    ),
  },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
    render: (value) => (
      <span className="status-badge">
        {String(value)}
      </span>
    ),
  },
];

<Table columns={columns} data={employees} rowKey="id" />`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Column alignment"
        description="Align column headers and their cell content to the left, center, or right."
      >
        <DocsPreview title="Column alignment">
          <Table
            columns={alignedColumns}
            data={employees.slice(0, 3)}
            rowKey="id"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Alignment"
          code={`const columns = [
  {
    key: "name",
    title: "Employee",
    dataIndex: "name",
    align: "left",
  },
  {
    key: "department",
    title: "Department",
    dataIndex: "department",
    align: "center",
  },
  {
    key: "salary",
    title: "Salary",
    dataIndex: "salary",
    align: "right",
  },
];`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Row selection"
        description="Enable selectable to display checkboxes for individual rows and a checkbox for selecting all visible rows."
      >
        <DocsPreview title="Select table rows">
          <div className="infinity-doc-table-interactive">
            <Table
              columns={basicColumns}
              data={employees}
              rowKey="id"
              selectable
              selectedRowKeys={selectedKeys}
              onSelectionChange={(keys) => setSelectedKeys(keys)}
            />
            <p className="infinity-doc-table-status">
              Selected row IDs:{" "}
              <strong>
                {selectedKeys.length ? selectedKeys.join(", ") : "None"}
              </strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled selection"
          code={`const [selectedKeys, setSelectedKeys] = useState([1]);

<Table
  columns={columns}
  data={data}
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
        title="Uncontrolled selection"
        description="Use defaultSelectedRowKeys to initialize selected rows while allowing the table to manage subsequent selection changes internally."
      >
        <DocsPreview title="Initial selected rows">
          <Table
            columns={basicColumns}
            data={employees}
            rowKey="id"
            selectable
            defaultSelectedRowKeys={[1, 3]}
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Default selected rows"
          code={`<Table
  columns={columns}
  data={data}
  rowKey="id"
  selectable
  defaultSelectedRowKeys={[1, 3]}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Row click"
        description="Use onRowClick to respond when a table row is clicked."
      >
        <DocsPreview title="Click a row">
          <div className="infinity-doc-table-interactive">
            <Table
              columns={basicColumns.slice(0, 3)}
              data={employees}
              rowKey="id"
              onRowClick={(record) => setSelectedEmployee(record.name)}
            />
            <p className="infinity-doc-table-status">
              Clicked employee: <strong>{selectedEmployee}</strong>
            </p>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Row click callback"
          code={`<Table
  columns={columns}
  data={data}
  rowKey="id"
  onRowClick={(record, index) => {
    console.log("Clicked row:", record);
    console.log("Row index:", index);
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Fixed columns"
        description="Use fixed to pin a column to the left or right side of the table during horizontal scrolling. Set explicit widths for predictable sticky positioning."
      >
        <DocsPreview title="Left and right fixed columns">
          <div className="infinity-doc-table-fixed-preview">
            <Table
              columns={fixedColumns}
              data={employees}
              rowKey="id"
              bordered
            />
          </div>
          <p className="infinity-doc-table-help">
            Scroll horizontally to see the pinned Employee and Salary columns.
          </p>
        </DocsPreview>

        <DocsCodeBlock
          title="Fixed columns"
          code={`const columns = [
  {
    key: "name",
    title: "Employee",
    dataIndex: "name",
    width: 170,
    fixed: "left",
  },
  {
    key: "department",
    title: "Department",
    dataIndex: "department",
    width: 150,
  },
  {
    key: "salary",
    title: "Salary",
    dataIndex: "salary",
    width: 130,
    fixed: "right",
  },
];

<Table
  columns={columns}
  data={data}
  rowKey="id"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="12"
        title="Loading state"
        description="Set loading to display a loading indicator and skeleton rows in place of the table data."
      >
        <DocsPreview title="Loading table">
          <Table
            columns={basicColumns}
            data={employees}
            rowKey="id"
            loading
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Loading"
          code={`<Table
  columns={columns}
  data={data}
  rowKey="id"
  loading
/>`}
        />
      </DocsSection>

      <DocsSection
        number="13"
        title="Empty state"
        description="When data is empty, the table displays the emptyText content."
      >
        <DocsPreview title="Custom empty message">
          <Table
            columns={basicColumns}
            data={[]}
            rowKey="id"
            emptyText="No employees found. Try changing your search."
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Empty state"
          code={`<Table
  columns={columns}
  data={[]}
  rowKey="id"
  emptyText="No employees found."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="14"
        title="Table caption"
        description="Use caption to provide a descriptive title for the table."
      >
        <DocsPreview title="Table with caption">
          <Table
            columns={basicColumns.slice(0, 3)}
            data={employees.slice(0, 3)}
            rowKey="id"
            caption="Employee directory"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Caption"
          code={`<Table
  columns={columns}
  data={data}
  rowKey="id"
  caption="Employee directory"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="15"
        title="API reference"
        description="Properties supported by the Table component."
      >
        <DocsPropsTable
          props={tableProps}
          note="Table is a generic component. The T type represents the record structure used by data and column definitions."
        />

        <h3 className="infinity-doc-subheading">TableColumn</h3>
        <DocsPropsTable
          props={columnProps}
          note="Each column must have a unique key. Use dataIndex for direct record properties or render for custom cell content."
        />
      </DocsSection>

      <DocsSection
        number="16"
        title="Usage guidelines"
        description="Recommendations for building readable and maintainable data tables."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use unique row keys</strong>
            <p>
              Provide a stable identifier for every record through rowKey.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep columns focused</strong>
            <p>
              Display the information users need without overcrowding the table.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use sorting where helpful</strong>
            <p>
              Make sortable only the columns where changing the order is useful.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use fixed widths for pinned columns</strong>
            <p>
              Explicit widths help calculate sticky offsets when using fixed columns.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose selection mode deliberately</strong>
            <p>
              Use controlled selection when the parent needs to manage selected
              records; otherwise use defaultSelectedRowKeys.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide meaningful empty states</strong>
            <p>
              Use emptyText to explain when no records are available.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
