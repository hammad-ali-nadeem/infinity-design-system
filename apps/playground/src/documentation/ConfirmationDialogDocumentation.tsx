
import { useState } from "react";
import { ConfirmationDialog } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const confirmationDialogProps: DocsProp[] = [
  {
    name: "open",
    type: "boolean",
    defaultValue: "required",
    description: "Controls whether the confirmation dialog is visible.",
  },
  {
    name: "onConfirm",
    type: "() => void",
    defaultValue: "required",
    description: "Called when the user activates the confirmation action.",
  },
  {
    name: "onCancel",
    type: "() => void",
    defaultValue: "required",
    description: "Called when the user cancels or dismisses the dialog.",
  },
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "required",
    description: "The dialog heading.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional description displayed below the title.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional additional content displayed in the dialog body.",
  },
  {
    name: "confirmText",
    type: "string",
    defaultValue: '"Confirm"',
    description: "Label displayed on the confirmation button.",
  },
  {
    name: "cancelText",
    type: "string",
    defaultValue: '"Cancel"',
    description: "Label displayed on the cancel button.",
  },
  {
    name: "confirmVariant",
    type: '"primary" | "destructive"',
    defaultValue: '"primary"',
    description: "Visual variant of the confirmation button.",
  },
  {
    name: "confirmLoading",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the confirmation button loading state and disables the cancel button.",
  },
  {
    name: "confirmDisabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables the confirmation button and prevents onConfirm from running.",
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
    description: "Allows Escape to dismiss the dialog.",
  },
  {
    name: "closeOnBackdrop",
    type: "boolean",
    defaultValue: "false",
    description: "Allows clicking the backdrop to dismiss the dialog.",
  },
  {
    name: "showCloseButton",
    type: "boolean",
    defaultValue: "false",
    description: "Controls visibility of the Modal header close button.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: "undefined",
    description: "Accessible name passed to the underlying Modal when no title is available.",
  },
];

function ConfirmationDialogDocumentation() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [loadingOpen, setLoadingOpen] = useState(false);
  const [disabledOpen, setDisabledOpen] = useState(false);
  const [backdropOpen, setBackdropOpen] = useState(false);
  const [largeOpen, setLargeOpen] = useState(false);
  const [lastAction, setLastAction] = useState("");

  const handleBasicConfirm = () => {
    setLastAction("The confirmation action was selected.");
    setBasicOpen(false);
  };

  const handleDeleteConfirm = () => {
    setLastAction("The destructive confirmation action was selected.");
    setDeleteOpen(false);
  };

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Feedback"
        title="Confirmation Dialog"
        description="A focused dialog that asks users to confirm or cancel an important action before it proceeds."
        metadata={["Modal-based", "Interactive", "Action confirmation"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Use a confirmation dialog when an action should require an explicit user decision."
      >
        <DocsPreview
          title="Basic confirmation"
          description="A simple confirmation dialog with default action labels."
        >
          <div className="infinity-doc-confirmation-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setBasicOpen(true)}
            >
              Open confirmation
            </button>
          </div>

          <ConfirmationDialog
            open={basicOpen}
            onCancel={() => setBasicOpen(false)}
            onConfirm={handleBasicConfirm}
            title="Confirm action"
            description="Are you sure you want to continue with this action?"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { useState } from "react";
import { ConfirmationDialog } from "@infinity/ui";

function Example() {
  const [open, setOpen] = useState(false);

  const handleConfirm = () => {
    // Perform the confirmed action.
    setOpen(false);
  };

  return (
    <>
      <button onClick={() => setOpen(true)}>
        Open confirmation
      </button>

      <ConfirmationDialog
        open={open}
        onCancel={() => setOpen(false)}
        onConfirm={handleConfirm}
        title="Confirm action"
        description="Are you sure you want to continue?"
      />
    </>
  );
}`}
        />

        {lastAction && (
          <div className="infinity-doc-api-note">
            {lastAction}
          </div>
        )}
      </DocsSection>

      <DocsSection
        number="02"
        title="Destructive confirmation"
        description="Use the destructive variant for actions that delete, remove, or permanently change data."
      >
        <DocsPreview
          title="Delete confirmation"
          description="The destructive variant visually distinguishes the confirmation action."
        >
          <div className="infinity-doc-confirmation-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setDeleteOpen(true)}
            >
              Delete project
            </button>
          </div>

          <ConfirmationDialog
            open={deleteOpen}
            onCancel={() => setDeleteOpen(false)}
            onConfirm={handleDeleteConfirm}
            title="Delete project?"
            description="This action cannot be undone. The project and its associated data will be permanently removed."
            confirmText="Delete project"
            cancelText="Keep project"
            confirmVariant="destructive"
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Destructive variant"
          code={`<ConfirmationDialog
  open={open}
  onCancel={handleCancel}
  onConfirm={handleDelete}
  title="Delete project?"
  description="This action cannot be undone."
  confirmText="Delete project"
  cancelText="Keep project"
  confirmVariant="destructive"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Custom labels and content"
        description="Customize the action labels and add additional content to explain what the user is confirming."
      >
        <DocsPreview
          title="Custom confirmation"
          description="The dialog can contain additional React content."
        >
          <div className="infinity-doc-confirmation-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setCustomOpen(true)}
            >
              Open custom dialog
            </button>
          </div>

          <ConfirmationDialog
            open={customOpen}
            onCancel={() => setCustomOpen(false)}
            onConfirm={() => setCustomOpen(false)}
            title="Publish changes?"
            description="Your updates will become visible to everyone."
            confirmText="Publish now"
            cancelText="Review again"
          >
            <div className="infinity-doc-confirmation-detail">
              <strong>Before publishing</strong>
              <ul>
                <li>Review the updated content.</li>
                <li>Check the page links.</li>
                <li>Make sure the information is accurate.</li>
              </ul>
            </div>
          </ConfirmationDialog>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom content"
          code={`<ConfirmationDialog
  open={open}
  onCancel={handleCancel}
  onConfirm={handlePublish}
  title="Publish changes?"
  description="Your updates will become visible to everyone."
  confirmText="Publish now"
  cancelText="Review again"
>
  <div>
    <strong>Before publishing</strong>
    <ul>
      <li>Review the updated content.</li>
      <li>Check the page links.</li>
    </ul>
  </div>
</ConfirmationDialog>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Loading state"
        description="Use confirmLoading while an asynchronous confirmation operation is in progress."
      >
        <DocsPreview
          title="Confirmation loading"
          description="The confirmation button shows its loading state and the cancel button becomes disabled."
        >
          <div className="infinity-doc-confirmation-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setLoadingOpen(true)}
            >
              Open loading example
            </button>
          </div>

          <ConfirmationDialog
            open={loadingOpen}
            onCancel={() => setLoadingOpen(false)}
            onConfirm={() => {}}
            title="Processing request"
            description="The confirmation action is currently processing."
            confirmText="Processing"
            confirmLoading
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Loading state"
          code={`<ConfirmationDialog
  open={open}
  onCancel={handleCancel}
  onConfirm={handleConfirm}
  title="Processing request"
  description="Please wait while your request is processed."
  confirmText="Processing"
  confirmLoading={isSubmitting}
/>`}
        />

        <div className="infinity-doc-api-note">
          When confirmLoading is true, the component disables the cancel
          button and passes the loading state to the confirmation Button.
          The confirmation handler also prevents execution while loading.
        </div>
      </DocsSection>

      <DocsSection
        number="05"
        title="Disabled confirmation"
        description="Prevent confirmation until the required conditions have been met."
      >
        <DocsPreview
          title="Disabled confirm action"
          description="The confirmation button is disabled while the cancel action remains available."
        >
          <div className="infinity-doc-confirmation-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setDisabledOpen(true)}
            >
              Open disabled example
            </button>
          </div>

          <ConfirmationDialog
            open={disabledOpen}
            onCancel={() => setDisabledOpen(false)}
            onConfirm={() => setDisabledOpen(false)}
            title="Confirmation unavailable"
            description="Complete the required steps before this action can be confirmed."
            confirmText="Continue"
            confirmDisabled
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Disabled confirmation"
          code={`<ConfirmationDialog
  open={open}
  onCancel={handleCancel}
  onConfirm={handleConfirm}
  title="Confirmation unavailable"
  description="Complete the required steps first."
  confirmText="Continue"
  confirmDisabled={!isValid}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Dismissal behavior"
        description="Control whether the dialog can be dismissed through the backdrop or Escape key."
      >
        <DocsPreview
          title="Backdrop dismissal enabled"
          description="Click outside the dialog to dismiss this example."
        >
          <div className="infinity-doc-confirmation-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setBackdropOpen(true)}
            >
              Open backdrop example
            </button>
          </div>

          <ConfirmationDialog
            open={backdropOpen}
            onCancel={() => setBackdropOpen(false)}
            onConfirm={() => setBackdropOpen(false)}
            title="Dismissible dialog"
            description="You can dismiss this dialog by clicking its backdrop or pressing Escape."
            closeOnBackdrop
            closeOnEscape
          />
        </DocsPreview>

        <DocsCodeBlock
          title="Dismissal configuration"
          code={`<ConfirmationDialog
  open={open}
  onCancel={handleCancel}
  onConfirm={handleConfirm}
  title="Confirm action"
  closeOnBackdrop={false}
  closeOnEscape={true}
/>`}
        />

        <div className="infinity-doc-api-note">
          By default, closeOnBackdrop is false and closeOnEscape is true.
          The underlying Modal also controls whether its header close
          button is displayed.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Dialog size"
        description="The size property is passed to the underlying Modal component."
      >
        <DocsPreview
          title="Large confirmation dialog"
          description="The default size is sm. Larger sizes can be used when the confirmation requires more content."
        >
          <div className="infinity-doc-confirmation-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setLargeOpen(true)}
            >
              Open large dialog
            </button>
          </div>

          <ConfirmationDialog
            open={largeOpen}
            onCancel={() => setLargeOpen(false)}
            onConfirm={() => setLargeOpen(false)}
            title="Review your configuration"
            description="Please check the following details before confirming."
            size="lg"
            confirmText="Confirm configuration"
          >
            <div className="infinity-doc-confirmation-detail">
              <strong>Configuration summary</strong>
              <ul>
                <li>Workspace: Production</li>
                <li>Access: Team members</li>
                <li>Status: Ready for confirmation</li>
              </ul>
            </div>
          </ConfirmationDialog>
        </DocsPreview>

        <DocsCodeBlock
          title="Dialog size"
          code={`<ConfirmationDialog
  open={open}
  onCancel={handleCancel}
  onConfirm={handleConfirm}
  title="Review your configuration"
  size="lg"
>
  <p>Review the configuration details.</p>
</ConfirmationDialog>

// Uses ModalSize:
// "sm" | "md" | "lg" | "xl" | "full"`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Accessibility"
        description="ConfirmationDialog inherits dialog semantics and focus management from the underlying Modal."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Clear action labels</strong>
            <p>
              Use labels that describe the actual action, particularly
              for destructive operations.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Accessible dialog name</strong>
            <p>
              The title is passed to Modal. ariaLabel is available as
              an alternative accessible name.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keyboard dismissal</strong>
            <p>
              Escape dismissal is enabled by default and can be
              controlled with closeOnEscape.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Explicit destructive actions</strong>
            <p>
              Clearly explain irreversible consequences before users
              activate a destructive confirmation.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Loading feedback</strong>
            <p>
              Use confirmLoading to communicate that the confirmation
              action is processing and prevent repeated confirmation.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="API reference"
        description="Complete list of supported ConfirmationDialog properties."
      >
        <DocsPropsTable props={confirmationDialogProps} />

        <div className="infinity-doc-api-note">
          ConfirmationDialog uses the Button and Modal components
          internally. Its size property accepts the ModalSize type.
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Usage guidelines"
        description="Use confirmation dialogs selectively for decisions that deserve an explicit response."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Explain the consequence</strong>
            <p>
              Describe what will happen when the user confirms,
              especially when the action cannot be undone.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use destructive styling appropriately</strong>
            <p>
              Reserve the destructive variant for actions that remove
              or permanently alter important information.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keep confirmation focused</strong>
            <p>
              Avoid adding unrelated controls or lengthy workflows to
              a confirmation dialog.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Prevent repeated submissions</strong>
            <p>
              Use confirmLoading during asynchronous operations and
              confirmDisabled when confirmation is not currently valid.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default ConfirmationDialogDocumentation;
