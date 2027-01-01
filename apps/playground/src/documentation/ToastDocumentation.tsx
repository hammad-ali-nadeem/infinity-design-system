
import { useState } from "react";

import {
  Toast,
  type ToastVariant,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const toastProps: DocsProp[] = [
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional heading displayed in the toast.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Supporting message displayed below the title.",
  },
  {
    name: "variant",
    type: '"default" | "success" | "warning" | "danger" | "info"',
    defaultValue: '"default"',
    description: "Controls the visual and semantic notification style.",
  },
  {
    name: "duration",
    type: "number",
    defaultValue: "5000",
    description:
      "Time in milliseconds before automatic dismissal. Values less than or equal to zero disable the timer.",
  },
  {
    name: "dismissible",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether the dismiss button is displayed.",
  },
  {
    name: "onClose",
    type: "() => void",
    defaultValue: "undefined",
    description:
      "Called when the toast is dismissed or its automatic timer expires. Automatic dismissal requires this callback.",
  },
  {
    name: "action",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional action content displayed inside the toast.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description:
      "Custom icon replacing the default icon associated with the variant.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description:
      "Alternative message content displayed when description is not provided.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class names applied to the toast.",
  },
];

const variants: ToastVariant[] = [
  "default",
  "success",
  "warning",
  "danger",
  "info",
];

export default function ToastDocumentation() {
  const [visibleToast, setVisibleToast] = useState(true);
  const [durationToast, setDurationToast] = useState(false);
  const [customToast, setCustomToast] = useState(false);
  const [actionToast, setActionToast] = useState(false);

  return (
    <div className="infinity-documentation">
      <DocsPageHeader
        category="Feedback"
        title="Toast"
        description="Compact notification messages that provide brief feedback about application events, actions, and system status."
        metadata={[
          "Feedback",
          "Dismissible",
          "Auto-dismiss",
        ]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Toast notifications communicate short-lived feedback without interrupting the user's current workflow."
      >
        <DocsPreview title="Basic toast">
          <div className="infinity-doc-toast-stack">
            <Toast
              title="Changes saved"
              description="Your changes have been saved successfully."
              variant="success"
              duration={0}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Toast } from "@infinity/ui";

<Toast
  title="Changes saved"
  description="Your changes have been saved successfully."
  variant="success"
  duration={0}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose a variant that communicates the meaning and importance of the notification."
      >
        <DocsPreview title="Available variants">
          <div className="infinity-doc-toast-stack">
            {variants.map((variant) => (
              <Toast
                key={variant}
                variant={variant}
                title={
                  variant.charAt(0).toUpperCase() +
                  variant.slice(1)
                }
                description={`This is a ${variant} notification.`}
                duration={0}
              />
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<Toast
  variant="default"
  title="Notification"
  description="A general notification."
  duration={0}
/>

<Toast
  variant="success"
  title="Success"
  description="The operation completed successfully."
  duration={0}
/>

<Toast
  variant="warning"
  title="Warning"
  description="Please review this information."
  duration={0}
/>

<Toast
  variant="danger"
  title="Error"
  description="Something went wrong."
  duration={0}
/>

<Toast
  variant="info"
  title="Information"
  description="Here is some useful information."
  duration={0}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Title and description"
        description="Use a short title to identify the event and a description to provide additional context."
      >
        <DocsPreview title="Content hierarchy">
          <div className="infinity-doc-toast-stack">
            <Toast
              variant="info"
              title="New update available"
              description="A new version is ready. Refresh the page to get the latest improvements."
              duration={0}
            />

            <Toast
              variant="success"
              title="Profile updated"
              duration={0}
            />

            <Toast
              variant="default"
              description="Your session is still active."
              duration={0}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Content examples"
          code={`<Toast
  title="Profile updated"
  description="Your profile information has been updated."
  duration={0}
/>

<Toast
  description="Your session is still active."
  duration={0}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Children as message content"
        description="Use children as an alternative to the description prop. The description takes precedence when both are provided."
      >
        <DocsPreview title="Children content">
          <div className="infinity-doc-toast-stack">
            <Toast
              variant="info"
              title="Session information"
              duration={0}
            >
              Your session will remain active while you work.
            </Toast>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Using children"
          code={`<Toast
  variant="info"
  title="Session information"
  duration={0}
>
  Your session will remain active while you work.
</Toast>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom icons"
        description="Replace the default variant icon with your own React content."
      >
        <DocsPreview title="Custom icon">
          <div className="infinity-doc-toast-stack">
            <Toast
              variant="success"
              title="Payment received"
              description="Your payment was processed successfully."
              icon={<span className="infinity-doc-toast-custom-icon">★</span>}
              duration={0}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom icon example"
          code={`<Toast
  variant="success"
  title="Payment received"
  description="Your payment was processed successfully."
  icon={<span>★</span>}
  duration={0}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Dismissible toast"
        description="Toasts are dismissible by default. Set dismissible to false to hide the close button."
      >
        <DocsPreview title="Dismissible example">
          <div className="infinity-doc-toast-stack">
            {visibleToast ? (
              <Toast
                variant="info"
                title="New message"
                description="You have received a new message."
                duration={0}
                onClose={() => setVisibleToast(false)}
              />
            ) : (
              <p className="infinity-doc-empty-state">
                Toast dismissed.
              </p>
            )}
          </div>

          <button
            type="button"
            className="infinity-doc-demo-button"
            onClick={() => setVisibleToast(true)}
          >
            Show toast again
          </button>
        </DocsPreview>

        <DocsCodeBlock
          title="Dismissible example"
          code={`<Toast
  title="New message"
  description="You have received a new message."
  dismissible
  duration={0}
  onClose={() => console.log("Toast closed")}
/>`}
        />

        <DocsPreview title="Non-dismissible example">
          <div className="infinity-doc-toast-stack">
            <Toast
              variant="warning"
              title="Important notice"
              description="This toast does not display a close button."
              dismissible={false}
              duration={0}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disable dismissal button"
          code={`<Toast
  variant="warning"
  title="Important notice"
  description="This toast does not display a close button."
  dismissible={false}
  duration={0}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Automatic dismissal"
        description="Set a duration to automatically hide the toast. Automatic dismissal only runs when an onClose callback is supplied."
      >
        <DocsPreview title="Automatic dismissal">
          <div className="infinity-doc-toast-stack">
            {durationToast ? (
              <Toast
                variant="success"
                title="Temporary notification"
                description="This toast will disappear after three seconds."
                duration={3000}
                onClose={() => setDurationToast(false)}
              />
            ) : (
              <p className="infinity-doc-empty-state">
                {durationToast === false
                  ? "Click the button to show a temporary toast."
                  : ""}
              </p>
            )}
          </div>

          <button
            type="button"
            className="infinity-doc-demo-button"
            onClick={() => setDurationToast(true)}
          >
            Show 3-second toast
          </button>
        </DocsPreview>

        <DocsCodeBlock
          title="Automatic dismissal"
          code={`<Toast
  variant="success"
  title="Temporary notification"
  description="This toast disappears after three seconds."
  duration={3000}
  onClose={() => console.log("Toast expired")}
/>`}
        />

        <DocsPreview title="Persistent toast">
          <div className="infinity-doc-toast-stack">
            <Toast
              variant="info"
              title="Persistent notification"
              description="This toast does not automatically disappear."
              duration={0}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Disable automatic dismissal"
          code={`<Toast
  title="Persistent notification"
  description="This toast remains visible until dismissed."
  duration={0}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Action content"
        description="Provide custom action content such as a link or button."
      >
        <DocsPreview title="Toast with action">
          <div className="infinity-doc-toast-stack">
            {actionToast ? (
              <Toast
                variant="info"
                title="Item archived"
                description="The selected item has been archived."
                duration={0}
                action={
                  <button
                    type="button"
                    className="infinity-doc-toast-action"
                    onClick={() => setActionToast(false)}
                  >
                    Undo
                  </button>
                }
              />
            ) : (
              <p className="infinity-doc-empty-state">
                The toast action was triggered.
              </p>
            )}
          </div>

          <button
            type="button"
            className="infinity-doc-demo-button"
            onClick={() => setActionToast(true)}
          >
            Show action toast
          </button>
        </DocsPreview>

        <DocsCodeBlock
          title="Action example"
          code={`<Toast
  variant="info"
  title="Item archived"
  description="The selected item has been archived."
  duration={0}
  action={
    <button type="button" onClick={handleUndo}>
      Undo
    </button>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Custom styling"
        description="Use className to extend the default toast styling."
      >
        <DocsPreview title="Custom class">
          <div className="infinity-doc-toast-stack">
            <Toast
              title="Custom notification"
              description="This toast uses an additional CSS class."
              variant="default"
              className="infinity-doc-toast-custom"
              duration={0}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom class example"
          code={`<Toast
  title="Custom notification"
  description="This toast uses an additional CSS class."
  className="my-custom-toast"
  duration={0}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Props API"
        description="All supported Toast component properties."
      >
        <DocsPropsTable props={toastProps} />
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage guidelines"
        description="Recommended practices for clear and accessible toast notifications."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Keep messages concise</strong>
            <p>
              Communicate one event or result per toast.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose meaningful variants</strong>
            <p>
              Use success, warning, danger, and info according
              to the importance of the message.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide enough time</strong>
            <p>
              Avoid short durations for messages that users
              need time to read or act on.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use actions carefully</strong>
            <p>
              Keep actions relevant to the notification and
              easy to understand.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Preserve accessibility</strong>
            <p>
              The component uses status announcements for
              ordinary notifications and alert announcements
              for warning and danger variants.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
