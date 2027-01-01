
import { useState } from "react";

import {
  Notification,
  type NotificationVariant,
  type NotificationSize,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const notificationProps: DocsProp[] = [
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "Required",
    description: "The primary notification heading.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional supporting notification content.",
  },
  {
    name: "timestamp",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional time or date information.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Custom icon displayed when an avatar is not provided.",
  },
  {
    name: "avatar",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Custom avatar content. Takes precedence over icon.",
  },
  {
    name: "variant",
    type: '"default" | "success" | "warning" | "danger" | "info"',
    defaultValue: '"default"',
    description: "Visual notification style.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the notification size.",
  },
  {
    name: "unread",
    type: "boolean",
    defaultValue: "false",
    description: "Displays an unread indicator.",
  },
  {
    name: "dismissible",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the dismiss button.",
  },
  {
    name: "onDismiss",
    type: "() => void",
    defaultValue: "undefined",
    description: "Callback invoked when the dismiss button is clicked.",
  },
  {
    name: "actions",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional action content displayed within the notification.",
  },
  {
    name: "onClick",
    type: "() => void",
    defaultValue: "undefined",
    description: "Makes the notification interactive and handles activation.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class names.",
  },
];

const variants: NotificationVariant[] = [
  "default",
  "success",
  "warning",
  "danger",
  "info",
];

const sizes: NotificationSize[] = ["sm", "md", "lg"];

export default function NotificationDocumentation() {
  const [unread, setUnread] = useState(true);
  const [dismissed, setDismissed] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [actionMessage, setActionMessage] = useState("");

  return (
    <div className="infinity-documentation">
      <DocsPageHeader
        category="Feedback"
        title="Notification"
        description="Display contextual messages, activity updates, and important information with support for unread indicators, timestamps, avatars, and actions."
        metadata={[
          "Feedback",
          "Interactive",
          "Unread state",
        ]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="A notification presents an event or update with a clear heading and optional supporting information."
      >
        <DocsPreview title="Basic notification">
          <div className="infinity-doc-notification-list">
            <Notification
              title="New team member"
              description="Sarah joined the product design team."
              timestamp="2 minutes ago"
            />

            <Notification
              title="Project updated"
              description="The project description has been updated."
              timestamp="Yesterday"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Notification } from "@infinity/ui";

<Notification
  title="New team member"
  description="Sarah joined the product design team."
  timestamp="2 minutes ago"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Use variants to communicate the type and importance of a notification."
      >
        <DocsPreview title="Available variants">
          <div className="infinity-doc-notification-list">
            {variants.map((variant) => (
              <Notification
                key={variant}
                variant={variant}
                title={
                  variant.charAt(0).toUpperCase() +
                  variant.slice(1)
                }
                description={`This is a ${variant} notification.`}
                timestamp="Just now"
              />
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<Notification variant="default" title="General update" />

<Notification variant="success" title="Operation completed" />

<Notification variant="warning" title="Attention required" />

<Notification variant="danger" title="Operation failed" />

<Notification variant="info" title="New information" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Sizes"
        description="Choose a size according to the available space and information density."
      >
        <DocsPreview title="Notification sizes">
          <div className="infinity-doc-notification-list">
            {sizes.map((size) => (
              <Notification
                key={size}
                size={size}
                title={`${size.toUpperCase()} notification`}
                description={`This notification uses the ${size} size.`}
                timestamp="Just now"
              />
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size examples"
          code={`<Notification size="sm" title="Small notification" />

<Notification size="md" title="Medium notification" />

<Notification size="lg" title="Large notification" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Unread state"
        description="Use the unread property to display a visual indicator for notifications that have not yet been read."
      >
        <DocsPreview title="Unread notifications">
          <div className="infinity-doc-notification-list">
            <Notification
              title="New comment"
              description="Alex commented on your project."
              timestamp="1 minute ago"
              unread
            />

            <Notification
              title="Weekly report"
              description="Your weekly report is ready."
              timestamp="Yesterday"
              unread={false}
            />
          </div>
        </DocsPreview>

        <DocsPreview title="Interactive unread example">
          <div className="infinity-doc-notification-list">
            <Notification
              title="New message"
              description="You have received a new message."
              timestamp="Just now"
              unread={unread}
            />
          </div>

          <button
            type="button"
            className="infinity-doc-demo-button"
            onClick={() => setUnread((current) => !current)}
          >
            {unread ? "Mark as read" : "Mark as unread"}
          </button>
        </DocsPreview>

        <DocsCodeBlock
          title="Unread example"
          code={`<Notification
  title="New message"
  description="You have received a new message."
  timestamp="Just now"
  unread
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Icons and avatars"
        description="Provide an icon or avatar to visually identify the notification source."
      >
        <DocsPreview title="Custom icons and avatars">
          <div className="infinity-doc-notification-list">
            <Notification
              variant="info"
              title="System update"
              description="A new system update is available."
              icon={<span>⚙</span>}
              timestamp="5 minutes ago"
            />

            <Notification
              title="Message from Sarah"
              description="Can we review the latest design?"
              avatar={
                <div className="infinity-doc-notification-avatar">
                  S
                </div>
              }
              timestamp="10 minutes ago"
            />

            <Notification
              title="New activity"
              description="Your task has been assigned."
              icon={<span>✓</span>}
              timestamp="Today"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Icon example"
          code={`<Notification
  title="System update"
  description="A new system update is available."
  icon={<span>⚙</span>}
  timestamp="5 minutes ago"
/>`}
        />

        <DocsCodeBlock
          title="Avatar example"
          code={`<Notification
  title="Message from Sarah"
  description="Can we review the latest design?"
  avatar={<img src="/avatar.png" alt="Sarah" />}
  timestamp="10 minutes ago"
/>`}
        />

        <div className="infinity-doc-api-note">
          When both avatar and icon are provided, avatar takes
          precedence.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Dismissible notification"
        description="Enable dismissible to display a close button and use onDismiss to handle dismissal."
      >
        <DocsPreview title="Dismissible example">
          <div className="infinity-doc-notification-list">
            {!dismissed ? (
              <Notification
                title="New activity"
                description="Your project settings were updated."
                timestamp="Just now"
                dismissible
                onDismiss={() => setDismissed(true)}
              />
            ) : (
              <p className="infinity-doc-empty-state">
                Notification dismissed.
              </p>
            )}
          </div>

          <button
            type="button"
            className="infinity-doc-demo-button"
            onClick={() => setDismissed(false)}
          >
            Show notification again
          </button>
        </DocsPreview>

        <DocsCodeBlock
          title="Dismissible example"
          code={`<Notification
  title="New activity"
  description="Your project settings were updated."
  dismissible
  onDismiss={() => console.log("Notification dismissed")}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Action content"
        description="Provide custom action elements such as buttons or links."
      >
        <DocsPreview title="Notification with actions">
          <div className="infinity-doc-notification-list">
            <Notification
              title="Invitation received"
              description="You have been invited to join a workspace."
              timestamp="Just now"
              actions={
                <div className="infinity-doc-notification-actions">
                  <button
                    type="button"
                    className="infinity-doc-demo-button"
                    onClick={() => setActionMessage("Invitation accepted.")}
                  >
                    Accept
                  </button>

                  <button
                    type="button"
                    className="infinity-doc-demo-button"
                    onClick={() => setActionMessage("Invitation declined.")}
                  >
                    Decline
                  </button>
                </div>
              }
            />
          </div>

          {actionMessage && (
            <p className="infinity-doc-empty-state">
              {actionMessage}
            </p>
          )}
        </DocsPreview>

        <DocsCodeBlock
          title="Actions example"
          code={`<Notification
  title="Invitation received"
  description="You have been invited to join a workspace."
  actions={
    <>
      <button type="button" onClick={handleAccept}>
        Accept
      </button>
      <button type="button" onClick={handleDecline}>
        Decline
      </button>
    </>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Clickable notification"
        description="Provide onClick to make the notification interactive. It supports mouse clicks, Enter, and Space keyboard activation."
      >
        <DocsPreview title="Interactive notification">
          <div className="infinity-doc-notification-list">
            <Notification
              title="Order status changed"
              description="Order #1048 has been shipped."
              timestamp="3 minutes ago"
              variant="success"
              onClick={() => setClicked(true)}
            />
          </div>

          <p className="infinity-doc-empty-state">
            {clicked
              ? "Notification activated."
              : "Click the notification or focus it and press Enter or Space."}
          </p>
        </DocsPreview>

        <DocsCodeBlock
          title="Clickable example"
          code={`<Notification
  title="Order status changed"
  description="Order #1048 has been shipped."
  onClick={() => navigate("/orders/1048")}
/>`}
        />

        <div className="infinity-doc-api-note">
          When actions are provided, clicks inside the actions area
          do not trigger the notification's onClick callback.
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Props API"
        description="All supported Notification component properties."
      >
        <DocsPropsTable props={notificationProps} />
      </DocsSection>

      <DocsSection
        number="10"
        title="Usage guidelines"
        description="Recommended practices for clear, useful, and accessible notifications."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use descriptive titles</strong>
            <p>
              Make the notification's purpose clear at a glance.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep descriptions concise</strong>
            <p>
              Provide only the information needed to understand
              the event.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Make unread states meaningful</strong>
            <p>
              Use unread indicators consistently to distinguish
              new activity from previously viewed notifications.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use actions purposefully</strong>
            <p>
              Keep actions relevant to the notification and avoid
              unnecessary controls.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Support keyboard interaction</strong>
            <p>
              Interactive notifications can be activated using
              Enter or Space.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
