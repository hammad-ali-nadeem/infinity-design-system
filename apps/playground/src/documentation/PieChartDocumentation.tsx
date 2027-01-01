
import { useState } from "react";
import { PieChart } from "@infinity/ui";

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

const pieChartProps: DocsProp[] = [
  {
    name: "data",
    type: "PieChartData[]",
    defaultValue: "Required",
    description: "Data items containing labels, positive numeric values and optional colors.",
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
    description: "Width and height of the pie chart visual in pixels.",
  },
  {
    name: "showLegend",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the interactive legend beside the chart.",
  },
  {
    name: "showLabels",
    type: "boolean",
    defaultValue: "false",
    description: "Displays an additional list of category labels below the chart.",
  },
  {
    name: "showPercentages",
    type: "boolean",
    defaultValue: "true",
    description: "Displays percentages in the legend and optional labels.",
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
    defaultValue: "false",
    description: "Displays the sum of valid data values in the center.",
  },
  {
    name: "totalLabel",
    type: "string",
    defaultValue: '"Total"',
    description: "Text displayed above the center total.",
  },
  {
    name: "innerRadius",
    type: "number",
    defaultValue: "0",
    description: "Radius of the inner circle. Values above zero create a doughnut-style chart.",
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

<PieChart
  data={data}
  title="Sales by Category"
/>`;

function PieChartDocumentation() {
  const [showLegend, setShowLegend] = useState(true);
  const [showLabels, setShowLabels] = useState(false);
  const [showPercentages, setShowPercentages] = useState(true);
  const [showValues, setShowValues] = useState(false);
  const [showTotal, setShowTotal] = useState(false);
  const [innerRadius, setInnerRadius] = useState(0);
  const [size, setSize] = useState(300);

  return (
    <div className="documentation-page pie-chart-documentation">
      <DocsPageHeader
        category="Data Display"
        title="Pie Chart"
        description="Represent proportional data, compare category contributions and visualize distributions with interactive pie and doughnut charts."
        metadata={["Data Visualization", "Interactive", "SVG"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Create a pie chart by passing an array of category labels and numeric values."
      >
        <DocsPreview
          title="Sales by Category"
          description="A basic pie chart showing the distribution of product sales."
        >
          <div className="pie-chart-demo">
            <PieChart
              data={salesData}
              title="Sales by Category"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Pie Chart"
          code={basicCode}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Custom Colors"
        description="Assign individual colors to data items to distinguish categories."
      >
        <DocsPreview
          title="Website Traffic Sources"
          description="Each category has its own custom color."
        >
          <div className="pie-chart-demo">
            <PieChart
              data={trafficData}
              title="Traffic Sources"
              description="Visitors by acquisition channel"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom Data Colors"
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

<PieChart data={data} />`}
        />

        <div className="pie-chart-notes">
          <p>
            If a data item does not provide a color, the chart
            automatically assigns a color from its default palette.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="03"
        title="Doughnut Chart"
        description="Set innerRadius to create a hollow center and display additional summary information."
      >
        <DocsPreview
          title="Sales Distribution"
          description="A doughnut chart with the total value displayed in its center."
        >
          <div className="pie-chart-demo">
            <PieChart
              data={salesData}
              title="Sales Distribution"
              innerRadius={75}
              showTotal
              totalLabel="Total Sales"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Doughnut Chart"
          code={`<PieChart
  data={salesData}
  innerRadius={75}
  showTotal
  totalLabel="Total Sales"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Center Total"
        description="Display the sum of all valid data values in the center of the chart."
      >
        <DocsPreview
          title="Total Orders"
          description="The center displays the combined value of all categories."
        >
          <div className="pie-chart-demo">
            <PieChart
              data={deviceData}
              title="Orders by Device"
              innerRadius={80}
              showTotal
              totalLabel="Orders"
              showLegend
              showValues
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Center Total"
          code={`<PieChart
  data={data}
  innerRadius={80}
  showTotal
  totalLabel="Orders"
/>`}
        />

        <div className="pie-chart-notes">
          <p>
            <strong>showTotal:</strong> Enables the center total.
          </p>
          <p>
            <strong>totalLabel:</strong> Customizes the label above
            the formatted total.
          </p>
          <p>
            The center total is calculated from valid positive
            values only.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="05"
        title="Legend Options"
        description="Control the information displayed in the interactive chart legend."
      >
        <DocsPreview
          title="Legend Configuration"
          description="Enable or disable values and percentages."
        >
          <div className="pie-chart-demo">
            <div className="pie-chart-controls">
              <label className="pie-chart-control">
                <input
                  type="checkbox"
                  checked={showLegend}
                  onChange={(event) =>
                    setShowLegend(event.target.checked)
                  }
                />
                Show legend
              </label>

              <label className="pie-chart-control">
                <input
                  type="checkbox"
                  checked={showPercentages}
                  onChange={(event) =>
                    setShowPercentages(event.target.checked)
                  }
                />
                Show percentages
              </label>

              <label className="pie-chart-control">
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

            <PieChart
              data={salesData}
              title="Sales Overview"
              showLegend={showLegend}
              showPercentages={showPercentages}
              showValues={showValues}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Legend Options"
          code={`<PieChart
  data={data}
  showLegend={true}
  showPercentages={true}
  showValues={true}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Additional Category Labels"
        description="Display a separate category summary below the chart."
      >
        <DocsPreview
          title="Category Labels"
          description="The additional labels show each category with its color and percentage."
        >
          <div className="pie-chart-demo">
            <PieChart
              data={trafficData}
              title="Traffic Distribution"
              showLabels
              showPercentages
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Show Labels"
          code={`<PieChart
  data={data}
  showLabels
  showPercentages
/>`}
        />

        <div className="pie-chart-notes">
          <p>
            The showLabels option displays a separate category
            summary. It does not place text directly on the SVG
            slices.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Interactive Chart"
        description="Hover over, focus or select a legend item to highlight a category and display its tooltip."
      >
        <DocsPreview
          title="Interactive Pie Chart"
          description="Try hovering over a slice or selecting a legend item."
        >
          <div className="pie-chart-demo">
            <PieChart
              data={trafficData}
              title="Traffic Sources"
              description="Explore each traffic source"
              showLegend
              showValues
              showPercentages
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Interactive Chart"
          code={`<PieChart
  data={trafficData}
  showLegend
  showValues
  showPercentages
/>`}
        />

        <div className="pie-chart-notes">
          <p>
            Each slice supports mouse hover and keyboard focus.
          </p>
          <p>
            Legend items are buttons and can be clicked to toggle
            their active state.
          </p>
          <p>
            Press Escape while a slice has keyboard focus to clear
            its active state.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Chart Size"
        description="Adjust the visual dimensions to fit different dashboard layouts."
      >
        <DocsPreview
          title="Resizable Chart"
          description="Change the chart's width and height using the size property."
        >
          <div className="pie-chart-demo">
            <div className="pie-chart-controls">
              <label className="pie-chart-control pie-chart-size-control">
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

            <PieChart
              data={deviceData}
              title="Device Distribution"
              size={size}
              showLegend
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom Size"
          code={`<PieChart
  data={data}
  size={360}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Inner Radius"
        description="Control the size of the center hole to create different doughnut chart appearances."
      >
        <DocsPreview
          title="Doughnut Thickness"
          description="Adjust the inner radius interactively."
        >
          <div className="pie-chart-demo">
            <div className="pie-chart-controls">
              <label className="pie-chart-control pie-chart-size-control">
                <span>Inner radius</span>
                <strong>{innerRadius}px</strong>
                <input
                  type="range"
                  min="0"
                  max="120"
                  step="5"
                  value={innerRadius}
                  onChange={(event) =>
                    setInnerRadius(Number(event.target.value))
                  }
                />
              </label>
            </div>

            <PieChart
              data={salesData}
              title="Sales Distribution"
              innerRadius={innerRadius}
              showTotal={innerRadius > 0}
              totalLabel="Total"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Inner Radius"
          code={`<PieChart
  data={data}
  innerRadius={80}
/>`}
        />

        <div className="pie-chart-notes">
          <p>
            The inner radius is capped at one pixel less than the
            chart's fixed slice radius of 125.
          </p>
          <p>
            Setting innerRadius to zero produces a standard pie
            chart.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Empty State"
        description="Provide a helpful message when the chart has no valid positive values."
      >
        <DocsPreview
          title="No Data Available"
          description="Customize the message shown when all data values are invalid or non-positive."
        >
          <div className="pie-chart-demo">
            <PieChart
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
          code={`<PieChart
  data={[]}
  title="Monthly Sales"
  emptyMessage="No positive sales data is available."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="11"
        title="Data Interface"
        description="Each data item represents one category in the chart."
      >
        <DocsCodeBlock
          title="PieChartData"
          code={`export interface PieChartData {
  label: string;
  value: number;
  color?: string;
}`}
        />

        <div className="pie-chart-notes">
          <p>
            <strong>label:</strong> Category name displayed in the
            legend, labels and tooltip.
          </p>
          <p>
            <strong>value:</strong> Numeric value used to calculate
            the slice size and percentage.
          </p>
          <p>
            <strong>color:</strong> Optional custom color for the
            slice and its corresponding legend marker.
          </p>
          <p>
            Only finite values greater than zero are included in
            the chart.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="12"
        title="API Reference"
        description="Complete list of supported PieChart properties."
      >
        <DocsPropsTable props={pieChartProps} />

        <div className="pie-chart-notes">
          <p>
            <strong>Percentage calculation:</strong> Each percentage
            is calculated from the item's value divided by the sum
            of all valid values.
          </p>
          <p>
            <strong>Number formatting:</strong> Values and totals
            use the browser's default locale number formatting.
          </p>
          <p>
            <strong>Tooltip:</strong> Displays the category name,
            percentage and formatted value.
          </p>
          <p>
            <strong>Accessibility:</strong> The SVG has an
            accessible description, individual slices are
            keyboard-focusable, and legend entries are interactive
            buttons.
          </p>
        </div>
      </DocsSection>
    </div>
  );
}

export default PieChartDocumentation;
