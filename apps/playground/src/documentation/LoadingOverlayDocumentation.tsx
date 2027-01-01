
import { useState } from "react";
import { Button, LoadingOverlay } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const loadingOverlayProps: DocsProp[] = [
  {
    name: "isLoading",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether the loading overlay is visible.",
  },
  {
    name: "label",
    type: "ReactNode",
    defaultValue: '"Loading..."',
    description: "Primary loading message. Pass null or another falsy value to hide it.",
  },
  {
    name: "description",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Optional secondary loading message.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the loading indicator size.",
  },
  {
    name: "backdrop",
    type: '"light" | "dark" | "transparent"',
    defaultValue: '"light"',
    description: "Controls the backdrop appearance.",
  },
  {
    name: "blur",
    type: "boolean",
    defaultValue: "false",
    description: "Enables the backdrop blur styling.",
  },
  {
    name: "fullScreen",
    type: "boolean",
    defaultValue: "false",
    description: "Enables the full-screen overlay styling.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Content displayed underneath the loading overlay.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS classes.",
  },
];

export default function LoadingOverlayDocumentation() {
  const [isLoading, setIsLoading] = useState(true);
  const [showFullScreen, setShowFullScreen] = useState(false);

  return (
    <div className="infinity-documentation-page">
      <DocsPageHeader
        category="Feedback"
        title="Loading Overlay"
        description="LoadingOverlay displays a loading indicator over existing content or across the full screen while an operation is in progress."
        metadata={["Loading state", "Overlay", "Feedback"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Wrap content with LoadingOverlay to display a loading state over that content."
      >
        <DocsPreview
          title="Basic loading overlay"
          description="The overlay is visible by default because isLoading defaults to true."
        >
          <div className="infinity-doc-loading-overlay-demo">
            <LoadingOverlay
              label="Loading content..."
              description="Please wait while the content is prepared."
            >
              <div className="infinity-doc-loading-overlay-content">
                <h3>Dashboard overview</h3>
                <p>Your dashboard content will appear here.</p>
                <div className="infinity-doc-loading-overlay-placeholder-grid">
                  <div />
                  <div />
                  <div />
                </div>
              </div>
            </LoadingOverlay>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { LoadingOverlay } from "@infinity/ui";

function Dashboard() {
  return (
    <LoadingOverlay
      label="Loading content..."
      description="Please wait while the content is prepared."
    >
      <div>
        <h3>Dashboard overview</h3>
        <p>Your dashboard content will appear here.</p>
      </div>
    </LoadingOverlay>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Backdrop variants"
        description="Choose a light, dark, or transparent backdrop depending on the surrounding interface."
      >
        <DocsPreview
          title="Backdrop styles"
          description="Each backdrop changes the appearance of the loading layer."
        >
          <div className="infinity-doc-loading-overlay-backdrops">
            <div className="infinity-doc-loading-overlay-backdrop-card">
              <LoadingOverlay
                backdrop="light"
                label="Loading..."
                description="Light backdrop"
              >
                <div className="infinity-doc-loading-overlay-backdrop-content">
                  <strong>Light backdrop</strong>
                  <span>Underlying content</span>
                </div>
              </LoadingOverlay>
            </div>

            <div className="infinity-doc-loading-overlay-backdrop-card infinity-doc-loading-overlay-dark-demo">
              <LoadingOverlay
                backdrop="dark"
                label="Loading..."
                description="Dark backdrop"
              >
                <div className="infinity-doc-loading-overlay-backdrop-content">
                  <strong>Dark backdrop</strong>
                  <span>Underlying content</span>
                </div>
              </LoadingOverlay>
            </div>

            <div className="infinity-doc-loading-overlay-backdrop-card">
              <LoadingOverlay
                backdrop="transparent"
                label="Loading..."
                description="Transparent backdrop"
              >
                <div className="infinity-doc-loading-overlay-backdrop-content">
                  <strong>Transparent backdrop</strong>
                  <span>Underlying content</span>
                </div>
              </LoadingOverlay>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Backdrop examples"
          code={`<LoadingOverlay backdrop="light">
  <YourContent />
</LoadingOverlay>

<LoadingOverlay backdrop="dark">
  <YourContent />
</LoadingOverlay>

<LoadingOverlay backdrop="transparent">
  <YourContent />
</LoadingOverlay>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Sizes"
        description="Choose between three loading indicator sizes."
      >
        <DocsPreview
          title="Available sizes"
          description="Small, medium, and large loading indicators."
        >
          <div className="infinity-doc-loading-overlay-sizes">
            <div className="infinity-doc-loading-overlay-size-item">
              <LoadingOverlay size="sm" label="Loading..." backdrop="transparent">
                <div className="infinity-doc-loading-overlay-size-content" />
              </LoadingOverlay>
              <span>Small</span>
            </div>

            <div className="infinity-doc-loading-overlay-size-item">
              <LoadingOverlay size="md" label="Loading..." backdrop="transparent">
                <div className="infinity-doc-loading-overlay-size-content" />
              </LoadingOverlay>
              <span>Medium</span>
            </div>

            <div className="infinity-doc-loading-overlay-size-item">
              <LoadingOverlay size="lg" label="Loading..." backdrop="transparent">
                <div className="infinity-doc-loading-overlay-size-content" />
              </LoadingOverlay>
              <span>Large</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size examples"
          code={`<LoadingOverlay size="sm">
  <YourContent />
</LoadingOverlay>

<LoadingOverlay size="md">
  <YourContent />
</LoadingOverlay>

<LoadingOverlay size="lg">
  <YourContent />
</LoadingOverlay>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Backdrop blur"
        description="Enable blur to visually soften the content underneath the loading layer."
      >
        <DocsPreview
          title="Blur effect"
          description="Compare the regular backdrop with the blur-enabled backdrop."
        >
          <div className="infinity-doc-loading-overlay-blur-grid">
            <div className="infinity-doc-loading-overlay-blur-item">
              <LoadingOverlay
                backdrop="light"
                label="Loading..."
                blur={false}
              >
                <div className="infinity-doc-loading-overlay-blur-content">
                  <strong>Without blur</strong>
                  <span>Content remains visually sharp.</span>
                </div>
              </LoadingOverlay>
              <span>blur=false</span>
            </div>

            <div className="infinity-doc-loading-overlay-blur-item">
              <LoadingOverlay
                backdrop="light"
                label="Loading..."
                blur
              >
                <div className="infinity-doc-loading-overlay-blur-content">
                  <strong>With blur</strong>
                  <span>Content appears softened.</span>
                </div>
              </LoadingOverlay>
              <span>blur=true</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Enable blur"
          code={`<LoadingOverlay
  blur
  backdrop="light"
  label="Loading..."
>
  <YourContent />
</LoadingOverlay>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Toggle loading state"
        description="Control the overlay using the isLoading property. When false, the children remain visible without the loading layer."
      >
        <DocsPreview
          title="Interactive example"
          description="Use the button to show or hide the loading overlay."
        >
          <div className="infinity-doc-loading-overlay-interactive">
            <div className="infinity-doc-loading-overlay-actions">
              <Button
                variant="primary"
                onClick={() => setIsLoading((current) => !current)}
              >
                {isLoading ? "Hide loading" : "Show loading"}
              </Button>
            </div>

            <LoadingOverlay
              isLoading={isLoading}
              label="Loading dashboard..."
              description="Fetching your latest information."
            >
              <div className="infinity-doc-loading-overlay-interactive-content">
                <strong>Dashboard content</strong>
                <p>
                  This content remains available underneath the loading
                  overlay.
                </p>
              </div>
            </LoadingOverlay>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Controlled loading state"
          code={`import { useState } from "react";
import { Button, LoadingOverlay } from "@infinity/ui";

function Example() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <Button
        onClick={() => setIsLoading((current) => !current)}
      >
        Toggle loading
      </Button>

      <LoadingOverlay isLoading={isLoading}>
        <YourContent />
      </LoadingOverlay>
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Full-screen overlay"
        description="Use fullScreen when an operation needs to display a loading state across the viewport."
      >
        <DocsPreview
          title="Full-screen example"
          description="Click the button to preview the full-screen loading overlay."
        >
          <div className="infinity-doc-loading-overlay-fullscreen-demo">
            <Button
              onClick={() => setShowFullScreen(true)}
            >
              Show full-screen loading
            </Button>
          </div>

          {showFullScreen && (
            <LoadingOverlay
              fullScreen
              backdrop="dark"
              blur
              label="Loading application..."
              description="Please wait."
            />
          )}

          {showFullScreen && (
            <div className="infinity-doc-loading-overlay-fullscreen-dismiss">
              <Button
                variant="secondary"
                onClick={() => setShowFullScreen(false)}
              >
                Close full-screen preview
              </Button>
            </div>
          )}
        </DocsPreview>

        <DocsCodeBlock
          title="Full-screen usage"
          code={`<LoadingOverlay
  fullScreen
  backdrop="dark"
  blur
  label="Loading application..."
  description="Please wait."
/>`}
        />

        <div className="infinity-doc-api-note">
          The full-screen example is controlled by the parent component. LoadingOverlay itself does not provide a close button or automatic dismissal.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="API Reference"
        description="All available LoadingOverlay properties."
      >
        <DocsPropsTable props={loadingOverlayProps} />

        <div className="infinity-doc-api-note">
          The wrapper exposes <code>aria-busy</code> based on the isLoading value. While loading, its content includes a status region with polite live announcements.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Usage Guidelines"
        description="Recommendations for effective loading overlays."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use for meaningful loading operations</strong>
            <p>Display an overlay when users need to wait for an operation before interacting with the underlying content.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep messages informative</strong>
            <p>Use label and description to communicate what is happening.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose the appropriate backdrop</strong>
            <p>Use light, dark, or transparent according to the contrast and visual context of the underlying content.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Control the loading state</strong>
            <p>Set isLoading to false when the operation completes so users can access the underlying content again.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
