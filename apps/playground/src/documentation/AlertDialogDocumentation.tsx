
import { useState } from "react";
import { AlertDialog } from "@infinity/ui";
import type { AlertDialogVariant } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const basicCode = `import { useState } from "react";
import { AlertDialog } from "@infinity/ui";

export function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Show dialog
      </button>

      <AlertDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Information"
        description="Your profile has been updated successfully."
      />
    </>
  );
}`;

const variantsCode = `import { useState } from "react";
import { AlertDialog } from "@infinity/ui";

export function Example() {
  const [open, setOpen] = useState(false);
  const [variant, setVariant] = useState("info");

  return (
    <>
      <button onClick={() => {
        setVariant("info");
        setOpen(true);
      }}>
        Information
      </button>

      <button onClick={() => {
        setVariant("success");
        setOpen(true);
      }}>
        Success
      </button>

      <button onClick={() => {
        setVariant("warning");
        setOpen(true);
      }}>
        Warning
      </button>

      <button onClick={() => {
        setVariant("danger");
        setOpen(true);
      }}>
        Danger
      </button>

      <AlertDialog
        open={open}
        onClose={() => setOpen(false)}
        title="Please confirm"
        description="Review this message before continuing."
        variant={variant}
      />
    </>
  );
}`;

const contentCode = `import { AlertDialog } from "@infinity/ui";

export function Example() {
  return (
    <AlertDialog
      open={true}
      onClose={() => {}}
      title="Payment successful"
      description="Your payment has been processed."
      icon={<span>✓</span>}
    >
      Your transaction is complete. You can safely continue.
    </AlertDialog>
  );
}`;

const actionCode = `import { AlertDialog } from "@infinity/ui";

export function Example() {
  return (
    <AlertDialog
      open={true}
      onClose={() => {}}
      title="Changes saved"
      description="Your changes have been saved."
      actionText="Continue"
      variant="success"
    />
  );
}`;

const disabledActionCode = `import { AlertDialog } from "@infinity/ui";

export function Example() {
  return (
    <AlertDialog
      open={true}
      onClose={() => {}}
      title="Action unavailable"
      description="The action is currently unavailable."
      actionText="Continue"
      actionDisabled
    />
  );
}`;

const dismissalCode = `import { AlertDialog } from "@infinity/ui";

export function Example() {
  const [open, setOpen] = useState(true);

  return (
    <AlertDialog
      open={open}
      onClose={() => setOpen(false)}
      title="Important notice"
      description="Use the action button to acknowledge this message."
      closeOnEscape={false}
      closeOnBackdrop={false}
      showCloseButton={false}
    />
  );
}`;

const props: DocsProp[] = [
  {
    name: "open",
    type: "boolean",
    defaultValue: "required",
    description: "Controls whether the dialog is visible.",
  },
  {
    name: "onClose",
    type: "() => void",
    defaultValue: "required",
    description: "Called when the dialog requests to close, including when its action button is clicked.",
  },
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "required",
    description: "Dialog title content.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional description passed to the underlying Modal.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional body content displayed inside the dialog.",
  },
  {
    name: "icon",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional decorative icon displayed with the dialog body.",
  },
  {
    name: "actionText",
    type: "string",
    defaultValue: '"OK"',
    description: "Label displayed on the primary action button.",
  },
  {
    name: "variant",
    type: '"info" | "success" | "warning" | "danger"',
    defaultValue: '"info"',
    description: "Sets the dialog content variant and action button style. Danger uses the destructive button variant.",
  },
  {
    name: "actionDisabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the action button and prevents it from calling onClose.",
  },
  {
    name: "size",
    type: "ModalSize",
    defaultValue: '"sm"',
    description: "Controls the underlying Modal size.",
  },
  {
    name: "closeOnEscape",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether Escape can close the dialog.",
  },
  {
    name: "closeOnBackdrop",
    type: "boolean",
    defaultValue: "false",
    description: "Controls whether clicking the backdrop can close the dialog.",
  },
  {
    name: "showCloseButton",
    type: "boolean",
    defaultValue: "false",
    description: "Controls visibility of the Modal close button.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: "undefined",
    description: "Accessible label passed to the underlying Modal.",
  },
];

export default function AlertDialogDocumentation() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [variantOpen, setVariantOpen] = useState(false);
  const [selectedVariant, setSelectedVariant] =
    useState<AlertDialogVariant>("info");
  const [contentOpen, setContentOpen] = useState(false);
  const [actionOpen, setActionOpen] = useState(false);
  const [disabledOpen, setDisabledOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const openVariant = (variant: AlertDialogVariant) => {
    setSelectedVariant(variant);
    setVariantOpen(true);
  };

  return (
    <div className="infinity-component-documentation">
      <DocsPageHeader
        category="Feedback"
        title="Alert Dialog"
        description="A modal feedback component for displaying important messages and requiring user acknowledgement through a primary action."
        metadata={["4 variants", "Modal based", "Action button", "Accessible dialog"]}
      />

      <DocsSection
        number="01"
        title="Basic usage"
        description="Use AlertDialog to display an important message in a modal dialog. The parent component controls its visibility."
      >
        <DocsPreview title="Basic alert dialog">
          <div className="infinity-doc-example">
            <button type="button" onClick={() => setBasicOpen(true)}>
              Show dialog
            </button>

            <AlertDialog
              open={basicOpen}
              onClose={() => setBasicOpen(false)}
              title="Information"
              description="Your profile has been updated successfully."
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Basic example" code={basicCode} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose a variant based on the type of feedback being communicated."
      >
        <DocsPreview title="Alert dialog variants">
          <div className="infinity-doc-example infinity-doc-stack">
            <div className="infinity-doc-example-actions">
              <button type="button" onClick={() => openVariant("info")}>
                Information
              </button>
              <button type="button" onClick={() => openVariant("success")}>
                Success
              </button>
              <button type="button" onClick={() => openVariant("warning")}>
                Warning
              </button>
              <button type="button" onClick={() => openVariant("danger")}>
                Danger
              </button>
            </div>

            <AlertDialog
              open={variantOpen}
              onClose={() => setVariantOpen(false)}
              title={`${selectedVariant[0].toUpperCase()}${selectedVariant.slice(1)} dialog`}
              description="This dialog demonstrates the selected feedback variant."
              variant={selectedVariant}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Variant examples" code={variantsCode} />
        <div className="infinity-doc-api-note">
          The danger variant uses the destructive Button variant. The other
          variants use the primary Button variant. The selected variant is
          also passed to the dialog content through its data-variant attribute.
        </div>
      </DocsSection>

      <DocsSection
        number="03"
        title="Custom icon and content"
        description="Provide an icon and custom body content to communicate more detailed feedback."
      >
        <DocsPreview title="Dialog with icon and body">
          <div className="infinity-doc-example">
            <button type="button" onClick={() => setContentOpen(true)}>
              Show payment confirmation
            </button>

            <AlertDialog
              open={contentOpen}
              onClose={() => setContentOpen(false)}
              title="Payment successful"
              description="Your payment has been processed."
              variant="success"
              icon={<span>✓</span>}
            >
              Your transaction is complete. You can safely continue.
            </AlertDialog>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Custom content example" code={contentCode} />
        <div className="infinity-doc-api-note">
          The custom content container is rendered when either icon or
          children is supplied. The icon is marked as decorative with
          aria-hidden="true".
        </div>
      </DocsSection>

      <DocsSection
        number="04"
        title="Action button"
        description="Customize the label of the dialog's primary action button."
      >
        <DocsPreview title="Custom action label">
          <div className="infinity-doc-example">
            <button type="button" onClick={() => setActionOpen(true)}>
              Show dialog
            </button>

            <AlertDialog
              open={actionOpen}
              onClose={() => setActionOpen(false)}
              title="Changes saved"
              description="Your changes have been saved successfully."
              actionText="Continue"
              variant="success"
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Custom action example" code={actionCode} />
        <div className="infinity-doc-api-note">
          Clicking the action button calls onClose. The component does not
          expose a separate action callback.
        </div>
      </DocsSection>

      <DocsSection
        number="05"
        title="Disabled action"
        description="Use actionDisabled when the primary action should not currently be available."
      >
        <DocsPreview title="Disabled action button">
          <div className="infinity-doc-example">
            <button type="button" onClick={() => setDisabledOpen(true)}>
              Show disabled action
            </button>

            <AlertDialog
              open={disabledOpen}
              onClose={() => setDisabledOpen(false)}
              title="Action unavailable"
              description="The action is currently unavailable."
              actionText="Continue"
              actionDisabled
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Disabled action example" code={disabledActionCode} />
        <div className="infinity-doc-api-note">
          actionDisabled disables only the primary action button. Other
          available closing mechanisms, such as Escape or the close button,
          remain governed by their respective props.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Dialog dismissal settings"
        description="Configure whether users can close the dialog using Escape, the backdrop, or the Modal close button."
      >
        <DocsPreview title="Controlled dismissal">
          <div className="infinity-doc-example">
            <button type="button" onClick={() => setSettingsOpen(true)}>
              Show important notice
            </button>

            <AlertDialog
              open={settingsOpen}
              onClose={() => setSettingsOpen(false)}
              title="Important notice"
              description="Use the action button to acknowledge this message."
              closeOnEscape={false}
              closeOnBackdrop={false}
              showCloseButton={false}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Dismissal settings" code={dismissalCode} />
        <div className="infinity-doc-api-note">
          In this example, the action button is the available way to close
          the dialog. The dialog still requires the parent to update open
          when onClose is called.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Dialog size"
        description="The size prop is forwarded to the underlying Modal, allowing the dialog to use the Modal component's available size options."
      >
        <DocsPreview title="Small dialog">
          <div className="infinity-doc-example">
            <button type="button" onClick={() => setBasicOpen(true)}>
              Open small dialog
            </button>

            <AlertDialog
              open={basicOpen}
              onClose={() => setBasicOpen(false)}
              title="Small alert dialog"
              description="The default AlertDialog size is sm."
              size="sm"
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Size example"
          code={`<AlertDialog
  open={open}
  onClose={handleClose}
  title="Small alert dialog"
  description="The default AlertDialog size is sm."
  size="sm"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Accessibility"
        description="AlertDialog inherits its modal accessibility behavior from the underlying Modal component."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Meaningful title</strong>
            <p>
              Provide a clear title that explains the purpose of the dialog.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Accessible label</strong>
            <p>
              Use ariaLabel when an additional accessible dialog label is
              needed. It is passed directly to Modal.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keyboard dismissal</strong>
            <p>
              Escape dismissal is enabled by default and can be disabled
              through closeOnEscape.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Clear action text</strong>
            <p>
              Use an action label that describes what acknowledgement or
              next step the user is taking.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="API reference"
        description="Properties supported by the AlertDialog component."
      >
        <DocsPropsTable props={props} />
        <div className="infinity-doc-api-note">
          AlertDialog uses the Modal component internally and forwards the
          relevant modal settings through its props. It does not expose
          arbitrary Modal props directly.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Usage guidelines"
        description="Recommendations for using alert dialogs effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use for important messages</strong>
            <p>
              Reserve dialogs for messages that deserve focused user
              attention rather than routine inline feedback.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keep the message focused</strong>
            <p>
              Use a concise title and description. Put additional details
              in children when needed.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Choose the right variant</strong>
            <p>
              Use info, success, warning, or danger to communicate the
              nature of the message clearly.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Make the action understandable</strong>
            <p>
              Use actionText to describe what happens when the user
              acknowledges the dialog.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Configure dismissal deliberately</strong>
            <p>
              Consider whether the user should be able to dismiss the
              dialog using Escape or by clicking outside it.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
