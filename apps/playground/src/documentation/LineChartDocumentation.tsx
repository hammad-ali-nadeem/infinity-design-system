
import { useState } from "react";
import {
  LineChart,
  type LineChartSeries,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const monthlyLabels = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
];

const salesSeries: LineChartSeries[] = [
  {
    id: "revenue",
    name: "Revenue",
    data: [120, 180, 150, 240, 210, 290, 340],
    color: "#2563eb",
  },
  {
    id: "expenses",
    name: "Expenses",
    data: [80, 110, 130, 160, 140, 190, 210],
    color: "#ea580c",
  },
];

const trafficSeries: LineChartSeries[] = [
  {
    id: "desktop",
    name: "Desktop",
    data: [420, 510, 480, 620, 700, 660, 820],
    color: "#2563eb",
  },
  {
    id: "mobile",
    name: "Mobile",
    data: [280, 320, 390, 450, 510, 570, 640],
    color: "#16a34a",
  },
  {
    id: "tablet",
    name: "Tablet",
    data: [120, 140, 130, 170, 190, 180, 210],
    color: "#9333ea",
  },
];

const lineChartProps: DocsProp[] = [
  {
    name: "labels",
    type: "string[]",
    defaultValue: "Required",
    description: "Labels displayed along the X axis.",
  },
  {
    name: "series",
    type: "LineChartSeries[]",
    defaultValue: "Required",
    description: "Data series displayed as individual lines.",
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
    description: "Displays horizontal grid lines.",
  },
  {
    name: "showPoints",
    type: "boolean",
    defaultValue: "true",
    description: "Displays interactive data points.",
  },
  {
    name: "showXAxisLabels",
    type: "boolean",
    defaultValue: "true",
    description: "Displays labels along the X axis.",
  },
  {
    name: "showYAxisLabels",
    type: "boolean",
    defaultValue: "true",
    description: "Displays numeric labels along the Y axis.",
  },
  {
    name: "emptyMessage",
    type: "string",
    defaultValue: '"No chart data available."',
    description: "Message displayed when no valid chart data exists.",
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

const seriesCode = `const labels = ["Jan", "Feb", "Mar", "Apr", "May"];

const series = [
  {
    id: "revenue",
    name: "Revenue",
    data: [120, 180, 150, 240, 210],
    color: "#2563eb",
  },
  {
    id: "expenses",
    name: "Expenses",
    data: [80, 110, 130, 160, 140],
    color: "#ea580c",
  },
];

<LineChart
  labels={labels}
  series={series}
  title="Monthly Performance"
/>`;

function LineChartDocumentation() {
  const [showGrid, setShowGrid] = useState(true);
  const [showPoints, setShowPoints] = useState(true);
  const [showLegend, setShowLegend] = useState(true);

  return (
    <div className="documentation-page line-chart-documentation">
      <DocsPageHeader
        category="Data Display"
        title="Line Chart"
        description="Visualize trends and compare multiple data series over time using a responsive, interactive line chart."
        metadata={["Data Visualization", "Interactive", "SVG"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Display a line chart using labels and one or more data series."
      >
        <DocsPreview
          title="Monthly Performance"
          description="A comparison of revenue and expenses over seven months."
        >
          <div className="line-chart-demo">
            <LineChart
              labels={monthlyLabels}
              series={salesSeries}
              title="Monthly Performance"
              description="Revenue and expenses (in thousands)"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Line Chart"
          code={seriesCode}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Multiple Series"
        description="Compare multiple datasets on the same chart. Each series has its own name, data and optional color."
      >
        <DocsPreview
          title="Website Traffic"
          description="Traffic comparison across desktop, mobile and tablet devices."
        >
          <div className="line-chart-demo">
            <LineChart
              labels={monthlyLabels}
              series={trafficSeries}
              title="Website Traffic"
              description="Monthly visitors"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Multiple Data Series"
          code={`const series = [
  {
    id: "desktop",
    name: "Desktop",
    data: [420, 510, 480, 620, 700, 660, 820],
    color: "#2563eb",
  },
  {
    id: "mobile",
    name: "Mobile",
    data: [280, 320, 390, 450, 510, 570, 640],
    color: "#16a34a",
  },
  {
    id: "tablet",
    name: "Tablet",
    data: [120, 140, 130, 170, 190, 180, 210],
    color: "#9333ea",
  },
];

<LineChart
  labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"]}
  series={series}
  title="Website Traffic"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Chart Options"
        description="Control the chart's legend, grid lines and data points."
      >
        <DocsPreview
          title="Interactive Chart Options"
          description="Toggle chart elements to see how the visualization changes."
        >
          <div className="line-chart-demo">
            <div className="line-chart-controls">
              <label className="line-chart-control">
                <input
                  type="checkbox"
                  checked={showLegend}
                  onChange={(event) =>
                    setShowLegend(event.target.checked)
                  }
                />
                Show legend
              </label>

              <label className="line-chart-control">
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(event) =>
                    setShowGrid(event.target.checked)
                  }
                />
                Show grid
              </label>

              <label className="line-chart-control">
                <input
                  type="checkbox"
                  checked={showPoints}
                  onChange={(event) =>
                    setShowPoints(event.target.checked)
                  }
                />
                Show points
              </label>
            </div>

            <LineChart
              labels={monthlyLabels}
              series={salesSeries}
              title="Sales Overview"
              description="Chart display options"
              showLegend={showLegend}
              showGrid={showGrid}
              showPoints={showPoints}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Chart Display Options"
          code={`<LineChart
  labels={labels}
  series={series}
  title="Sales Overview"
  showLegend={false}
  showGrid={true}
  showPoints={true}
  showXAxisLabels={true}
  showYAxisLabels={true}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Custom Height"
        description="Set the rendered chart height to fit different dashboard layouts."
      >
        <DocsPreview
          title="Compact Chart"
          description="A shorter chart suitable for dashboard cards."
        >
          <div className="line-chart-demo">
            <LineChart
              labels={monthlyLabels}
              series={salesSeries}
              title="Compact Sales Overview"
              height={240}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom Height"
          code={`<LineChart
  labels={labels}
  series={series}
  title="Compact Sales Overview"
  height={240}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom Series Colors"
        description="Specify a color for each series. When a color is not provided, the chart uses its built-in color palette."
      >
        <DocsPreview
          title="Custom Colors"
          description="A chart with explicitly configured series colors."
        >
          <div className="line-chart-demo">
            <LineChart
              labels={monthlyLabels}
              series={[
                {
                  id: "profit",
                  name: "Profit",
                  data: [40, 65, 55, 90, 85, 120, 145],
                  color: "#0891b2",
                },
                {
                  id: "orders",
                  name: "Orders",
                  data: [25, 45, 38, 70, 62, 95, 110],
                  color: "#9333ea",
                },
              ]}
              title="Profit and Orders"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Series Colors"
          code={`const series = [
  {
    id: "profit",
    name: "Profit",
    data: [40, 65, 55, 90, 85, 120, 145],
    color: "#0891b2",
  },
  {
    id: "orders",
    name: "Orders",
    data: [25, 45, 38, 70, 62, 95, 110],
    color: "#9333ea",
  },
];`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Empty State"
        description="When there are no labels, no series, or no valid numeric values, the chart displays an empty-state message."
      >
        <DocsPreview
          title="No Data Available"
          description="Customize the message displayed when chart data is unavailable."
        >
          <div className="line-chart-demo">
            <LineChart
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
          code={`<LineChart
  labels={[]}
  series={[]}
  title="Monthly Reports"
  emptyMessage="No sales data is available for this period."
  height={200}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Series Interface"
        description="Each series represents one line in the chart."
      >
        <DocsCodeBlock
          title="LineChartSeries"
          code={`export interface LineChartSeries {
  id: string;
  name: string;
  data: number[];
  color?: string;
}`}
        />

        <div className="line-chart-notes">
          <p>
            <strong>id:</strong> Unique identifier for the series.
          </p>
          <p>
            <strong>name:</strong> Series name displayed in the legend and
            tooltip.
          </p>
          <p>
            <strong>data:</strong> Numeric values corresponding to the
            chart labels.
          </p>
          <p>
            <strong>color:</strong> Optional line, point and legend color.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="API Reference"
        description="Complete list of supported LineChart properties."
      >
        <DocsPropsTable props={lineChartProps} />

        <div className="line-chart-notes">
          <p>
            <strong>Data alignment:</strong> Each series data array is
            matched to labels by index. Extra values beyond the number
            of labels are ignored. Missing values do not produce points.
          </p>
          <p>
            <strong>Tooltips:</strong> Hover over or focus a data point
            to display its series name, label and formatted value.
          </p>
          <p>
            <strong>Axis:</strong> The Y axis is automatically scaled
            using rounded tick intervals.
          </p>
          <p>
            <strong>Accessibility:</strong> The SVG receives an
            accessible label, and individual data points can receive
            keyboard focus.
          </p>
        </div>
      </DocsSection>
    </div>
  );
}

export default LineChartDocumentation;
