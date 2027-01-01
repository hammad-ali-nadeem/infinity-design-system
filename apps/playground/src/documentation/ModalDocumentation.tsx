
import { useState } from "react";
import { Button, Modal } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const modalProps: DocsProp[] = [
  {
    name: "open",
    type: "boolean",
    defaultValue: "Required",
    description: "Controls whether the modal is visible.",
  },
  {
    name: "onClose",
    type: "() => void",
    defaultValue: "Required",
    description: "Callback invoked when the modal requests closing.",
  },
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional modal heading.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional description displayed beneath the heading.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "Required",
    description: "Main content displayed inside the modal body.",
  },
  {
    name: "footer",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional footer content, commonly used for actions.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg" | "xl" | "full"',
    defaultValue: '"md"',
    description: "Controls the modal size.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: "undefined",
    description: "Accessible dialog label used when no title is provided.",
  },
  {
    name: "closeOnBackdrop",
    type: "boolean",
    defaultValue: "true",
    description: "Closes the modal when the backdrop itself is clicked.",
  },
  {
    name: "closeOnEscape",
    type: "boolean",
    defaultValue: "true",
    description: "Closes the modal when Escape is pressed.",
  },
  {
    name: "showCloseButton",
    type: "boolean",
    defaultValue: "true",
    description: "Displays the close button in the modal header.",
  },
  {
    name: "overlayClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the backdrop.",
  },
  {
    name: "contentClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the modal content.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the modal content.",
  },
];

function ModalDocumentation() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [sizeOpen, setSizeOpen] = useState<string | null>(null);
  const [footerOpen, setFooterOpen] = useState(false);
  const [backdropOpen, setBackdropOpen] = useState(false);
  const [escapeOpen, setEscapeOpen] = useState(false);
  const [noCloseOpen, setNoCloseOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Overlay & Floating"
        title="Modal"
        description="A dialog overlay for focused interactions, forms, confirmations, and additional content. Supports multiple sizes, focus management, scroll locking, and keyboard dismissal."
        metadata={["Overlay", "Dialog", "Accessible"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Open a modal to display focused content above the current page. The modal is rendered through a portal."
      >
        <DocsPreview
          title="Basic modal"
          description="Click the button to open the modal."
        >
          <div className="infinity-doc-modal-preview">
            <Button onClick={() => setBasicOpen(true)}>
              Open modal
            </Button>
          </div>

          <Modal
            open={basicOpen}
            onClose={() => setBasicOpen(false)}
            title="Welcome"
            description="This is a basic modal example."
          >
            <p className="infinity-doc-modal-body-text">
              Modal dialogs help users focus on important information
              or complete a task without leaving the current page.
            </p>
          </Modal>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { useState } from "react";
import { Modal, Button } from "@infinity/ui";

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>
        Open modal
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Welcome"
        description="This is a basic modal."
      >
        <p>Modal content goes here.</p>
      </Modal>
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Modal sizes"
        description="Choose from five supported sizes depending on the amount and type of content."
      >
        <DocsPreview
          title="Available sizes"
          description="Open each example to inspect the corresponding modal size."
        >
          <div className="infinity-doc-modal-size-list">
            {(["sm", "md", "lg", "xl", "full"] as const).map((size) => (
              <Button
                key={size}
                onClick={() => setSizeOpen(size)}
              >
                {size.toUpperCase()}
              </Button>
            ))}
          </div>

          {(["sm", "md", "lg", "xl", "full"] as const).map((size) => (
            <Modal
              key={size}
              open={sizeOpen === size}
              onClose={() => setSizeOpen(null)}
              title={`${size.toUpperCase()} modal`}
              description={`This example uses the ${size} size.`}
              size={size}
              footer={
                <Button
                  onClick={() => setSizeOpen(null)}
                >
                  Close
                </Button>
              }
            >
              <p className="infinity-doc-modal-body-text">
                The modal size is controlled by the size property.
                Choose the size that best fits your content.
              </p>
            </Modal>
          ))}
        </DocsPreview>

        <DocsCodeBlock
          title="Modal sizes"
          code={`<Modal size="sm" open={open} onClose={onClose}>
  Small modal
</Modal>

<Modal size="md" open={open} onClose={onClose}>
  Medium modal
</Modal>

<Modal size="lg" open={open} onClose={onClose}>
  Large modal
</Modal>

<Modal size="xl" open={open} onClose={onClose}>
  Extra large modal
</Modal>

<Modal size="full" open={open} onClose={onClose}>
  Full-size modal
</Modal>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Title and description"
        description="Provide a heading and supporting description to explain the purpose of the dialog."
      >
        <DocsPreview
          title="Modal header"
          description="The title and description are displayed in the header."
        >
          <div className="infinity-doc-modal-preview">
            <Button onClick={() => setBasicOpen(true)}>
              View modal header
            </Button>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Header content"
          code={`<Modal
  open={open}
  onClose={onClose}
  title="Edit profile"
  description="Update your personal information."
>
  <p>Modal body content.</p>
</Modal>`}
        />

        <div className="infinity-doc-api-note">
          The title and description accept ReactNode, so they can
          contain custom React content rather than only plain strings.
        </div>
      </DocsSection>

      <DocsSection
        number="04"
        title="Footer actions"
        description="Use the footer property to display action buttons or other supplementary content."
      >
        <DocsPreview
          title="Modal with footer"
          description="The footer is displayed below the modal body."
        >
          <div className="infinity-doc-modal-preview">
            <Button onClick={() => setFooterOpen(true)}>
              Open modal with footer
            </Button>
          </div>

          <Modal
            open={footerOpen}
            onClose={() => setFooterOpen(false)}
            title="Save changes"
            description="Review your changes before continuing."
            footer={
              <div className="infinity-doc-modal-footer-actions">
                <Button
                  variant="secondary"
                  onClick={() => setFooterOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={() => setFooterOpen(false)}>
                  Save changes
                </Button>
              </div>
            }
          >
            <p className="infinity-doc-modal-body-text">
              Your changes are ready to be saved. This example
              demonstrates how footer actions can be arranged.
            </p>
          </Modal>
        </DocsPreview>

        <DocsCodeBlock
          title="Footer actions"
          code={`<Modal
  open={open}
  onClose={onClose}
  title="Save changes"
  footer={
    <>
      <Button variant="secondary" onClick={onClose}>
        Cancel
      </Button>

      <Button onClick={onSave}>
        Save changes
      </Button>
    </>
  }
>
  <p>Review your changes before continuing.</p>
</Modal>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Backdrop dismissal"
        description="Control whether clicking the backdrop closes the modal."
      >
        <DocsPreview
          title="Close on backdrop"
          description="Click outside the modal content to close it."
        >
          <div className="infinity-doc-modal-preview">
            <Button onClick={() => setBackdropOpen(true)}>
              Open backdrop-dismissable modal
            </Button>
          </div>

          <Modal
            open={backdropOpen}
            onClose={() => setBackdropOpen(false)}
            title="Backdrop dismissal enabled"
            closeOnBackdrop
          >
            <p className="infinity-doc-modal-body-text">
              Click the area outside this dialog to close it.
            </p>
          </Modal>
        </DocsPreview>

        <DocsCodeBlock
          title="Disable backdrop dismissal"
          code={`<Modal
  open={open}
  onClose={onClose}
  closeOnBackdrop={false}
  title="Important information"
>
  <p>Clicking the backdrop will not close this modal.</p>
</Modal>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Escape key behavior"
        description="By default, pressing Escape closes the modal. This behavior can be disabled."
      >
        <DocsPreview
          title="Escape dismissal"
          description="Open the modal and press Escape to close it."
        >
          <div className="infinity-doc-modal-preview">
            <Button onClick={() => setEscapeOpen(true)}>
              Open Escape-enabled modal
            </Button>
          </div>

          <Modal
            open={escapeOpen}
            onClose={() => setEscapeOpen(false)}
            title="Press Escape"
            closeOnEscape
          >
            <p className="infinity-doc-modal-body-text">
              Press the Escape key to dismiss this dialog.
            </p>
          </Modal>
        </DocsPreview>

        <DocsCodeBlock
          title="Disable Escape dismissal"
          code={`<Modal
  open={open}
  onClose={onClose}
  closeOnEscape={false}
  title="Complete this action"
>
  <p>Escape will not close this modal.</p>
</Modal>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Close button"
        description="Control the visibility of the built-in close button in the modal header."
      >
        <DocsPreview
          title="Without close button"
          description="This modal can only be closed using its footer action."
        >
          <div className="infinity-doc-modal-preview">
            <Button onClick={() => setNoCloseOpen(true)}>
              Open modal without close button
            </Button>
          </div>

          <Modal
            open={noCloseOpen}
            onClose={() => setNoCloseOpen(false)}
            title="Close button hidden"
            showCloseButton={false}
            closeOnBackdrop={false}
            footer={
              <Button onClick={() => setNoCloseOpen(false)}>
                Close modal
              </Button>
            }
          >
            <p className="infinity-doc-modal-body-text">
              The default header close button is hidden.
            </p>
          </Modal>
        </DocsPreview>

        <DocsCodeBlock
          title="Hide close button"
          code={`<Modal
  open={open}
  onClose={onClose}
  title="Information"
  showCloseButton={false}
>
  <p>Modal content.</p>
</Modal>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Form example"
        description="Modal content can contain interactive forms and other custom components."
      >
        <DocsPreview
          title="Edit profile"
          description="Open the modal to view an example form layout."
        >
          <div className="infinity-doc-modal-preview">
            <Button onClick={() => setFormOpen(true)}>
              Edit profile
            </Button>
          </div>

          <Modal
            open={formOpen}
            onClose={() => setFormOpen(false)}
            title="Edit profile"
            description="Update your profile information."
            size="md"
            footer={
              <div className="infinity-doc-modal-footer-actions">
                <Button
                  variant="secondary"
                  onClick={() => setFormOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={() => setFormOpen(false)}>
                  Save profile
                </Button>
              </div>
            }
          >
            <div className="infinity-doc-modal-form">
              <label>
                Full name
                <input
                  type="text"
                  defaultValue="Jane Doe"
                />
              </label>

              <label>
                Email address
                <input
                  type="email"
                  defaultValue="jane@example.com"
                />
              </label>
            </div>
          </Modal>
        </DocsPreview>

        <DocsCodeBlock
          title="Form inside modal"
          code={`<Modal
  open={open}
  onClose={onClose}
  title="Edit profile"
  description="Update your profile information."
  footer={
    <Button onClick={onSave}>
      Save profile
    </Button>
  }
>
  <form>
    <label>
      Full name
      <input type="text" />
    </label>

    <label>
      Email address
      <input type="email" />
    </label>
  </form>
</Modal>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Accessibility and focus management"
        description="The modal provides dialog semantics, initial focus handling, keyboard focus containment, and focus restoration."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Dialog semantics</strong>
            <p>
              The content uses role="dialog" and aria-modal="true".
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Initial focus</strong>
            <p>
              Focus moves to the first focusable element when the
              modal opens, or to the dialog itself if none exists.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keyboard navigation</strong>
            <p>
              Tab and Shift+Tab are managed to keep focus within
              the dialog.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Focus restoration</strong>
            <p>
              When the modal closes, focus returns to the element
              that was active before it opened.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Background scrolling</strong>
            <p>
              Document scrolling is locked while the modal is open
              and restored when it closes.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="API Reference"
        description="Complete list of supported Modal properties."
      >
        <DocsPropsTable props={modalProps} />

        <div className="infinity-doc-api-note">
          Modal also accepts standard HTML div attributes. It is
          rendered through a portal attached to document.body.
          Multiple open modal instances share document scroll locking.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage guidelines"
        description="Recommendations for creating clear and accessible modal experiences."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use modals for focused tasks</strong>
            <p>
              Reserve dialogs for important information, focused
              workflows, forms, and confirmations.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide a clear title</strong>
            <p>
              Explain the purpose of the dialog with a concise
              and descriptive heading.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep actions understandable</strong>
            <p>
              Use clear labels for actions such as Save, Cancel,
              Continue, or Delete.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Consider dismissal behavior</strong>
            <p>
              Disable backdrop or Escape dismissal when users
              must complete or explicitly cancel an important task.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Avoid unnecessary nesting</strong>
            <p>
              Keep dialog workflows straightforward and avoid
              opening multiple overlapping dialogs unnecessarily.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default ModalDocumentation;
