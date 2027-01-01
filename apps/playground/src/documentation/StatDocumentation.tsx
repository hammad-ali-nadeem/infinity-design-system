import { Stat } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicCode = `import { Stat } from "@infinity/ui";

export function Example() {
  return (
    <Stat
      title="Total Revenue"
      value="$24,500"
      description="Revenue generated this month"
    />
  );
}`;

const prefixSuffixCode = `import { Stat } from "@infinity/ui";

export function Example() {
  return (
    <>
      <Stat
        title="Total Revenue"
        value="24,500"
        prefix="$"
      />

      <Stat
        title="Conversion Rate"
        value="4.8"
        suffix="%"
      />
    </>
  );
}`;

const trendCode = `import { Stat } from "@infinity/ui";

export function Example() {
  return (
    <Stat
      title="Monthly Sales"
      value="$18,250"
      trend="up"
      trendValue="12.5%"
      trendLabel="compared to last month"
    />
  );
}`;

const formatterCode = `import { Stat } from "@infinity/ui";

export function Example() {
  return (
    <Stat
      title="Total Users"
      value={12500}
      formatter={(value) =>
        Number(value).toLocaleString()
      }
    />
  );
}`;

const valueColorCode = `import { Stat } from "@infinity/ui";

export function Example() {
  return (
    <Stat
      title="Net Profit"
      value="$8,450"
      valueColor="#16a34a"
    />
  );
}`;

const loadingCode = `import { Stat } from "@infinity/ui";

export function Example() {
  return (
    <Stat
      title="Total Revenue"
      value="$24,500"
      description="Revenue generated this month"
      loading
    />
  );
}`;

const footerCode = `import { Stat } from "@infinity/ui";

export function Example() {
  return (
    <Stat
      title="Total Orders"
      value="1,248"
      description="Orders received this month"
      footer="Updated a few minutes ago"
    />
  );
}`;

const componentProps: DocsProp[] = [
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Title displayed at the top of the statistic.",
  },
  {
    name: "value",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Main statistic value.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "—",
    description: "Additional descriptive text displayed below the value.",
  },
  {
    name: "prefix",
    type: "ReactNode",
    defaultValue: "—",
    description: "Content displayed before the formatted value.",
  },
  {
    name: "suffix",
    type: "ReactNode",
    defaultValue: "—",
    description: "Content displayed after the formatted value.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "—",
    description: "Optional icon displayed in the header.",
  },
  {
    name: "trend",
    type: '"up" | "down" | "neutral"',
    defaultValue: "—",
    description: "Trend direction used for styling and its corresponding arrow.",
  },
  {
    name: "trendValue",
    type: "ReactNode",
    defaultValue: "—",
    description: "Trend value displayed in the details area.",
  },
  {
    name: "trendLabel",
    type: "ReactNode",
    defaultValue: "—",
    description: "Additional label displayed beside the trend value.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the size of the statistic.",
  },
  {
    name: "variant",
    type: '"default" | "bordered" | "card"',
    defaultValue: '"default"',
    description: "Controls the visual presentation.",
  },
  {
    name: "loading",
    type: "boolean",
    defaultValue: "false",
    description: "Displays loading skeletons instead of the value and details.",
  },
  {
    name: "valueColor",
    type: "string",
    defaultValue: "—",
    description: "Sets the CSS custom property used for the statistic value color.",
  },
  {
    name: "formatter",
    type: "(value: ReactNode) => ReactNode",
    defaultValue: "—",
    description: "Function that transforms the value before rendering.",
  },
  {
    name: "footer",
    type: "ReactNode",
    defaultValue: "—",
    description: "Additional content displayed below the statistic details.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "—",
    description: "Additional CSS class applied to the root element.",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "—",
    description: "Inline styles applied to the root element.",
  },
  {
    name: "...props",
    type: "HTMLAttributes<HTMLDivElement>",
    defaultValue: "—",
    description: "Additional native div HTML attributes, excluding title and prefix.",
  },
];

export default function StatDocumentation() {
  return (
    <div className="infinity-doc-page infinity-doc-stat">
      <DocsPageHeader
        category="Data Display"
        title="Stat"
        description="Present important business metrics and numerical information with optional trends, descriptions, icons, and loading states."
        metadata={[
          "Metric presentation",
          "Trend indicators",
          "Custom value formatting",
        ]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Display a statistic using a title and value, with an optional description."
      >
        <DocsPreview title="Basic statistic">
          <Stat
            title="Total Revenue"
            value="$24,500"
            description="Revenue generated this month"
          />
        </DocsPreview>

        <DocsCodeBlock title="Basic usage" code={basicCode} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Visual Variants"
        description="Choose a visual variant to match the surrounding interface."
      >
        <DocsPreview title="Default variant">
          <Stat
            title="Total Users"
            value="12,450"
            description="Registered users"
            variant="default"
          />
        </DocsPreview>

        <DocsPreview title="Bordered variant">
          <Stat
            title="Total Orders"
            value="1,248"
            description="Orders received"
            variant="bordered"
          />
        </DocsPreview>

        <DocsPreview title="Card variant">
          <Stat
            title="Net Profit"
            value="$8,450"
            description="Current reporting period"
            variant="card"
          />
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="03"
        title="Sizes"
        description="Use the size property to adjust the visual scale of the statistic."
      >
        <DocsPreview title="Small">
          <Stat
            title="Active Users"
            value="1,240"
            description="Currently active"
            size="sm"
          />
        </DocsPreview>

        <DocsPreview title="Medium">
          <Stat
            title="Active Users"
            value="1,240"
            description="Currently active"
            size="md"
          />
        </DocsPreview>

        <DocsPreview title="Large">
          <Stat
            title="Active Users"
            value="1,240"
            description="Currently active"
            size="lg"
          />
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="04"
        title="Prefix and Suffix"
        description="Use prefix and suffix to display currency symbols, units, and other contextual information around the value."
      >
        <DocsPreview title="Currency prefix">
          <Stat
            title="Total Revenue"
            value="24,500"
            prefix="$"
            variant="card"
          />
        </DocsPreview>

        <DocsPreview title="Percentage suffix">
          <Stat
            title="Conversion Rate"
            value="4.8"
            suffix="%"
            variant="card"
          />
        </DocsPreview>

        <DocsPreview title="Combined prefix and suffix">
          <Stat
            title="Average Order Value"
            value="125"
            prefix="$"
            suffix="USD"
            variant="card"
          />
        </DocsPreview>

        <DocsCodeBlock title="Prefix and suffix" code={prefixSuffixCode} />
      </DocsSection>

      <DocsSection
        number="05"
        title="Icons"
        description="Provide an icon as a React node to display it in the statistic header."
      >
        <DocsPreview title="Statistic with icon">
          <Stat
            title="Total Customers"
            value="8,420"
            description="Customers registered"
            icon={<span className="infinity-doc-stat-icon">♙</span>}
            variant="card"
          />
        </DocsPreview>

        <DocsPreview title="Revenue with icon">
          <Stat
            title="Total Revenue"
            value="$24,500"
            icon={<span className="infinity-doc-stat-icon">$</span>}
            variant="bordered"
          />
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="06"
        title="Trend Indicators"
        description="Display an upward, downward, or neutral trend with a trend value and optional label."
      >
        <DocsPreview title="Upward trend">
          <Stat
            title="Monthly Sales"
            value="$18,250"
            trend="up"
            trendValue="12.5%"
            trendLabel="compared to last month"
            variant="card"
          />
        </DocsPreview>

        <DocsPreview title="Downward trend">
          <Stat
            title="Operating Costs"
            value="$6,200"
            trend="down"
            trendValue="4.2%"
            trendLabel="compared to last month"
            variant="card"
          />
        </DocsPreview>

        <DocsPreview title="Neutral trend">
          <Stat
            title="Customer Retention"
            value="92%"
            trend="neutral"
            trendValue="0.1%"
            trendLabel="no significant change"
            variant="card"
          />
        </DocsPreview>

        <DocsCodeBlock title="Trend indicators" code={trendCode} />
      </DocsSection>

      <DocsSection
        number="07"
        title="Custom Value Formatting"
        description="Use formatter to transform the supplied value before it is displayed."
      >
        <DocsPreview title="Formatted number">
          <Stat
            title="Total Users"
            value={12500}
            formatter={(value) =>
              Number(value).toLocaleString()
            }
            variant="card"
          />
        </DocsPreview>

        <DocsPreview title="Formatted decimal">
          <Stat
            title="Average Rating"
            value={4.876}
            formatter={(value) =>
              Number(value).toFixed(2)
            }
            suffix="/ 5"
            variant="card"
          />
        </DocsPreview>

        <DocsCodeBlock title="Formatter" code={formatterCode} />
      </DocsSection>

      <DocsSection
        number="08"
        title="Custom Value Color"
        description="Set valueColor to customize the main statistic value color."
      >
        <DocsPreview title="Green value">
          <Stat
            title="Net Profit"
            value="$8,450"
            valueColor="#16a34a"
            variant="card"
          />
        </DocsPreview>

        <DocsPreview title="Blue value">
          <Stat
            title="Total Customers"
            value="8,420"
            valueColor="#2563eb"
            variant="card"
          />
        </DocsPreview>

        <DocsCodeBlock title="Value color" code={valueColorCode} />
      </DocsSection>

      <DocsSection
        number="09"
        title="Loading State"
        description="Set loading to display skeleton placeholders while the statistic data is being retrieved."
      >
        <DocsPreview title="Loading statistic">
          <Stat
            title="Total Revenue"
            value="$24,500"
            description="Revenue generated this month"
            loading
            variant="card"
          />
        </DocsPreview>

        <DocsCodeBlock title="Loading state" code={loadingCode} />
      </DocsSection>

      <DocsSection
        number="10"
        title="Footer"
        description="Use footer to display additional information below the statistic details."
      >
        <DocsPreview title="Statistic with footer">
          <Stat
            title="Total Orders"
            value="1,248"
            description="Orders received this month"
            footer="Updated a few minutes ago"
            variant="card"
          />
        </DocsPreview>

        <DocsCodeBlock title="Footer" code={footerCode} />
      </DocsSection>

      <DocsSection
        number="11"
        title="Combined Example"
        description="Combine the available properties to create a business dashboard statistic."
      >
        <DocsPreview title="Revenue overview">
          <div className="infinity-doc-stat-dashboard">
            <Stat
              title="Total Revenue"
              value="24,500"
              prefix="$"
              icon={<span className="infinity-doc-stat-icon">$</span>}
              trend="up"
              trendValue="12.5%"
              trendLabel="vs last month"
              footer="Updated today"
              variant="card"
            />

            <Stat
              title="Total Orders"
              value="1,248"
              icon={<span className="infinity-doc-stat-icon">#</span>}
              trend="up"
              trendValue="8.2%"
              trendLabel="vs last month"
              footer="Updated today"
              variant="card"
            />

            <Stat
              title="Refunds"
              value="32"
              icon={<span className="infinity-doc-stat-icon">↩</span>}
              trend="down"
              trendValue="2.4%"
              trendLabel="vs last month"
              footer="Updated today"
              variant="card"
            />
          </div>
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="12"
        title="Component API"
        description="Properties available on the Stat component."
      >
        <DocsPropsTable
          props={componentProps}
          note="When loading is true, the component displays loading placeholders instead of the value, details, and footer. The title and optional icon remain visible."
        />
      </DocsSection>

      <DocsSection
        number="13"
        title="Implementation Notes"
        description="Important behavior to understand when using Stat."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Required properties</strong>
            <p>Both title and value must be supplied.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Value formatting</strong>
            <p>The formatter receives the original value and its returned React node is displayed.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Trend display</strong>
            <p>The trend direction class is applied when trend is supplied. The trend details area appears when description or trendValue is provided.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Loading behavior</strong>
            <p>The loading state replaces the value, details, and footer with skeleton placeholders.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Custom styling</strong>
            <p>Use valueColor for the main value or className and style for additional root-level customization.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}