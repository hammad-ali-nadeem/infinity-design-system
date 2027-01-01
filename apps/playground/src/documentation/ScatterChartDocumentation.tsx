
import { ScatterChart } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicSeries = [
  {
    name: "Students",
    data: [
      { x: 45, y: 52 },
      { x: 52, y: 61 },
      { x: 58, y: 55 },
      { x: 63, y: 72 },
      { x: 70, y: 68 },
      { x: 76, y: 81 },
      { x: 82, y: 75 },
    ],
  },
];

const multiSeries = [
  {
    name: "Product A",
    color: "#6366f1",
    data: [
      { x: 10, y: 22 },
      { x: 20, y: 35 },
      { x: 30, y: 28 },
      { x: 40, y: 48 },
      { x: 50, y: 42 },
    ],
  },
  {
    name: "Product B",
    color: "#10b981",
    data: [
      { x: 12, y: 15 },
      { x: 22, y: 25 },
      { x: 32, y: 20 },
      { x: 42, y: 33 },
      { x: 52, y: 30 },
    ],
  },
  {
    name: "Product C",
    color: "#f59e0b",
    data: [
      { x: 8, y: 10 },
      { x: 18, y: 18 },
      { x: 28, y: 14 },
      { x: 38, y: 25 },
      { x: 48, y: 22 },
    ],
  },
];

const labelledSeries = [
  {
    name: "Campaign performance",
    color: "#8b5cf6",
    data: [
      { x: 10, y: 25, label: "Campaign A" },
      { x: 20, y: 42, label: "Campaign B" },
      { x: 30, y: 35, label: "Campaign C" },
      { x: 40, y: 65, label: "Campaign D" },
      { x: 50, y: 55, label: "Campaign E" },
    ],
  },
];

const sizedSeries = [
  {
    name: "Sales",
    color: "#0ea5e9",
    data: [
      { x: 10, y: 20, size: 4 },
      { x: 20, y: 35, size: 7 },
      { x: 30, y: 28, size: 10 },
      { x: 40, y: 48, size: 13 },
      { x: 50, y: 42, size: 6 },
      { x: 60, y: 65, size: 16 },
    ],
  },
];

const axisSeries = [
  {
    name: "Measurements",
    color: "#10b981",
    data: [
      { x: 20, y: 120 },
      { x: 35, y: 180 },
      { x: 48, y: 155 },
      { x: 60, y: 230 },
      { x: 75, y: 205 },
      { x: 90, y: 280 },
    ],
  },
];

const scatterProps: DocsProp[] = [
  {
    name: "series",
    type: "ScatterChartSeries[]",
    defaultValue: "Required",
    description: "Data series containing a name, an array of points, and an optional color.",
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
    description: "Optional descriptive text displayed below the title.",
  },
  {
    name: "height",
    type: "number",
    defaultValue: "340",
    description: "Rendered SVG chart height in pixels.",
  },
  {
    name: "showGrid",
    type: "boolean",
    defaultValue: "true",
    description: "Displays horizontal and vertical grid lines.",
  },
  {
    name: "showLegend",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the series legend.",
  },
  {
    name: "showLines",
    type: "boolean",
    defaultValue: "false",
    description: "Connects points within each series using lines.",
  },
  {
    name: "showPoints",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the individual data points.",
  },
  {
    name: "showAxisLabels",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the X and Y axis titles below the chart.",
  },
  {
    name: "xAxisLabel",
    type: "string",
    defaultValue: '"X Axis"',
    description: "Text used for the horizontal axis title.",
  },
  {
    name: "yAxisLabel",
    type: "string",
    defaultValue: '"Y Axis"',
    description: "Text used for the vertical axis title.",
  },
  {
    name: "xMin",
    type: "number",
    defaultValue: "undefined",
    description: "Optional minimum value for the X axis domain.",
  },
  {
    name: "xMax",
    type: "number",
    defaultValue: "undefined",
    description: "Optional maximum value for the X axis domain.",
  },
  {
    name: "yMin",
    type: "number",
    defaultValue: "undefined",
    description: "Optional minimum value for the Y axis domain.",
  },
  {
    name: "yMax",
    type: "number",
    defaultValue: "undefined",
    description: "Optional maximum value for the Y axis domain.",
  },
  {
    name: "pointSize",
    type: "number",
    defaultValue: "5",
    description: "Default radius of each point, in SVG units. Individual points can override this.",
  },
  {
    name: "emptyMessage",
    type: "string",
    defaultValue: '"No chart data available."',
    description: "Message displayed when there are no valid data points.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the chart wrapper.",
  },
];

const seriesTypeProps: DocsProp[] = [
  {
    name: "name",
    type: "string",
    defaultValue: "Required",
    description: "Series name, also used in the legend and tooltip.",
  },
  {
    name: "data",
    type: "ScatterChartPoint[]",
    defaultValue: "Required",
    description: "Array of X and Y coordinate points for the series.",
  },
  {
    name: "color",
    type: "string",
    defaultValue: "Automatic",
    description: "Optional color for the series and its points.",
  },
];

const pointTypeProps: DocsProp[] = [
  {
    name: "x",
    type: "number",
    defaultValue: "Required",
    description: "Horizontal coordinate of the point.",
  },
  {
    name: "y",
    type: "number",
    defaultValue: "Required",
    description: "Vertical coordinate of the point.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Optional point label displayed in the tooltip.",
  },
  {
    name: "size",
    type: "number",
    defaultValue: "undefined",
    description: "Optional individual point radius. Overrides the chart pointSize.",
  },
];

export default function ScatterChartDocumentation() {
  return (
    <div className="documentation-page scatter-chart-documentation">
      <DocsPageHeader
        category="Data Display"
        title="Scatter Chart"
        description="Visualize relationships and distributions between two numeric variables using interactive scatter plots. Supports multiple series, optional connecting lines, custom point sizes, and configurable axis domains."
        metadata={["Data Visualization", "Interactive", "SVG"]}
      />

      <DocsSection
        number="01"
        title="Basic Scatter Chart"
        description="A scatter chart displays individual points based on their X and Y coordinates. Hover or focus a point to inspect its values."
      >
        <DocsPreview
          title="Student performance"
          description="An example showing the relationship between study hours and test scores."
        >
          <div className="scatter-chart-demo">
            <ScatterChart
              title="Study Hours vs Test Scores"
              description="Student performance distribution"
              series={basicSeries}
              xAxisLabel="Study Hours"
              yAxisLabel="Test Score"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { ScatterChart } from "@infinity/ui";

const series = [
  {
    name: "Students",
    data: [
      { x: 45, y: 52 },
      { x: 52, y: 61 },
      { x: 58, y: 55 },
      { x: 63, y: 72 },
      { x: 70, y: 68 },
      { x: 76, y: 81 },
      { x: 82, y: 75 },
    ],
  },
];

<ScatterChart
  title="Study Hours vs Test Scores"
  description="Student performance distribution"
  series={series}
  xAxisLabel="Study Hours"
  yAxisLabel="Test Score"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Multiple Series"
        description="Compare several datasets in the same chart. Each series can have its own name, data points, and color."
      >
        <DocsPreview
          title="Product comparison"
          description="Three product datasets displayed together."
        >
          <div className="scatter-chart-demo">
            <ScatterChart
              title="Product Performance"
              description="Comparison across three products"
              series={multiSeries}
              xAxisLabel="Marketing Spend"
              yAxisLabel="Revenue"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Multiple series"
          code={`const series = [
  {
    name: "Product A",
    color: "#6366f1",
    data: [
      { x: 10, y: 22 },
      { x: 20, y: 35 },
      { x: 30, y: 28 },
      { x: 40, y: 48 },
      { x: 50, y: 42 },
    ],
  },
  {
    name: "Product B",
    color: "#10b981",
    data: [
      { x: 12, y: 15 },
      { x: 22, y: 25 },
      { x: 32, y: 20 },
      { x: 42, y: 33 },
      { x: 52, y: 30 },
    ],
  },
];

<ScatterChart
  series={series}
  title="Product Performance"
  xAxisLabel="Marketing Spend"
  yAxisLabel="Revenue"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Connecting Data Points"
        description="Enable showLines to connect points in each series in their original data order. This can help illustrate a sequence or progression."
      >
        <DocsPreview
          title="Scatter chart with lines"
          description="Points are connected within the series."
        >
          <div className="scatter-chart-demo">
            <ScatterChart
              title="Campaign Performance"
              series={labelledSeries}
              showLines
              xAxisLabel="Campaign Period"
              yAxisLabel="Conversions"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Show connecting lines"
          code={`<ScatterChart
  title="Campaign Performance"
  series={series}
  showLines
  xAxisLabel="Campaign Period"
  yAxisLabel="Conversions"
/>`}
        />

        <div className="scatter-chart-note">
          <strong>Note:</strong> Lines connect points in the order they appear
          in each series data array. The component does not automatically sort
          points by their X coordinate.
        </div>
      </DocsSection>

      <DocsSection
        number="04"
        title="Custom Point Sizes"
        description="Set pointSize to change the default radius of all points, or provide size on individual data points to highlight specific observations."
      >
        <DocsPreview
          title="Variable point sizes"
          description="Individual points override the default point size."
        >
          <div className="scatter-chart-demo">
            <ScatterChart
              title="Sales Distribution"
              series={sizedSeries}
              pointSize={5}
              xAxisLabel="Units Sold"
              yAxisLabel="Revenue"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Point size configuration"
          code={`const series = [
  {
    name: "Sales",
    color: "#0ea5e9",
    data: [
      { x: 10, y: 20, size: 4 },
      { x: 20, y: 35, size: 7 },
      { x: 30, y: 28, size: 10 },
      { x: 40, y: 48, size: 13 },
      { x: 50, y: 42, size: 6 },
    ],
  },
];

<ScatterChart
  series={series}
  pointSize={5}
/>`}
        />

        <div className="scatter-chart-note">
          <strong>Tip:</strong> Point size is the SVG circle radius, not the
          diameter. Individual point sizes are clamped to a minimum radius of 2.
        </div>
      </DocsSection>

      <DocsSection
        number="05"
        title="Axis Configuration"
        description="Set explicit minimum and maximum values for either axis. When limits are omitted, the chart calculates a suitable domain from the available data."
      >
        <DocsPreview
          title="Custom axis ranges"
          description="The X and Y axes use explicitly configured limits."
        >
          <div className="scatter-chart-demo">
            <ScatterChart
              title="Measurement Analysis"
              series={axisSeries}
              xMin={0}
              xMax={100}
              yMin={0}
              yMax={300}
              xAxisLabel="Sample Index"
              yAxisLabel="Measurement"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Configure axis limits"
          code={`<ScatterChart
  series={series}
  xMin={0}
  xMax={100}
  yMin={0}
  yMax={300}
  xAxisLabel="Sample Index"
  yAxisLabel="Measurement"
/>`}
        />

        <div className="scatter-chart-note">
          <strong>Note:</strong> Explicit axis limits are used as provided.
          Points outside the configured domain may render outside the plot area.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Display Options"
        description="Control the visibility of the grid, legend, points, connecting lines, and axis titles."
      >
        <DocsPreview
          title="Minimal chart"
          description="A simplified chart with no grid or legend."
        >
          <div className="scatter-chart-demo">
            <ScatterChart
              title="Minimal Scatter Chart"
              series={multiSeries}
              showGrid={false}
              showLegend={false}
              showLines={false}
              showPoints
              showAxisLabels={false}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Display options"
          code={`<ScatterChart
  series={series}
  showGrid={false}
  showLegend={false}
  showLines={false}
  showPoints
  showAxisLabels={false}
/>`}
        />

        <div className="scatter-chart-note">
          <strong>Note:</strong> Axis tick values and tick marks remain visible.
          showAxisLabels controls the X and Y axis titles, not the numeric tick
          labels.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Empty State"
        description="When no valid points are available, the chart displays an empty state message instead of the plot."
      >
        <DocsPreview
          title="No data available"
          description="Customize the message shown when the series contain no valid points."
        >
          <div className="scatter-chart-demo">
            <ScatterChart
              title="Monthly Performance"
              description="No measurements have been recorded yet."
              series={[
                {
                  name: "Measurements",
                  data: [],
                },
              ]}
              emptyMessage="No measurements available for this period."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Empty state"
          code={`<ScatterChart
  title="Monthly Performance"
  description="No measurements have been recorded yet."
  series={[
    {
      name: "Measurements",
      data: [],
    },
  ]}
  emptyMessage="No measurements available for this period."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="API Reference"
        description="Properties accepted by the ScatterChart component."
      >
        <h3 className="scatter-chart-subheading">ScatterChart Props</h3>
        <DocsPropsTable props={scatterProps} />

        <h3 className="scatter-chart-subheading">ScatterChartSeries</h3>
        <DocsPropsTable props={seriesTypeProps} />

        <h3 className="scatter-chart-subheading">ScatterChartPoint</h3>
        <DocsPropsTable props={pointTypeProps} />
      </DocsSection>

      <DocsSection
        number="09"
        title="Interaction and Data Handling"
        description="Understand how the chart processes data and responds to user interaction."
      >
        <div className="scatter-chart-feature-list">
          <div className="scatter-chart-feature">
            <strong>Interactive tooltips</strong>
            <p>
              Hover over or focus a point to display its series name, point
              label, and formatted X and Y values.
            </p>
          </div>

          <div className="scatter-chart-feature">
            <strong>Keyboard support</strong>
            <p>
              Data points are keyboard focusable. Press Escape to dismiss the
              active tooltip and remove focus from the point.
            </p>
          </div>

          <div className="scatter-chart-feature">
            <strong>Automatic axis domains</strong>
            <p>
              The chart calculates axis ranges and readable tick intervals
              from finite data values unless explicit limits are provided.
            </p>
          </div>

          <div className="scatter-chart-feature">
            <strong>Invalid data handling</strong>
            <p>
              Points with non-finite X or Y coordinates are excluded from the
              chart. If no valid points remain, the empty state is displayed.
            </p>
          </div>

          <div className="scatter-chart-feature">
            <strong>Automatic series colors</strong>
            <p>
              Each series receives a default color when no custom color is
              supplied. Custom series colors override the defaults.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
