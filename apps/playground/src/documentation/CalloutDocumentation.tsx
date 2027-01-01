
import { useState } from "react";

import {
  Callout,
  type CalloutVariant,
  type CalloutSize,
} from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, {
  type DocsProp,
} from "./components/DocsPropsTable";

const calloutProps: DocsProp[] = [
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional heading displayed in the callout.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description:
      "Supporting content. Takes precedence over children when both are provided.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description:
      "Custom icon replacing the default icon associated with the variant.",
  },
  {
    name: "variant",
    type: '"default" | "info" | "success" | "warning" | "danger"',
    defaultValue: '"default"',
    description: "Controls the visual style and semantic role.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the callout size.",
  },
  {
    name: "dismissible",
    type: "boolean",
    defaultValue: "false",
    description: "Displays a button for dismissing the callout.",
  },
  {
    name: "onDismiss",
    type: "() => void",
    defaultValue: "undefined",
    description: "Callback invoked when the callout is dismissed.",
  },
  {
    name: "actions",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional action content displayed inside the callout.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description:
      "Alternative supporting content displayed when description is not provided.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class names.",
  },
];

const variants: CalloutVariant[] = [
  "default",
  "info",
  "success",
  "warning",
  "danger",
];

const sizes: CalloutSize[] = ["sm", "md", "lg"];

export default function CalloutDocumentation() {
  const [visible, setVisible] = useState(true);
  const [actionMessage, setActionMessage] = useState("");

  return (
    <div className="infinity-documentation">
      <DocsPageHeader
        category="Feedback"
        title="Callout"
        description="Highlight important information, guidance, warnings, and contextual messages within application interfaces."
        metadata={[
          "Feedback",
          "Informational",
          "Dismissible",
        ]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Callouts provide visually distinct information that users should notice while interacting with a page."
      >
        <DocsPreview title="Basic callout">
          <div className="infinity-doc-callout-list">
            <Callout
              title="Getting started"
              description="Complete your profile to get the most out of your account."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Callout } from "@infinity/ui";

<Callout
  title="Getting started"
  description="Complete your profile to get the most out of your account."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose a variant to communicate the purpose and importance of the information."
      >
        <DocsPreview title="Available variants">
          <div className="infinity-doc-callout-list">
            {variants.map((variant) => (
              <Callout
                key={variant}
                variant={variant}
                title={
                  variant.charAt(0).toUpperCase() +
                  variant.slice(1)
                }
                description={`This is a ${variant} callout message.`}
              />
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<Callout
  variant="default"
  title="General information"
  description="This is a general callout."
/>

<Callout
  variant="info"
  title="Information"
  description="Here is some useful information."
/>

<Callout
  variant="success"
  title="Success"
  description="Your changes have been saved."
/>

<Callout
  variant="warning"
  title="Warning"
  description="Please review this information."
/>

<Callout
  variant="danger"
  title="Important"
  description="An issue requires your attention."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Sizes"
        description="Choose the appropriate callout size for your content and layout."
      >
        <DocsPreview title="Available sizes">
          <div className="infinity-doc-callout-list">
            {sizes.map((size) => (
              <Callout
                key={size}
                size={size}
                title={`${size.toUpperCase()} callout`}
                description={`This callout uses the ${size} size.`}
                variant="info"
              />
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size examples"
          code={`<Callout size="sm" title="Small callout" />

<Callout size="md" title="Medium callout" />

<Callout size="lg" title="Large callout" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Title and description"
        description="Use a concise title and supporting description to organize the information."
      >
        <DocsPreview title="Content hierarchy">
          <div className="infinity-doc-callout-list">
            <Callout
              variant="info"
              title="Scheduled maintenance"
              description="The application will be temporarily unavailable during the scheduled maintenance window."
            />

            <Callout
              variant="success"
              title="Changes saved"
            />

            <Callout
              variant="warning"
              description="Please review your account settings."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Content examples"
          code={`<Callout
  title="Scheduled maintenance"
  description="The application will be temporarily unavailable during maintenance."
/>

<Callout title="Changes saved" />

<Callout description="Please review your account settings." />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Children as content"
        description="Use children as an alternative to the description property. When both are supplied, description takes precedence."
      >
        <DocsPreview title="Children content">
          <div className="infinity-doc-callout-list">
            <Callout
              variant="info"
              title="Important information"
            >
              Your account settings can be updated at any time from the settings page.
            </Callout>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Using children"
          code={`<Callout
  variant="info"
  title="Important information"
>
  Your account settings can be updated at any time.
</Callout>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Custom icons"
        description="Replace the default variant icon with custom React content."
      >
        <DocsPreview title="Custom icon">
          <div className="infinity-doc-callout-list">
            <Callout
              variant="info"
              title="Premium feature"
              description="Upgrade your account to access additional features."
              icon={
                <span className="infinity-doc-callout-custom-icon">
                  ★
                </span>
              }
            />

            <Callout
              variant="success"
              title="Verified"
              description="Your account has been verified."
              icon={<span>✓</span>}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom icon example"
          code={`<Callout
  variant="info"
  title="Premium feature"
  description="Upgrade your account to access additional features."
  icon={<span>★</span>}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Dismissible callout"
        description="Enable dismissible to display a close button. The component manages its own visibility after dismissal."
      >
        <DocsPreview title="Dismissible example">
          <div className="infinity-doc-callout-list">
            {visible ? (
              <Callout
                variant="warning"
                title="Profile incomplete"
                description="Complete your profile to improve your account experience."
                dismissible
                onDismiss={() => setVisible(false)}
              />
            ) : (
              <p className="infinity-doc-empty-state">
                Callout dismissed.
              </p>
            )}
          </div>

          <button
            type="button"
            className="infinity-doc-demo-button"
            onClick={() => setVisible(true)}
          >
            Show callout again
          </button>
        </DocsPreview>

        <DocsCodeBlock
          title="Dismissible example"
          code={`<Callout
  variant="warning"
  title="Profile incomplete"
  description="Complete your profile to improve your account experience."
  dismissible
  onDismiss={() => console.log("Callout dismissed")}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Actions"
        description="Provide custom buttons, links, or other interactive elements through the actions property."
      >
        <DocsPreview title="Callout with actions">
          <div className="infinity-doc-callout-list">
            <Callout
              variant="info"
              title="New version available"
              description="A newer version of the application is available."
              actions={
                <div className="infinity-doc-callout-actions">
                  <button
                    type="button"
                    className="infinity-doc-demo-button"
                    onClick={() =>
                      setActionMessage("Update action selected.")
                    }
                  >
                    Update now
                  </button>

                  <button
                    type="button"
                    className="infinity-doc-callout-secondary-action"
                    onClick={() =>
                      setActionMessage("Update postponed.")
                    }
                  >
                    Later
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
          code={`<Callout
  variant="info"
  title="New version available"
  description="A newer version of the application is available."
  actions={
    <>
      <button type="button" onClick={handleUpdate}>
        Update now
      </button>
      <button type="button" onClick={handleLater}>
        Later
      </button>
    </>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Custom styling"
        description="Use className to extend the default callout appearance."
      >
        <DocsPreview title="Custom class">
          <div className="infinity-doc-callout-list">
            <Callout
              variant="info"
              title="Custom callout"
              description="This example includes an additional CSS class."
              className="infinity-doc-callout-custom"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom class example"
          code={`<Callout
  variant="info"
  title="Custom callout"
  description="This example includes an additional CSS class."
  className="my-custom-callout"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="Props API"
        description="All supported Callout component properties."
      >
        <DocsPropsTable props={calloutProps} />
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage guidelines"
        description="Recommended practices for clear and effective callouts."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Highlight relevant information</strong>
            <p>
              Use callouts for guidance, important notices, and
              contextual information.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose the right variant</strong>
            <p>
              Match the variant to the meaning and severity of
              the information.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep content concise</strong>
            <p>
              Avoid lengthy explanations that interrupt the
              reading experience.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use actions purposefully</strong>
            <p>
              Include only actions that are directly relevant
              to the callout.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use dismissal appropriately</strong>
            <p>
              Allow users to dismiss optional information, but
              avoid hiding critical messages without a reason.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
