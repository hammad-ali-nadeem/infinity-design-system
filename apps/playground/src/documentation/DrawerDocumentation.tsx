
import { useState } from "react";
import { Drawer } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const drawerProps: DocsProp[] = [
  {
    name: "open",
    type: "boolean",
    defaultValue: "required",
    description: "Controls whether the drawer is visible.",
  },
  {
    name: "onClose",
    type: "() => void",
    defaultValue: "required",
    description: "Called when the drawer requests to close.",
  },
  {
    name: "title",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional heading displayed in the drawer header.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional descriptive content displayed below the title.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "required",
    description: "Main content displayed inside the drawer body.",
  },
  {
    name: "footer",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional footer content.",
  },
  {
    name: "placement",
    type: '"left" | "right" | "top" | "bottom"',
    defaultValue: '"right"',
    description: "The edge of the viewport from which the drawer appears.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg" | "full"',
    defaultValue: '"md"',
    description: "Controls the drawer's size.",
  },
  {
    name: "ariaLabel",
    type: "string",
    defaultValue: "undefined",
    description: "Accessible name used when no title is provided.",
  },
  {
    name: "closeOnBackdrop",
    type: "boolean",
    defaultValue: "true",
    description: "Allows clicking the backdrop to close the drawer.",
  },
  {
    name: "closeOnEscape",
    type: "boolean",
    defaultValue: "true",
    description: "Allows the Escape key to close the drawer.",
  },
  {
    name: "showCloseButton",
    type: "boolean",
    defaultValue: "true",
    description: "Controls visibility of the header close button.",
  },
  {
    name: "overlayClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the overlay.",
  },
  {
    name: "contentClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the drawer content.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the drawer content.",
  },
];

function DrawerDocumentation() {
  const [basicOpen, setBasicOpen] = useState(false);
  const [placementOpen, setPlacementOpen] = useState<
    "left" | "right" | "top" | "bottom" | null
  >(null);
  const [sizeOpen, setSizeOpen] = useState<
    "sm" | "md" | "lg" | "full" | null
  >(null);
  const [footerOpen, setFooterOpen] = useState(false);
  const [backdropOpen, setBackdropOpen] = useState(false);
  const [escapeOpen, setEscapeOpen] = useState(false);
  const [noCloseButtonOpen, setNoCloseButtonOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Feedback"
        title="Drawer"
        description="A panel that slides into view from the edge of the viewport to display supplementary content, navigation, forms, or contextual actions."
        metadata={["Overlay", "Interactive", "Accessible"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="A basic drawer opens over the current page and can be dismissed using its close button, the backdrop, or the Escape key."
      >
        <DocsPreview
          title="Basic drawer"
          description="Open the drawer to explore its default appearance and behavior."
        >
          <div className="infinity-doc-drawer-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setBasicOpen(true)}
            >
              Open drawer
            </button>
          </div>

          <Drawer
            open={basicOpen}
            onClose={() => setBasicOpen(false)}
            title="Drawer title"
            description="This is a description of the drawer."
          >
            <p className="infinity-doc-drawer-text">
              Drawers are useful for displaying supplementary information
              without navigating away from the current page.
            </p>
            <p className="infinity-doc-drawer-text">
              You can place forms, navigation links, settings, or other
              interactive content inside the drawer body.
            </p>
          </Drawer>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { useState } from "react";
import { Drawer } from "@infinity/ui";

function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>
        Open drawer
      </button>

      <Drawer
        open={open}
        onClose={() => setOpen(false)}
        title="Drawer title"
        description="This is a description of the drawer."
      >
        <p>Drawer content goes here.</p>
      </Drawer>
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Placement"
        description="Use placement to choose which edge of the viewport the drawer appears from."
      >
        <DocsPreview
          title="Four directions"
          description="Each placement can be opened independently."
        >
          <div className="infinity-doc-drawer-button-grid">
            {(["left", "right", "top", "bottom"] as const).map(
              (placement) => (
                <button
                  type="button"
                  key={placement}
                  className="infinity-doc-demo-button"
                  onClick={() => setPlacementOpen(placement)}
                >
                  {placement.charAt(0).toUpperCase() +
                    placement.slice(1)}
                </button>
              )
            )}
          </div>

          {(["left", "right", "top", "bottom"] as const).map(
            (placement) => (
              <Drawer
                key={placement}
                open={placementOpen === placement}
                onClose={() => setPlacementOpen(null)}
                placement={placement}
                title={`${placement.charAt(0).toUpperCase() + placement.slice(1)} drawer`}
              >
                <p className="infinity-doc-drawer-text">
                  This drawer appears from the {placement} side.
                </p>
              </Drawer>
            )
          )}
        </DocsPreview>

        <DocsCodeBlock
          title="Placement options"
          code={`<Drawer
  open={open}
  onClose={() => setOpen(false)}
  placement="left"
  title="Left drawer"
>
  <p>Drawer content</p>
</Drawer>

// Available placements:
// "left" | "right" | "top" | "bottom"`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Sizes"
        description="The size property provides four predefined size options."
      >
        <DocsPreview
          title="Drawer sizes"
          description="Open each size to compare its available space."
        >
          <div className="infinity-doc-drawer-button-grid">
            {(["sm", "md", "lg", "full"] as const).map((size) => (
              <button
                type="button"
                key={size}
                className="infinity-doc-demo-button"
                onClick={() => setSizeOpen(size)}
              >
                {size.toUpperCase()}
              </button>
            ))}
          </div>

          {(["sm", "md", "lg", "full"] as const).map((size) => (
            <Drawer
              key={size}
              open={sizeOpen === size}
              onClose={() => setSizeOpen(null)}
              size={size}
              title={`${size.toUpperCase()} drawer`}
            >
              <p className="infinity-doc-drawer-text">
                This drawer uses the {size} size preset.
              </p>
            </Drawer>
          ))}
        </DocsPreview>

        <DocsCodeBlock
          title="Size options"
          code={`<Drawer
  open={open}
  onClose={() => setOpen(false)}
  size="lg"
  title="Large drawer"
>
  <p>Drawer content</p>
</Drawer>

// Available sizes:
// "sm" | "md" | "lg" | "full"`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Footer actions"
        description="Use the footer property to display actions or supplementary information at the bottom of the drawer."
      >
        <DocsPreview
          title="Drawer with footer"
          description="A common pattern for drawers containing settings or forms."
        >
          <div className="infinity-doc-drawer-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setFooterOpen(true)}
            >
              Open drawer with footer
            </button>
          </div>

          <Drawer
            open={footerOpen}
            onClose={() => setFooterOpen(false)}
            title="Edit settings"
            description="Review your changes before saving."
            footer={
              <div className="infinity-doc-drawer-footer-actions">
                <button
                  type="button"
                  className="infinity-doc-demo-button infinity-doc-demo-button--secondary"
                  onClick={() => setFooterOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="infinity-doc-demo-button"
                  onClick={() => setFooterOpen(false)}
                >
                  Save changes
                </button>
              </div>
            }
          >
            <p className="infinity-doc-drawer-text">
              The footer remains separate from the main drawer body and
              is useful for placing persistent actions.
            </p>
          </Drawer>
        </DocsPreview>

        <DocsCodeBlock
          title="Footer example"
          code={`<Drawer
  open={open}
  onClose={() => setOpen(false)}
  title="Edit settings"
  footer={
    <>
      <button onClick={() => setOpen(false)}>
        Cancel
      </button>
      <button onClick={handleSave}>
        Save changes
      </button>
    </>
  }
>
  <p>Drawer content</p>
</Drawer>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Backdrop dismissal"
        description="By default, clicking outside the drawer closes it. Disable this behavior when users should explicitly dismiss the panel."
      >
        <DocsPreview
          title="Disable backdrop dismissal"
          description="Clicking the overlay will not close this drawer."
        >
          <div className="infinity-doc-drawer-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setBackdropOpen(true)}
            >
              Open non-dismissible drawer
            </button>
          </div>

          <Drawer
            open={backdropOpen}
            onClose={() => setBackdropOpen(false)}
            title="Backdrop dismissal disabled"
            closeOnBackdrop={false}
          >
            <p className="infinity-doc-drawer-text">
              Clicking outside this drawer will not close it. Use the
              close button or press Escape instead.
            </p>
          </Drawer>
        </DocsPreview>

        <DocsCodeBlock
          title="Disable backdrop dismissal"
          code={`<Drawer
  open={open}
  onClose={() => setOpen(false)}
  closeOnBackdrop={false}
  title="Confirm your changes"
>
  <p>Close this drawer using its close button.</p>
</Drawer>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Escape key behavior"
        description="The Escape key closes the drawer by default. This behavior can be disabled independently of backdrop dismissal."
      >
        <DocsPreview
          title="Disable Escape dismissal"
          description="This example can only be closed using the close button."
        >
          <div className="infinity-doc-drawer-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setEscapeOpen(true)}
            >
              Open drawer
            </button>
          </div>

          <Drawer
            open={escapeOpen}
            onClose={() => setEscapeOpen(false)}
            title="Escape dismissal disabled"
            closeOnEscape={false}
          >
            <p className="infinity-doc-drawer-text">
              Pressing Escape will not close this drawer.
            </p>
          </Drawer>
        </DocsPreview>

        <DocsCodeBlock
          title="Disable Escape dismissal"
          code={`<Drawer
  open={open}
  onClose={() => setOpen(false)}
  closeOnEscape={false}
  title="Drawer title"
>
  <p>Drawer content</p>
</Drawer>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Close button"
        description="The header close button is visible by default and can be hidden when you provide another clear dismissal action."
      >
        <DocsPreview
          title="Hide close button"
          description="This drawer uses a custom action in its content to close."
        >
          <div className="infinity-doc-drawer-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setNoCloseButtonOpen(true)}
            >
              Open drawer without close button
            </button>
          </div>

          <Drawer
            open={noCloseButtonOpen}
            onClose={() => setNoCloseButtonOpen(false)}
            title="Custom dismissal"
            showCloseButton={false}
            footer={
              <button
                type="button"
                className="infinity-doc-demo-button"
                onClick={() => setNoCloseButtonOpen(false)}
              >
                Close drawer
              </button>
            }
          >
            <p className="infinity-doc-drawer-text">
              The default header close button is hidden. The footer
              provides an alternative way to dismiss the drawer.
            </p>
          </Drawer>
        </DocsPreview>

        <DocsCodeBlock
          title="Hide the close button"
          code={`<Drawer
  open={open}
  onClose={() => setOpen(false)}
  title="Custom dismissal"
  showCloseButton={false}
  footer={
    <button onClick={() => setOpen(false)}>
      Close drawer
    </button>
  }
>
  <p>Drawer content</p>
</Drawer>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Form content"
        description="Drawers can contain interactive content such as forms, filters, and settings."
      >
        <DocsPreview
          title="Form inside a drawer"
          description="A simple profile form with actions in the drawer footer."
        >
          <div className="infinity-doc-drawer-preview">
            <button
              type="button"
              className="infinity-doc-demo-button"
              onClick={() => setFormOpen(true)}
            >
              Edit profile
            </button>
          </div>

          <Drawer
            open={formOpen}
            onClose={() => setFormOpen(false)}
            title="Edit profile"
            description="Update your profile information."
            footer={
              <div className="infinity-doc-drawer-footer-actions">
                <button
                  type="button"
                  className="infinity-doc-demo-button infinity-doc-demo-button--secondary"
                  onClick={() => setFormOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="infinity-doc-demo-button"
                  onClick={() => setFormOpen(false)}
                >
                  Save profile
                </button>
              </div>
            }
          >
            <form
              className="infinity-doc-drawer-form"
              onSubmit={(event) => {
                event.preventDefault();
                setFormOpen(false);
              }}
            >
              <label>
                Full name
                <input type="text" defaultValue="Alex Morgan" />
              </label>
              <label>
                Email address
                <input
                  type="email"
                  defaultValue="alex@example.com"
                />
              </label>
              <label>
                Job title
                <input type="text" defaultValue="Product Designer" />
              </label>
            </form>
          </Drawer>
        </DocsPreview>

        <DocsCodeBlock
          title="Form content"
          code={`<Drawer
  open={open}
  onClose={() => setOpen(false)}
  title="Edit profile"
  description="Update your profile information."
  footer={
    <button onClick={handleSave}>
      Save profile
    </button>
  }
>
  <form>
    <label>
      Full name
      <input type="text" name="name" />
    </label>

    <label>
      Email address
      <input type="email" name="email" />
    </label>
  </form>
</Drawer>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Accessibility and focus management"
        description="The drawer uses dialog semantics and manages keyboard focus while it is open."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Dialog semantics</strong>
            <p>
              The drawer content uses role="dialog" and
              aria-modal="true".
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Accessible naming</strong>
            <p>
              A provided title labels the dialog. If no title is
              supplied, ariaLabel is used, falling back to "Drawer".
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Initial focus</strong>
            <p>
              When opened, focus moves to the first matching focusable
              element, or to the drawer itself if none is found.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keyboard navigation</strong>
            <p>
              Tab and Shift+Tab are kept within the drawer. Escape
              closes it when closeOnEscape is enabled.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Focus restoration</strong>
            <p>
              When the drawer closes, focus is returned to the element
              that was active before it opened.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Scroll locking</strong>
            <p>
              The document body is prevented from scrolling while the
              drawer is open.
            </p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="API reference"
        description="Complete list of supported drawer properties."
      >
        <DocsPropsTable props={drawerProps} />
        <div className="infinity-doc-api-note">
          Drawer also accepts standard HTML div attributes. These
          attributes are applied to the drawer content element.
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage guidelines"
        description="Use drawers when supplementary content should remain connected to the current page."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Keep the purpose focused</strong>
            <p>
              Use one clear task or content area per drawer rather than
              placing an entire application inside it.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Choose the right placement</strong>
            <p>
              Side drawers work well for settings and forms. Top and
              bottom drawers can be useful for compact contextual
              content.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Make dismissal clear</strong>
            <p>
              Keep a visible close action or another clear way to
              dismiss the drawer, especially when hiding the default
              close button.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use footer actions consistently</strong>
            <p>
              Place primary and secondary actions in the footer when
              users need to complete or cancel a task.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}

export default DrawerDocumentation;
