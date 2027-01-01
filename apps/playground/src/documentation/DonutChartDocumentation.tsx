
import { useState } from "react";
import { DonutChart } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const salesData = [
  { label: "Electronics", value: 4200, color: "#6366f1" },
  { label: "Clothing", value: 3100, color: "#10b981" },
  { label: "Home & Living", value: 2400, color: "#f59e0b" },
  { label: "Sports", value: 1800, color: "#ef4444" },
  { label: "Others", value: 1200, color: "#06b6d4" },
];

const trafficData = [
  { label: "Organic Search", value: 4500, color: "#6366f1" },
  { label: "Direct", value: 2800, color: "#10b981" },
  { label: "Social Media", value: 1900, color: "#f59e0b" },
  { label: "Referral", value: 1200, color: "#ef4444" },
  { label: "Email", value: 800, color: "#8b5cf6" },
];

const deviceData = [
  { label: "Desktop", value: 5200, color: "#6366f1" },
  { label: "Mobile", value: 3800, color: "#10b981" },
  { label: "Tablet", value: 1200, color: "#f59e0b" },
];

const donutChartProps: DocsProp[] = [
  {
    name: "data",
    type: "DonutChartData[]",
    defaultValue: "Required",
    description: "Data items containing category labels, positive numeric values and optional colors.",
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
    description: "Optional description displayed below the title.",
  },
  {
    name: "size",
    type: "number",
    defaultValue: "300",
    description: "Width and height of the chart visual in pixels.",
  },
  {
    name: "thickness",
    type: "number",
    defaultValue: "34",
    description: "Thickness of the donut ring, clamped between 1 and 124.",
  },
  {
    name: "showLegend",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the interactive category legend.",
  },
  {
    name: "showPercentages",
    type: "boolean",
    defaultValue: "true",
    description: "Displays category percentages in the legend.",
  },
  {
    name: "showValues",
    type: "boolean",
    defaultValue: "false",
    description: "Displays numeric values in the legend.",
  },
  {
    name: "showTotal",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the formatted total in the chart center when centerContent is not supplied.",
  },
  {
    name: "totalLabel",
    type: "string",
    defaultValue: '"Total"',
    description: "Label displayed above the center total.",
  },
  {
    name: "centerContent",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Custom content rendered in the center of the donut. Takes precedence over the default total content.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the chart root.",
  },
  {
    name: "emptyMessage",
    type: "string",
    defaultValue: '"No chart data available."',
    description: "Message displayed when no valid positive data exists.",
  },
];

const basicCode = `const data = [
  { label: "Electronics", value: 4200 },
  { label: "Clothing", value: 3100 },
  { label: "Home & Living", value: 2400 },
  { label: "Sports", value: 1800 },
];

<DonutChart
  data={data}
  title="Sales Distribution"
/>`;

function DonutChartDocumentation() {
  const [thickness, setThickness] = useState(34);
  const [size, setSize] = useState(300);
  const [showLegend, setShowLegend] = useState(true);
  const [showPercentages, setShowPercentages] = useState(true);
  const [showValues, setShowValues] = useState(false);
  const [showTotal, setShowTotal] = useState(true);
  const [customCenter, setCustomCenter] = useState(false);

  return (
    <div className="documentation-page donut-chart-documentation">
      <DocsPageHeader
        category="Data Display"
        title="Donut Chart"
        description="Visualize proportional data using a ring-shaped chart with customizable thickness, interactive category legends and flexible center content."
        metadata={["Data Visualization", "Interactive", "SVG"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Create a donut chart by providing category labels and their numeric values."
      >
        <DocsPreview
          title="Sales Distribution"
          description="A donut chart showing the contribution of each product category."
        >
          <div className="donut-chart-demo">
            <DonutChart
              data={salesData}
              title="Sales Distribution"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Donut Chart"
          code={basicCode}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Multiple Categories"
        description="Display multiple categories with custom colors and percentage calculations."
      >
        <DocsPreview
          title="Website Traffic"
          description="Compare the contribution of different traffic acquisition channels."
        >
          <div className="donut-chart-demo">
            <DonutChart
              data={trafficData}
              title="Traffic Sources"
              description="Visitors by acquisition channel"
              showLegend
              showPercentages
              showValues
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Multiple Categories"
          code={`const data = [
  {
    label: "Organic Search",
    value: 4500,
    color: "#6366f1",
  },
  {
    label: "Direct",
    value: 2800,
    color: "#10b981",
  },
  {
    label: "Social Media",
    value: 1900,
    color: "#f59e0b",
  },
];

<DonutChart data={data} />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Ring Thickness"
        description="Adjust the thickness of the donut ring to create different visual styles."
      >
        <DocsPreview
          title="Adjustable Thickness"
          description="Use the slider to change the thickness of the chart ring."
        >
          <div className="donut-chart-demo">
            <div className="donut-chart-controls">
              <label className="donut-chart-control donut-chart-range-control">
                <span>Ring thickness</span>
                <strong>{thickness}px</strong>
                <input
                  type="range"
                  min="5"
                  max="120"
                  step="1"
                  value={thickness}
                  onChange={(event) =>
                    setThickness(Number(event.target.value))
                  }
                />
              </label>
            </div>

            <DonutChart
              data={salesData}
              title="Sales Distribution"
              thickness={thickness}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom Thickness"
          code={`<DonutChart
  data={data}
  thickness={50}
/>`}
        />

        <div className="donut-chart-notes">
          <p>
            The thickness property is clamped between 1 and 124
            pixels.
          </p>
          <p>
            A larger thickness produces a wider ring and a smaller
            center opening.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="04"
        title="Center Total"
        description="Display the sum of all valid category values in the center of the donut."
      >
        <DocsPreview
          title="Total Orders"
          description="Show a summary value in the center of the chart."
        >
          <div className="donut-chart-demo">
            <DonutChart
              data={deviceData}
              title="Orders by Device"
              showTotal
              totalLabel="Total Orders"
              thickness={45}
              showLegend
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Center Total"
          code={`<DonutChart
  data={deviceData}
  showTotal
  totalLabel="Total Orders"
/>`}
        />

        <div className="donut-chart-notes">
          <p>
            <strong>showTotal:</strong> Controls whether the default
            center total is displayed.
          </p>
          <p>
            <strong>totalLabel:</strong> Customizes the text shown
            above the total value.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom Center Content"
        description="Replace the default total with custom React content."
      >
        <DocsPreview
          title="Custom Center"
          description="Use centerContent to render your own summary or status."
        >
          <div className="donut-chart-demo">
            <DonutChart
              data={salesData}
              title="Sales Performance"
              thickness={42}
              centerContent={
                <div className="donut-chart-custom-center">
                  <strong>85%</strong>
                  <span>Target achieved</span>
                </div>
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom Center Content"
          code={`<DonutChart
  data={salesData}
  thickness={42}
  centerContent={
    <div className="custom-center">
      <strong>85%</strong>
      <span>Target achieved</span>
    </div>
  }
/>`}
        />

        <div className="donut-chart-notes">
          <p>
            When centerContent is supplied, it takes precedence over
            the default total display, even if showTotal is true.
          </p>
          <p>
            Set showTotal to false if you want the chart to contain
            only your custom center content without relying on the
            default total.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Legend Options"
        description="Control the category legend and the values displayed beside each category."
      >
        <DocsPreview
          title="Legend Configuration"
          description="Toggle legend, percentages and numeric values."
        >
          <div className="donut-chart-demo">
            <div className="donut-chart-controls">
              <label className="donut-chart-control">
                <input
                  type="checkbox"
                  checked={showLegend}
                  onChange={(event) =>
                    setShowLegend(event.target.checked)
                  }
                />
                Show legend
              </label>

              <label className="donut-chart-control">
                <input
                  type="checkbox"
                  checked={showPercentages}
                  onChange={(event) =>
                    setShowPercentages(event.target.checked)
                  }
                />
                Show percentages
              </label>

              <label className="donut-chart-control">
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

            <DonutChart
              data={salesData}
              title="Sales by Category"
              showLegend={showLegend}
              showPercentages={showPercentages}
              showValues={showValues}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Legend Options"
          code={`<DonutChart
  data={data}
  showLegend={true}
  showPercentages={true}
  showValues={true}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Chart Size"
        description="Adjust the chart visual dimensions to fit different dashboard layouts."
      >
        <DocsPreview
          title="Resizable Donut Chart"
          description="Change the visual size using the slider."
        >
          <div className="donut-chart-demo">
            <div className="donut-chart-controls">
              <label className="donut-chart-control donut-chart-range-control">
                <span>Chart size</span>
                <strong>{size}px</strong>
                <input
                  type="range"
                  min="180"
                  max="400"
                  step="20"
                  value={size}
                  onChange={(event) =>
                    setSize(Number(event.target.value))
                  }
                />
              </label>
            </div>

            <DonutChart
              data={deviceData}
              title="Device Distribution"
              size={size}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom Size"
          code={`<DonutChart
  data={data}
  size={360}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Complete Configuration"
        description="Combine the available display properties to create a detailed donut chart."
      >
        <DocsPreview
          title="Interactive Configuration"
          description="Explore the available display options together."
        >
          <div className="donut-chart-demo">
            <div className="donut-chart-controls">
              <label className="donut-chart-control">
                <input
                  type="checkbox"
                  checked={showTotal}
                  onChange={(event) =>
                    setShowTotal(event.target.checked)
                  }
                />
                Show total
              </label>

              <label className="donut-chart-control">
                <input
                  type="checkbox"
                  checked={customCenter}
                  onChange={(event) =>
                    setCustomCenter(event.target.checked)
                  }
                />
                Custom center
              </label>
            </div>

            <DonutChart
              data={trafficData}
              title="Traffic Overview"
              description="Acquisition channel performance"
              showLegend
              showValues
              showPercentages
              showTotal={showTotal}
              totalLabel="Visitors"
              thickness={40}
              centerContent={
                customCenter ? (
                  <div className="donut-chart-custom-center">
                    <strong>5</strong>
                    <span>Channels</span>
                  </div>
                ) : undefined
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Complete Configuration"
          code={`<DonutChart
  data={trafficData}
  title="Traffic Overview"
  description="Acquisition channel performance"
  size={320}
  thickness={40}
  showLegend
  showValues
  showPercentages
  showTotal
  totalLabel="Visitors"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Empty State"
        description="Display a custom message when the chart does not contain valid positive values."
      >
        <DocsPreview
          title="No Data Available"
          description="Customize the message displayed when the chart has no usable data."
        >
          <div className="donut-chart-demo">
            <DonutChart
              data={[
                { label: "Category A", value: 0 },
                { label: "Category B", value: -20 },
              ]}
              title="Monthly Sales"
              emptyMessage="No positive sales data is available."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Empty State"
          code={`<DonutChart
  data={[]}
  title="Monthly Sales"
  emptyMessage="No positive sales data is available."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Data Interface"
        description="Each data item represents one category in the donut chart."
      >
        <DocsCodeBlock
          title="DonutChartData"
          code={`export interface DonutChartData {
  label: string;
  value: number;
  color?: string;
}`}
        />

        <div className="donut-chart-notes">
          <p>
            <strong>label:</strong> Category name displayed in the
            legend and tooltip.
          </p>
          <p>
            <strong>value:</strong> Numeric value used to calculate
            the slice size and percentage.
          </p>
          <p>
            <strong>color:</strong> Optional custom color for the
            category's donut segment.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="API Reference"
        description="Complete list of supported DonutChart properties."
      >
        <DocsPropsTable props={donutChartProps} />

        <div className="donut-chart-notes">
          <p>
            <strong>Percentage calculation:</strong> Each category
            percentage is calculated relative to the sum of all
            valid positive values.
          </p>
          <p>
            <strong>Tooltip:</strong> Hover over or focus a segment
            to display its category, percentage and formatted value.
          </p>
          <p>
            <strong>Keyboard interaction:</strong> Donut segments
            support keyboard focus. Press Escape to clear the active
            segment.
          </p>
          <p>
            <strong>Legend interaction:</strong> Legend entries are
            interactive buttons and can toggle their active state.
          </p>
          <p>
            <strong>Number formatting:</strong> Values and totals
            use the browser's default locale number formatting.
          </p>
        </div>
      </DocsSection>
    </div>
  );
}

export default DonutChartDocumentation;
