
import { useState } from "react";

import {
  Result,
  Button,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const resultProps: DocsProp[] = [
  {
    name: "status",
    type: '"success" | "error" | "warning" | "info" | "403" | "404" | "500"',
    defaultValue: '"info"',
    description: "Determines the result status, visual styling, and default icon.",
  },
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "Required",
    description: "The main result heading.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional explanatory content displayed below the title.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Replaces the default status icon with custom content.",
  },
  {
    name: "extra",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional additional content, commonly used for buttons or links.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the overall result component size.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class names for custom styling.",
  },
];

export default function ResultDocumentation() {
  const [selectedStatus, setSelectedStatus] = useState<
    "success" | "error" | "warning" | "info" | "403" | "404" | "500"
  >("success");

  return (
    <div className="infinity-component-doc">
      <DocsPageHeader
        category="Feedback"
        title="Result"
        description="Communicate the outcome of an operation with a clear status, heading, supporting description, and optional next actions."
        metadata={["7 statuses", "3 sizes", "Custom content"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Result provides a consistent presentation for successful operations, errors, warnings, informational messages, and common HTTP error states."
      >
        <DocsPreview
          title="Basic result"
          description="A result with its default informational status."
        >
          <div className="infinity-doc-result-container">
            <Result
              title="Operation completed"
              description="Your request has been processed successfully."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Result } from "@infinity/ui";

<Result
  title="Operation completed"
  description="Your request has been processed successfully."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Status variants"
        description="Use the status property to communicate different outcomes. Each status provides its own visual treatment and default icon."
      >
        <DocsPreview
          title="Available statuses"
          description="All supported status values."
        >
          <div className="infinity-doc-result-list">
            <Result
              status="success"
              title="Payment successful"
              description="Your payment has been processed."
            />
            <Result
              status="error"
              title="Payment failed"
              description="We could not process your payment."
            />
            <Result
              status="warning"
              title="Action required"
              description="Please review the information before continuing."
            />
            <Result
              status="info"
              title="Information"
              description="Your request is currently being processed."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Status variants"
          code={`<Result status="success" title="Payment successful" />
<Result status="error" title="Payment failed" />
<Result status="warning" title="Action required" />
<Result status="info" title="Information" />`}
        />

        <DocsPreview
          title="HTTP error statuses"
          description="Use the numeric status variants for common HTTP error pages."
        >
          <div className="infinity-doc-result-list">
            <Result
              status="403"
              title="403 - Access forbidden"
              description="You do not have permission to access this resource."
            />
            <Result
              status="404"
              title="404 - Page not found"
              description="The page you are looking for could not be found."
            />
            <Result
              status="500"
              title="500 - Server error"
              description="Something went wrong while processing your request."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="HTTP error variants"
          code={`<Result
  status="403"
  title="403 - Access forbidden"
  description="You do not have permission to access this resource."
/>

<Result
  status="404"
  title="404 - Page not found"
  description="The requested page could not be found."
/>

<Result
  status="500"
  title="500 - Server error"
  description="Something went wrong while processing your request."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Interactive status preview"
        description="Switch between statuses to see how the result presentation changes."
      >
        <DocsPreview
          title="Status selector"
          description="Select a status to update the preview."
        >
          <div className="infinity-doc-result-interactive">
            <div className="infinity-doc-result-statuses">
              {(
                [
                  "success",
                  "error",
                  "warning",
                  "info",
                  "403",
                  "404",
                  "500",
                ] as const
              ).map((status) => (
                <Button
                  key={status}
                  size="sm"
                  variant={
                    selectedStatus === status ? "primary" : "outline"
                  }
                  onClick={() => setSelectedStatus(status)}
                >
                  {status}
                </Button>
              ))}
            </div>

            <Result
              status={selectedStatus}
              title={
                selectedStatus === "success"
                  ? "Operation successful"
                  : selectedStatus === "error"
                    ? "Something went wrong"
                    : selectedStatus === "warning"
                      ? "Attention required"
                      : selectedStatus === "info"
                        ? "Information"
                        : `${selectedStatus} - Request error`
              }
              description="This preview demonstrates the selected result status."
            />
          </div>
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="04"
        title="Sizes"
        description="Choose a size according to the space available and the importance of the result."
      >
        <DocsPreview
          title="Available sizes"
          description="Small, medium, and large result presentations."
        >
          <div className="infinity-doc-result-list">
            <Result
              size="sm"
              status="success"
              title="Small result"
              description="Compact result presentation."
            />
            <Result
              size="md"
              status="success"
              title="Medium result"
              description="Default result presentation."
            />
            <Result
              size="lg"
              status="success"
              title="Large result"
              description="More prominent result presentation."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size variants"
          code={`<Result size="sm" status="success" title="Small result" />
<Result size="md" status="success" title="Medium result" />
<Result size="lg" status="success" title="Large result" />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom icon"
        description="Replace the default status icon with your own React content."
      >
        <DocsPreview
          title="Custom icon"
          description="The custom icon takes precedence over the default status icon."
        >
          <div className="infinity-doc-result-container">
            <Result
              status="success"
              icon={
                <span className="infinity-doc-result-custom-icon">
                  ★
                </span>
              }
              title="Welcome aboard!"
              description="Your account is ready to use."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom icon example"
          code={`<Result
  status="success"
  icon={<span>★</span>}
  title="Welcome aboard!"
  description="Your account is ready to use."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Extra content"
        description="Use the extra property to display additional content such as actions or navigation links."
      >
        <DocsPreview
          title="Result with actions"
          description="Provide buttons or other React content through extra."
        >
          <div className="infinity-doc-result-container">
            <Result
              status="success"
              title="Your changes have been saved"
              description="Your settings were successfully updated."
              extra={
                <div className="infinity-doc-result-actions">
                  <Button size="md">Continue</Button>
                  <Button size="md" variant="outline">
                    View details
                  </Button>
                </div>
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Extra content example"
          code={`<Result
  status="success"
  title="Your changes have been saved"
  description="Your settings were successfully updated."
  extra={
    <div>
      <Button>Continue</Button>
      <Button variant="outline">View details</Button>
    </div>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Custom content"
        description="The title, description, icon, and extra properties accept ReactNode, allowing flexible content."
      >
        <DocsPreview
          title="Rich content"
          description="Use custom React elements where appropriate."
        >
          <div className="infinity-doc-result-container">
            <Result
              status="info"
              title={
                <span>
                  Your report is <strong>ready</strong>
                </span>
              }
              description={
                <span>
                  You can now review your generated report and continue.
                </span>
              }
              extra={
                <Button size="md">
                  Open report
                </Button>
              }
            />
          </div>
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="08"
        title="API reference"
        description="Properties supported by the Result component."
      >
        <DocsPropsTable props={resultProps} />
        <div className="infinity-doc-api-note">
          Result also supports standard HTML div attributes through
          HTMLAttributes&lt;HTMLDivElement&gt;, except the native title
          attribute.
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Usage guidelines"
        description="Recommendations for presenting operation outcomes clearly."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Choose the correct status</strong>
            <p>
              Use success for completed operations, error for failures,
              warning for situations requiring attention, and info for
              neutral updates.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use HTTP statuses appropriately</strong>
            <p>
              Use 403, 404, and 500 for their corresponding access,
              missing-resource, and server-error states.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep descriptions helpful</strong>
            <p>
              Explain what happened and, when possible, what the user
              can do next.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide useful next actions</strong>
            <p>
              Use extra for relevant actions instead of leaving users
              uncertain about what to do next.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use custom icons carefully</strong>
            <p>
              Keep custom icons consistent with the selected status
              and its meaning.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
