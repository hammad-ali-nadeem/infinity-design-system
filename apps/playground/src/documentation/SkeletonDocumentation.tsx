
import { Skeleton } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const skeletonProps: DocsProp[] = [
  {
    name: "variant",
    type: '"text" | "circular" | "rectangular" | "rounded"',
    defaultValue: '"text"',
    description: "Controls the shape of the skeleton placeholder.",
  },
  {
    name: "animation",
    type: '"pulse" | "wave" | "none"',
    defaultValue: '"pulse"',
    description: "Controls the animation applied to the placeholder.",
  },
  {
    name: "width",
    type: "CSSProperties['width']",
    defaultValue: "Variant dependent",
    description: "Overrides the default width. Accepts CSS width values.",
  },
  {
    name: "height",
    type: "CSSProperties['height']",
    defaultValue: "Variant dependent",
    description: "Overrides the default height. Accepts CSS height values.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS classes.",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "undefined",
    description: "Additional inline styles. Explicit width and height props take precedence.",
  },
];

export default function SkeletonDocumentation() {
  return (
    <div className="infinity-documentation-page">
      <DocsPageHeader
        category="Feedback"
        title="Skeleton"
        description="Skeleton placeholders provide a visual preview of content while data is loading, helping maintain layout structure and improve perceived performance."
        metadata={["Loading state", "Placeholder", "Feedback"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Use Skeleton to represent content that has not loaded yet. Its default appearance is a pulsing text placeholder."
      >
        <DocsPreview
          title="Basic skeleton"
          description="The default skeleton uses the text variant with pulse animation."
        >
          <div className="infinity-doc-skeleton-basic">
            <Skeleton />
            <Skeleton />
            <Skeleton width="65%" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Skeleton } from "@infinity/ui";

function LoadingContent() {
  return (
    <div>
      <Skeleton />
      <Skeleton />
      <Skeleton width="65%" />
    </div>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Variants"
        description="Choose a shape that matches the content being represented."
      >
        <DocsPreview
          title="Available variants"
          description="Text, circular, rectangular, and rounded placeholders."
        >
          <div className="infinity-doc-skeleton-variants">
            <div className="infinity-doc-skeleton-item">
              <Skeleton variant="text" width="120px" />
              <span>Text</span>
            </div>

            <div className="infinity-doc-skeleton-item">
              <Skeleton variant="circular" />
              <span>Circular</span>
            </div>

            <div className="infinity-doc-skeleton-item">
              <Skeleton variant="rectangular" width="120px" height="80px" />
              <span>Rectangular</span>
            </div>

            <div className="infinity-doc-skeleton-item">
              <Skeleton variant="rounded" width="120px" height="80px" />
              <span>Rounded</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<Skeleton variant="text" />
<Skeleton variant="circular" />
<Skeleton variant="rectangular" />
<Skeleton variant="rounded" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Animation"
        description="Select the animation style or disable animation entirely."
      >
        <DocsPreview
          title="Animation options"
          description="Pulse is the default animation. Wave provides an alternative loading effect, while none displays a static placeholder."
        >
          <div className="infinity-doc-skeleton-animation-list">
            <div className="infinity-doc-skeleton-animation-item">
              <span>Pulse</span>
              <Skeleton animation="pulse" width="100%" height="18px" />
            </div>

            <div className="infinity-doc-skeleton-animation-item">
              <span>Wave</span>
              <Skeleton animation="wave" width="100%" height="18px" />
            </div>

            <div className="infinity-doc-skeleton-animation-item">
              <span>None</span>
              <Skeleton animation="none" width="100%" height="18px" />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Animation examples"
          code={`<Skeleton animation="pulse" />
<Skeleton animation="wave" />
<Skeleton animation="none" />`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Custom dimensions"
        description="Use width and height to control the placeholder dimensions. Both properties accept CSS-compatible values."
      >
        <DocsPreview
          title="Custom sizing"
          description="Examples using pixel, percentage, and rem dimensions."
        >
          <div className="infinity-doc-skeleton-custom">
            <Skeleton variant="text" width="220px" height="12px" />
            <Skeleton variant="text" width="160px" height="12px" />
            <Skeleton variant="circular" width="64px" height="64px" />
            <Skeleton variant="rounded" width="100%" height="100px" />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom dimensions"
          code={`<Skeleton
  variant="text"
  width="220px"
  height="12px"
/>

<Skeleton
  variant="circular"
  width="64px"
  height="64px"
/>

<Skeleton
  variant="rounded"
  width="100%"
  height="100px"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Content loading layout"
        description="Combine different skeleton variants to approximate a card or content layout while the actual content loads."
      >
        <DocsPreview
          title="Profile card placeholder"
          description="A composition of circular, text, and rectangular skeletons."
        >
          <div className="infinity-doc-skeleton-profile">
            <div className="infinity-doc-skeleton-profile-header">
              <Skeleton variant="circular" width="52px" height="52px" />
              <div className="infinity-doc-skeleton-profile-details">
                <Skeleton variant="text" width="150px" height="14px" />
                <Skeleton variant="text" width="100px" height="11px" />
              </div>
            </div>

            <Skeleton variant="rounded" width="100%" height="120px" />

            <div className="infinity-doc-skeleton-profile-lines">
              <Skeleton variant="text" width="100%" />
              <Skeleton variant="text" width="92%" />
              <Skeleton variant="text" width="70%" />
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Profile loading layout"
          code={`function ProfileSkeleton() {
  return (
    <div>
      <div>
        <Skeleton
          variant="circular"
          width="52px"
          height="52px"
        />

        <div>
          <Skeleton variant="text" width="150px" />
          <Skeleton variant="text" width="100px" />
        </div>
      </div>

      <Skeleton
        variant="rounded"
        width="100%"
        height="120px"
      />

      <Skeleton width="100%" />
      <Skeleton width="92%" />
      <Skeleton width="70%" />
    </div>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="API Reference"
        description="All available Skeleton properties."
      >
        <DocsPropsTable props={skeletonProps} />
        <div className="infinity-doc-api-note">
          Skeleton renders with <code>aria-hidden="true"</code>. It is decorative and hidden from assistive technologies, so provide appropriate loading announcements or status text separately when needed.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Usage Guidelines"
        description="Recommendations for using Skeleton placeholders effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Match the expected content</strong>
            <p>Use shapes and dimensions that resemble the content being loaded.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep layouts stable</strong>
            <p>Use appropriate placeholder dimensions to reduce layout shifts when content appears.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use animation thoughtfully</strong>
            <p>Choose pulse or wave for animated loading states, or none for a static placeholder.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide accessible loading feedback</strong>
            <p>Because Skeleton is hidden from assistive technologies, communicate loading status separately when necessary.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
