
import { useState } from "react";
import { Alert } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicCode = `import { Alert } from "@infinity/ui";

export function Example() {
  return (
    <Alert title="Information">
      Your profile information has been updated.
    </Alert>
  );
}`;

const variantsCode = `import { Alert } from "@infinity/ui";

export function Example() {
  return (
    <>
      <Alert variant="info" title="Information">
        Here is some helpful information.
      </Alert>

      <Alert variant="success" title="Success">
        Your changes have been saved.
      </Alert>

      <Alert variant="warning" title="Warning">
        Please review your information.
      </Alert>

      <Alert variant="danger" title="Error">
        Something went wrong.
      </Alert>
    </>
  );
}`;

const sizesCode = `import { Alert } from "@infinity/ui";

export function Example() {
  return (
    <>
      <Alert size="sm" title="Small alert">
        Compact alert message.
      </Alert>

      <Alert size="md" title="Medium alert">
        Standard alert message.
      </Alert>

      <Alert size="lg" title="Large alert">
        Larger alert message.
      </Alert>
    </>
  );
}`;

const iconCode = `import { Alert } from "@infinity/ui";

export function Example() {
  return (
    <Alert
      variant="success"
      title="Payment completed"
      icon={<span>✓</span>}
    >
      Your payment was successfully processed.
    </Alert>
  );
}`;

const actionCode = `import { Alert } from "@infinity/ui";

export function Example() {
  return (
    <Alert
      variant="warning"
      title="Update available"
      action={
        <button type="button" onClick={() => console.log("Updating...")}>
          Update now
        </button>
      }
    >
      A new version is available.
    </Alert>
  );
}`;

const dismissibleCode = `import { Alert } from "@infinity/ui";

export function Example() {
  return (
    <Alert
      variant="info"
      title="Welcome"
      dismissible
    >
      You can dismiss this message.
    </Alert>
  );
}`;

const controlledCode = `import { useState } from "react";
import { Alert } from "@infinity/ui";

export function Example() {
  const [open, setOpen] = useState(true);

  return (
    <>
      <Alert
        variant="success"
        title="Changes saved"
        open={open}
        dismissible
        onOpenChange={setOpen}
      >
        Your changes have been saved successfully.
      </Alert>

      {!open && (
        <button type="button" onClick={() => setOpen(true)}>
          Show alert again
        </button>
      )}
    </>
  );
}`;

const props: DocsProp[] = [
  {
    name: "variant",
    type: '"info" | "success" | "warning" | "danger"',
    defaultValue: '"info"',
    description: "Sets the visual and semantic alert variant.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the alert size.",
  },
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional alert heading or title content.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Main alert description or message content.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional custom icon displayed alongside the alert content.",
  },
  {
    name: "action",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional action content displayed below the alert message.",
  },
  {
    name: "dismissible",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a dismiss button that requests the alert to close.",
  },
  {
    name: "open",
    type: "boolean",
    defaultValue: "undefined",
    description: "Controls alert visibility. When provided, the component is controlled.",
  },
  {
    name: "defaultOpen",
    type: "boolean",
    defaultValue: "true",
    description: "Initial visibility for uncontrolled usage.",
  },
  {
    name: "onOpenChange",
    type: "(open: boolean) => void",
    defaultValue: "undefined",
    description: "Called when the dismiss button requests a visibility change.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the root element.",
  },
];

export default function AlertDocumentation() {
  const [controlledOpen, setControlledOpen] = useState(true);

  return (
    <div className="infinity-component-documentation">
      <DocsPageHeader
        category="Feedback"
        title="Alert"
        description="A feedback component for displaying important information, success messages, warnings, and errors."
        metadata={["4 variants", "3 sizes", "Dismissible", "Accessible status"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Use Alert to communicate important information or feedback to users."
      >
        <DocsPreview title="Basic alert">
          <div className="infinity-doc-example">
            <Alert title="Information">
              Your profile information has been updated.
            </Alert>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Basic example" code={basicCode} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose a variant according to the type and importance of the message."
      >
        <DocsPreview title="Alert variants">
          <div className="infinity-doc-example infinity-doc-stack">
            <Alert variant="info" title="Information">
              Here is some helpful information.
            </Alert>
            <Alert variant="success" title="Success">
              Your changes have been saved.
            </Alert>
            <Alert variant="warning" title="Warning">
              Please review your information.
            </Alert>
            <Alert variant="danger" title="Error">
              Something went wrong.
            </Alert>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Variant examples" code={variantsCode} />
      </DocsSection>

      <DocsSection
        number="03"
        title="Sizes"
        description="Use the available sizes to suit different interface contexts."
      >
        <DocsPreview title="Alert sizes">
          <div className="infinity-doc-example infinity-doc-stack">
            <Alert size="sm" title="Small alert">
              Compact alert message.
            </Alert>
            <Alert size="md" title="Medium alert">
              Standard alert message.
            </Alert>
            <Alert size="lg" title="Large alert">
              Larger alert message.
            </Alert>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Size examples" code={sizesCode} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Custom icon"
        description="Pass any React node to the icon prop to display a custom icon."
      >
        <DocsPreview title="Alert with icon">
          <div className="infinity-doc-example">
            <Alert
              variant="success"
              title="Payment completed"
              icon={<span>✓</span>}
            >
              Your payment was successfully processed.
            </Alert>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Custom icon example" code={iconCode} />
        <div className="infinity-doc-api-note">
          The supplied icon is rendered as decorative content and receives
          aria-hidden="true". The alert's title and message provide its
          accessible information.
        </div>
      </DocsSection>

      <DocsSection
        number="05"
        title="Action content"
        description="Use the action prop to provide additional interactive or informational content."
      >
        <DocsPreview title="Alert with action">
          <div className="infinity-doc-example">
            <Alert
              variant="warning"
              title="Update available"
              action={
                <button
                  type="button"
                  onClick={() => window.alert("Update action clicked")}
                >
                  Update now
                </button>
              }
            >
              A new version is available.
            </Alert>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Action example" code={actionCode} />
        <div className="infinity-doc-api-note">
          The action prop accepts ReactNode. The Alert component does not
          define the action's behavior or styling; those are provided by
          the content passed into it.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Dismissible alert"
        description="Set dismissible to display a close button. The alert starts visible by default."
      >
        <DocsPreview title="Dismissible example">
          <div className="infinity-doc-example">
            <Alert
              variant="info"
              title="Welcome"
              dismissible
              defaultOpen
            >
              You can dismiss this message using the close button.
            </Alert>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Dismissible example" code={dismissibleCode} />
      </DocsSection>

      <DocsSection
        number="07"
        title="Controlled visibility"
        description="Use open and onOpenChange when the parent component needs to manage alert visibility."
      >
        <DocsPreview title="Controlled alert">
          <div className="infinity-doc-example infinity-doc-stack">
            {controlledOpen ? (
              <Alert
                variant="success"
                title="Changes saved"
                open={controlledOpen}
                dismissible
                onOpenChange={setControlledOpen}
              >
                Your changes have been saved successfully.
              </Alert>
            ) : (
              <p>The alert is currently hidden.</p>
            )}

            <button
              type="button"
              onClick={() => setControlledOpen(true)}
            >
              Show alert again
            </button>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Controlled example" code={controlledCode} />
        <div className="infinity-doc-api-note">
          When open is provided, the Alert is controlled. Dismissing it calls
          onOpenChange(false), but the parent must update open to false to
          hide it. The parent can set open to true again to display it.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Initially hidden"
        description="Use defaultOpen to configure the initial visibility of an uncontrolled alert."
      >
        <DocsPreview title="Hidden by default">
          <div className="infinity-doc-example">
            <Alert
              variant="info"
              title="This alert is hidden"
              defaultOpen={false}
            >
              This content is not rendered while the alert is closed.
            </Alert>
            <p>
              The alert above is not visible because defaultOpen is false.
            </p>
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Initially hidden example"
          code={`<Alert
  variant="info"
  title="This alert is hidden"
  defaultOpen={false}
>
  This content is not rendered while the alert is closed.
</Alert>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Accessibility"
        description="Alert variants use different live-region semantics to communicate feedback to assistive technologies."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Information, success, and warning</strong>
            <p>
              These variants use role="status" and aria-live="polite".
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Danger</strong>
            <p>
              The danger variant uses role="alert" and aria-live="assertive"
              to announce important messages with higher urgency.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Dismiss button</strong>
            <p>
              The dismiss button has the accessible label "Dismiss alert".
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Decorative icons</strong>
            <p>
              Icons are hidden from assistive technologies so they do not
              interfere with the message announcement.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="API reference"
        description="Properties supported by the Alert component."
      >
        <DocsPropsTable props={props} />
        <div className="infinity-doc-api-note">
          Alert also accepts standard HTML div attributes, including id,
          role-related attributes, data attributes, and other supported
          HTMLAttributes. The native title attribute is omitted because
          title is used for the alert heading.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage guidelines"
        description="Recommendations for presenting feedback clearly and consistently."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Choose the appropriate variant</strong>
            <p>
              Use info for general information, success for completed
              operations, warning for caution, and danger for errors.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keep messages concise</strong>
            <p>
              Explain what happened and, where appropriate, what the user
              should do next.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use dismissible alerts thoughtfully</strong>
            <p>
              Allow users to dismiss messages that do not need to remain
              visible. Avoid making important unresolved errors easy to miss.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Provide meaningful actions</strong>
            <p>
              When an alert needs user action, provide a clear action label
              and implement its behavior in the supplied action content.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use danger for urgent messages</strong>
            <p>
              Reserve the danger variant for important errors that warrant
              assertive announcement by assistive technologies.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
