
import { useState } from "react";
import {
  BarChart,
  type BarChartSeries,
  type BarChartOrientation,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const labels = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
];

const salesSeries: BarChartSeries[] = [
  {
    id: "revenue",
    name: "Revenue",
    data: [120, 180, 150, 240, 210, 290],
    color: "#2563eb",
  },
];

const comparisonSeries: BarChartSeries[] = [
  {
    id: "revenue",
    name: "Revenue",
    data: [120, 180, 150, 240, 210, 290],
    color: "#2563eb",
  },
  {
    id: "expenses",
    name: "Expenses",
    data: [80, 110, 130, 160, 140, 190],
    color: "#ea580c",
  },
];

const performanceSeries: BarChartSeries[] = [
  {
    id: "desktop",
    name: "Desktop",
    data: [420, 510, 480, 620, 700, 660],
    color: "#2563eb",
  },
  {
    id: "mobile",
    name: "Mobile",
    data: [280, 320, 390, 450, 510, 570],
    color: "#16a34a",
  },
  {
    id: "tablet",
    name: "Tablet",
    data: [120, 140, 130, 170, 190, 180],
    color: "#9333ea",
  },
];

const barChartProps: DocsProp[] = [
  {
    name: "labels",
    type: "string[]",
    defaultValue: "Required",
    description: "Category labels displayed along the category axis.",
  },
  {
    name: "series",
    type: "BarChartSeries[]",
    defaultValue: "Required",
    description: "Data series displayed as grouped bars.",
  },
  {
    name: "title",
    type: "string",
    defaultValue: "undefined",
    description: "Optional chart heading.",
  },
  {
    name: "description",
    type: "string",
    defaultValue: "undefined",
    description: "Optional text displayed below the title.",
  },
  {
    name: "orientation",
    type: '"vertical" | "horizontal"',
    defaultValue: '"vertical"',
    description: "Controls the direction of the bars.",
  },
  {
    name: "height",
    type: "number",
    defaultValue: "360",
    description: "Rendered SVG height in pixels.",
  },
  {
    name: "showLegend",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the series legend.",
  },
  {
    name: "showGrid",
    type: "boolean",
    defaultValue: "true",
    description: "Displays grid lines.",
  },
  {
    name: "showValues",
    type: "boolean",
    defaultValue: "false",
    description: "Displays numeric values beside or above bars.",
  },
  {
    name: "showXAxisLabels",
    type: "boolean",
    defaultValue: "true",
    description: "Displays X-axis labels. For horizontal charts, these are numeric value labels.",
  },
  {
    name: "showYAxisLabels",
    type: "boolean",
    defaultValue: "true",
    description: "Displays Y-axis labels. For horizontal charts, these are category labels.",
  },
  {
    name: "barRadius",
    type: "number",
    defaultValue: "4",
    description: "Corner radius applied to each bar.",
  },
  {
    name: "emptyMessage",
    type: "string",
    defaultValue: '"No chart data available."',
    description: "Message displayed when there is no valid chart data.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the chart root.",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "undefined",
    description: "Inline styles applied to the chart root.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: "undefined",
    description: "Accessible label for the chart SVG.",
  },
];

const basicCode = `const labels = ["Jan", "Feb", "Mar", "Apr", "May"];

const series = [
  {
    id: "revenue",
    name: "Revenue",
    data: [120, 180, 150, 240, 210],
    color: "#2563eb",
  },
];

<BarChart
  labels={labels}
  series={series}
  title="Monthly Revenue"
/>`;

function BarChartDocumentation() {
  const [orientation, setOrientation] =
    useState<BarChartOrientation>("vertical");

  const [showLegend, setShowLegend] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showValues, setShowValues] = useState(true);

  return (
    <div className="documentation-page bar-chart-documentation">
      <DocsPageHeader
        category="Data Display"
        title="Bar Chart"
        description="Compare numerical values across categories using flexible vertical and horizontal bar charts."
        metadata={["Data Visualization", "Interactive", "SVG"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Create a bar chart by providing category labels and a data series."
      >
        <DocsPreview
          title="Monthly Revenue"
          description="A simple vertical bar chart showing revenue over six months."
        >
          <div className="bar-chart-demo">
            <BarChart
              labels={labels}
              series={salesSeries}
              title="Monthly Revenue"
              description="Revenue in thousands"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Bar Chart"
          code={basicCode}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Horizontal Orientation"
        description="Use horizontal bars when category names need more room or when presenting ranked comparisons."
      >
        <DocsPreview
          title="Horizontal Bar Chart"
          description="Compare sales across different product categories."
        >
          <div className="bar-chart-demo">
            <BarChart
              labels={[
                "Electronics",
                "Clothing",
                "Furniture",
                "Books",
                "Accessories",
              ]}
              series={[
                {
                  id: "sales",
                  name: "Sales",
                  data: [420, 310, 250, 180, 140],
                  color: "#2563eb",
                },
              ]}
              orientation="horizontal"
              title="Sales by Category"
              showValues
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Horizontal Orientation"
          code={`<BarChart
  labels={[
    "Electronics",
    "Clothing",
    "Furniture",
    "Books",
    "Accessories",
  ]}
  series={[
    {
      id: "sales",
      name: "Sales",
      data: [420, 310, 250, 180, 140],
      color: "#2563eb",
    },
  ]}
  orientation="horizontal"
  title="Sales by Category"
  showValues
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Multiple Series"
        description="Compare two or more datasets using grouped bars. Each series can have its own color."
      >
        <DocsPreview
          title="Revenue vs Expenses"
          description="Grouped bars make it easy to compare multiple values within each category."
        >
          <div className="bar-chart-demo">
            <BarChart
              labels={labels}
              series={comparisonSeries}
              title="Revenue vs Expenses"
              description="Monthly financial comparison"
              showValues
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Multiple Series"
          code={`const series = [
  {
    id: "revenue",
    name: "Revenue",
    data: [120, 180, 150, 240, 210, 290],
    color: "#2563eb",
  },
  {
    id: "expenses",
    name: "Expenses",
    data: [80, 110, 130, 160, 140, 190],
    color: "#ea580c",
  },
];

<BarChart
  labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
  series={series}
  title="Revenue vs Expenses"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Interactive Options"
        description="Change chart orientation and toggle its legend, grid and value labels."
      >
        <DocsPreview
          title="Chart Configuration"
          description="Experiment with the available display options."
        >
          <div className="bar-chart-demo">
            <div className="bar-chart-controls">
              <label className="bar-chart-control">
                <span>Orientation</span>
                <select
                  value={orientation}
                  onChange={(event) =>
                    setOrientation(
                      event.target.value as BarChartOrientation,
                    )
                  }
                >
                  <option value="vertical">Vertical</option>
                  <option value="horizontal">Horizontal</option>
                </select>
              </label>

              <label className="bar-chart-control">
                <input
                  type="checkbox"
                  checked={showLegend}
                  onChange={(event) =>
                    setShowLegend(event.target.checked)
                  }
                />
                Show legend
              </label>

              <label className="bar-chart-control">
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(event) =>
                    setShowGrid(event.target.checked)
                  }
                />
                Show grid
              </label>

              <label className="bar-chart-control">
                <input
                  type="checkbox"
                  checked={showValues}
                  onChange={(event) =>
                    setShowValues(event.target.checked)
                  }
                />
                Show values
              </label>
            </div>

            <BarChart
              labels={labels}
              series={comparisonSeries}
              title="Chart Configuration Preview"
              orientation={orientation}
              showLegend={showLegend}
              showGrid={showGrid}
              showValues={showValues}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Chart Options"
          code={`<BarChart
  labels={labels}
  series={series}
  orientation="vertical"
  showLegend={true}
  showGrid={true}
  showValues={true}
  showXAxisLabels={true}
  showYAxisLabels={true}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom Bar Radius"
        description="Adjust the corner radius of bars to change their visual appearance."
      >
        <DocsPreview
          title="Rounded Bars"
          description="A chart with more rounded bar corners."
        >
          <div className="bar-chart-demo">
            <BarChart
              labels={labels}
              series={salesSeries}
              title="Sales Performance"
              barRadius={10}
              showValues
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom Bar Radius"
          code={`<BarChart
  labels={labels}
  series={series}
  barRadius={10}
  showValues
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Custom Series Colors"
        description="Set individual colors for each series. The chart also provides default colors when a series color is omitted."
      >
        <DocsPreview
          title="Custom Colors"
          description="A chart with explicitly configured series colors."
        >
          <div className="bar-chart-demo">
            <BarChart
              labels={labels}
              series={[
                {
                  id: "desktop",
                  name: "Desktop",
                  data: [420, 510, 480, 620, 700, 660],
                  color: "#0891b2",
                },
                {
                  id: "mobile",
                  name: "Mobile",
                  data: [280, 320, 390, 450, 510, 570],
                  color: "#9333ea",
                },
              ]}
              title="Traffic by Device"
              showValues
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Series Colors"
          code={`const series = [
  {
    id: "desktop",
    name: "Desktop",
    data: [420, 510, 480, 620, 700, 660],
    color: "#0891b2",
  },
  {
    id: "mobile",
    name: "Mobile",
    data: [280, 320, 390, 450, 510, 570],
    color: "#9333ea",
  },
];`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Empty State"
        description="Display a custom message when labels, series or valid numeric values are unavailable."
      >
        <DocsPreview
          title="No Data Available"
          description="Customize the empty-state message."
        >
          <div className="bar-chart-demo">
            <BarChart
              labels={[]}
              series={[]}
              title="Monthly Reports"
              description="Sales report"
              emptyMessage="No sales data is available for this period."
              height={200}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Empty State"
          code={`<BarChart
  labels={[]}
  series={[]}
  title="Monthly Reports"
  emptyMessage="No sales data is available for this period."
  height={200}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Series Interface"
        description="Each series represents one group of bars in the chart."
      >
        <DocsCodeBlock
          title="BarChartSeries"
          code={`export interface BarChartSeries {
  id: string;
  name: string;
  data: number[];
  color?: string;
}

export type BarChartOrientation =
  | "vertical"
  | "horizontal";`}
        />

        <div className="bar-chart-notes">
          <p>
            <strong>id:</strong> Unique identifier for the series.
          </p>
          <p>
            <strong>name:</strong> Series name displayed in the legend
            and tooltip.
          </p>
          <p>
            <strong>data:</strong> Numeric values corresponding to
            the chart labels.
          </p>
          <p>
            <strong>color:</strong> Optional color for bars and
            legend markers.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="API Reference"
        description="Complete list of supported BarChart properties."
      >
        <DocsPropsTable props={barChartProps} />

        <div className="bar-chart-notes">
          <p>
            <strong>Tooltips:</strong> Hover over or focus a bar to
            display its series name, category label and formatted value.
          </p>
          <p>
            <strong>Grouped bars:</strong> Multiple series are
            displayed side by side within each category.
          </p>
          <p>
            <strong>Negative values:</strong> The value axis includes
            zero and supports negative as well as positive values.
          </p>
          <p>
            <strong>Data alignment:</strong> Data values are matched
            to labels by index. Extra values beyond the labels are
            ignored.
          </p>
          <p>
            <strong>Accessibility:</strong> The SVG receives an
            accessible label, and individual bars can receive
            keyboard focus.
          </p>
        </div>
      </DocsSection>
    </div>
  );
}

export default BarChartDocumentation;
