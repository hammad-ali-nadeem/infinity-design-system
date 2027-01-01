
import { useState } from "react";
import {
  AreaChart,
  type AreaChartSeries,
  type AreaChartStackMode,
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
  "Jul",
];

const salesSeries: AreaChartSeries[] = [
  {
    id: "revenue",
    name: "Revenue",
    data: [120, 180, 150, 240, 210, 290, 340],
    color: "#2563eb",
  },
];

const comparisonSeries: AreaChartSeries[] = [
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

const trafficSeries: AreaChartSeries[] = [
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

const areaChartProps: DocsProp[] = [
  {
    name: "labels",
    type: "string[]",
    defaultValue: "Required",
    description: "Labels displayed along the X axis.",
  },
  {
    name: "series",
    type: "AreaChartSeries[]",
    defaultValue: "Required",
    description: "Data series displayed as individual filled areas.",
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
    name: "stacked",
    type: "boolean",
    defaultValue: "false",
    description: "Enables stacked area rendering when stackMode is not provided.",
  },
  {
    name: "stackMode",
    type: '"none" | "stacked"',
    defaultValue: "undefined",
    description: "Explicitly controls whether the areas are stacked. Takes precedence over stacked.",
  },
  {
    name: "fillOpacity",
    type: "number",
    defaultValue: "0.2",
    description: "Opacity of the filled area, clamped between 0 and 1.",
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

const basicCode = `const labels = ["Jan", "Feb", "Mar", "Apr", "May"];

const series = [
  {
    id: "revenue",
    name: "Revenue",
    data: [120, 180, 150, 240, 210],
    color: "#2563eb",
  },
];

<AreaChart
  labels={labels}
  series={series}
  title="Monthly Revenue"
/>`;

function AreaChartDocumentation() {
  const [stackMode, setStackMode] =
    useState<AreaChartStackMode>("none");

  const [fillOpacity, setFillOpacity] = useState(0.2);
  const [showLegend, setShowLegend] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showPoints, setShowPoints] = useState(true);

  return (
    <div className="documentation-page area-chart-documentation">
      <DocsPageHeader
        category="Data Display"
        title="Area Chart"
        description="Visualize trends, compare data series and understand cumulative values using filled area charts."
        metadata={["Data Visualization", "Interactive", "SVG"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Create an area chart by providing category labels and one or more data series."
      >
        <DocsPreview
          title="Monthly Revenue"
          description="A simple area chart showing revenue trends."
        >
          <div className="area-chart-demo">
            <AreaChart
              labels={labels}
              series={salesSeries}
              title="Monthly Revenue"
              description="Revenue in thousands"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Area Chart"
          code={basicCode}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Multiple Series"
        description="Compare multiple datasets using different area colors."
      >
        <DocsPreview
          title="Revenue vs Expenses"
          description="Compare two independent data series over time."
        >
          <div className="area-chart-demo">
            <AreaChart
              labels={labels}
              series={comparisonSeries}
              title="Revenue vs Expenses"
              description="Monthly financial comparison"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Multiple Data Series"
          code={`const series = [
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

<AreaChart
  labels={labels}
  series={series}
  title="Revenue vs Expenses"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Stacked Area Chart"
        description="Stack multiple series to visualize their cumulative contribution over time."
      >
        <DocsPreview
          title="Traffic Distribution"
          description="The areas are stacked to show total traffic and each device's contribution."
        >
          <div className="area-chart-demo">
            <AreaChart
              labels={labels}
              series={trafficSeries}
              title="Website Traffic"
              description="Visitors by device"
              stacked
              fillOpacity={0.3}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Stacked Area Chart"
          code={`<AreaChart
  labels={labels}
  series={trafficSeries}
  title="Website Traffic"
  stacked
  fillOpacity={0.3}
/>`}
        />

        <div className="area-chart-notes">
          <p>
            <strong>stacked:</strong> When true, each series is
            plotted above the cumulative values of the preceding
            series.
          </p>
          <p>
            <strong>stackMode:</strong> Can explicitly select
            "stacked" or "none". When supplied, it takes precedence
            over the stacked boolean.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="04"
        title="Stack Mode"
        description="Choose between independent areas and cumulative stacked areas."
      >
        <DocsPreview
          title="Stack Mode Comparison"
          description="Switch between normal and stacked rendering."
        >
          <div className="area-chart-demo">
            <div className="area-chart-controls">
              <label className="area-chart-control">
                <span>Stack mode</span>
                <select
                  value={stackMode}
                  onChange={(event) =>
                    setStackMode(
                      event.target.value as AreaChartStackMode,
                    )
                  }
                >
                  <option value="none">None</option>
                  <option value="stacked">Stacked</option>
                </select>
              </label>
            </div>

            <AreaChart
              labels={labels}
              series={trafficSeries}
              title="Traffic by Device"
              stackMode={stackMode}
              fillOpacity={0.3}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Explicit Stack Mode"
          code={`<AreaChart
  labels={labels}
  series={trafficSeries}
  stackMode="stacked"
/>

// Disable stacking explicitly
<AreaChart
  labels={labels}
  series={trafficSeries}
  stackMode="none"
  stacked
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Fill Opacity"
        description="Adjust the transparency of the colored areas without changing the line or point colors."
      >
        <DocsPreview
          title="Area Transparency"
          description="Change the opacity to control how strongly the filled regions appear."
        >
          <div className="area-chart-demo">
            <div className="area-chart-controls">
              <label className="area-chart-control area-chart-opacity-control">
                <span>Fill opacity</span>
                <strong>{fillOpacity.toFixed(2)}</strong>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={fillOpacity}
                  onChange={(event) =>
                    setFillOpacity(Number(event.target.value))
                  }
                />
              </label>
            </div>

            <AreaChart
              labels={labels}
              series={comparisonSeries}
              title="Area Transparency"
              fillOpacity={fillOpacity}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Fill Opacity"
          code={`<AreaChart
  labels={labels}
  series={series}
  fillOpacity={0.35}
/>`}
        />

        <div className="area-chart-notes">
          <p>
            Values below 0 are treated as 0, and values above 1 are
            treated as 1.
          </p>
          <p>
            A value of 0 makes the filled area transparent, while 1
            makes it fully opaque.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Chart Display Options"
        description="Control the legend, grid lines and interactive data points."
      >
        <DocsPreview
          title="Chart Configuration"
          description="Toggle individual chart elements."
        >
          <div className="area-chart-demo">
            <div className="area-chart-controls">
              <label className="area-chart-control">
                <input
                  type="checkbox"
                  checked={showLegend}
                  onChange={(event) =>
                    setShowLegend(event.target.checked)
                  }
                />
                Show legend
              </label>

              <label className="area-chart-control">
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(event) =>
                    setShowGrid(event.target.checked)
                  }
                />
                Show grid
              </label>

              <label className="area-chart-control">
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

            <AreaChart
              labels={labels}
              series={comparisonSeries}
              title="Sales Overview"
              showLegend={showLegend}
              showGrid={showGrid}
              showPoints={showPoints}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Display Options"
          code={`<AreaChart
  labels={labels}
  series={series}
  showLegend={true}
  showGrid={true}
  showPoints={true}
  showXAxisLabels={true}
  showYAxisLabels={true}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Custom Series Colors"
        description="Specify colors for individual series. Default colors are assigned when a series color is omitted."
      >
        <DocsPreview
          title="Custom Colors"
          description="A chart with custom series colors."
        >
          <div className="area-chart-demo">
            <AreaChart
              labels={labels}
              series={[
                {
                  id: "desktop",
                  name: "Desktop",
                  data: [420, 510, 480, 620, 700, 660, 820],
                  color: "#0891b2",
                },
                {
                  id: "mobile",
                  name: "Mobile",
                  data: [280, 320, 390, 450, 510, 570, 640],
                  color: "#9333ea",
                },
              ]}
              title="Traffic by Device"
              fillOpacity={0.3}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom Colors"
          code={`const series = [
  {
    id: "desktop",
    name: "Desktop",
    data: [420, 510, 480, 620, 700, 660, 820],
    color: "#0891b2",
  },
  {
    id: "mobile",
    name: "Mobile",
    data: [280, 320, 390, 450, 510, 570, 640],
    color: "#9333ea",
  },
];`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Custom Height"
        description="Adjust the rendered chart height to suit different dashboard layouts."
      >
        <DocsPreview
          title="Compact Area Chart"
          description="A shorter chart suitable for dashboard cards."
        >
          <div className="area-chart-demo">
            <AreaChart
              labels={labels}
              series={salesSeries}
              title="Compact Sales Overview"
              height={240}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom Height"
          code={`<AreaChart
  labels={labels}
  series={series}
  height={240}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Empty State"
        description="Display a custom message when chart data is unavailable."
      >
        <DocsPreview
          title="No Data Available"
          description="Customize the message displayed when there are no valid values."
        >
          <div className="area-chart-demo">
            <AreaChart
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
          code={`<AreaChart
  labels={[]}
  series={[]}
  title="Monthly Reports"
  emptyMessage="No sales data is available for this period."
  height={200}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Series Interface"
        description="Each series defines an individual area in the chart."
      >
        <DocsCodeBlock
          title="AreaChartSeries"
          code={`export interface AreaChartSeries {
  id: string;
  name: string;
  data: number[];
  color?: string;
}

export type AreaChartStackMode =
  | "none"
  | "stacked";`}
        />

        <div className="area-chart-notes">
          <p>
            <strong>id:</strong> Unique identifier for the series.
          </p>
          <p>
            <strong>name:</strong> Series name displayed in the
            legend and tooltip.
          </p>
          <p>
            <strong>data:</strong> Numeric values corresponding to
            the chart labels.
          </p>
          <p>
            <strong>color:</strong> Optional color for the area,
            line and points.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="API Reference"
        description="Complete list of supported AreaChart properties."
      >
        <DocsPropsTable props={areaChartProps} />

        <div className="area-chart-notes">
          <p>
            <strong>Tooltips:</strong> Hover over or focus a data
            point to display its series name, category label and
            formatted value.
          </p>
          <p>
            <strong>Stacking:</strong> Stacked areas are calculated
            cumulatively using the preceding series.
          </p>
          <p>
            <strong>Missing values:</strong> Non-finite values are
            excluded from plotted segments. Gaps split area paths.
          </p>
          <p>
            <strong>Data alignment:</strong> Values are matched to
            labels by index. Extra values beyond the label count
            are ignored.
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

export default AreaChartDocumentation;
