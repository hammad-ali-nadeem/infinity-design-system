
import { AspectRatio } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const aspectRatioProps: DocsProp[] = [
  {
    name: "as",
    type: "ElementType",
    defaultValue: '"div"',
    description: "HTML element or React component used as the wrapper.",
  },
  {
    name: "ratio",
    type: "number | string | AspectRatioPreset",
    defaultValue: '"wide"',
    description:
      "Aspect ratio value. Accepts a preset, a numeric ratio, or a CSS aspect-ratio string.",
  },
  {
    name: "overflow",
    type: '"visible" | "hidden" | "auto"',
    defaultValue: '"hidden"',
    description: "Controls how content outside the aspect-ratio area is handled.",
  },
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Content rendered inside the aspect-ratio container.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class names.",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "undefined",
    description:
      "Additional inline styles. The component controls aspectRatio and overflow.",
  },
];

const presetCode = `import { AspectRatio } from "@infinity/ui";

export function AspectRatioPresets() {
  return (
    <div>
      <AspectRatio ratio="square">
        <img src="/images/example.jpg" alt="Example" />
      </AspectRatio>

      <AspectRatio ratio="landscape">
        <img src="/images/example.jpg" alt="Example" />
      </AspectRatio>

      <AspectRatio ratio="wide">
        <img src="/images/example.jpg" alt="Example" />
      </AspectRatio>
    </div>
  );
}`;

const customCode = `import { AspectRatio } from "@infinity/ui";

export function CustomAspectRatios() {
  return (
    <>
      <AspectRatio ratio="2 / 1">
        Custom string ratio
      </AspectRatio>

      <AspectRatio ratio={1.5}>
        Numeric ratio
      </AspectRatio>

      <AspectRatio ratio="5 / 4">
        Another custom ratio
      </AspectRatio>
    </>
  );
}`;

const imageCode = `import { AspectRatio } from "@infinity/ui";

export function ResponsiveMedia() {
  return (
    <AspectRatio ratio="wide">
      <img
        src="/images/example.jpg"
        alt="Example landscape"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </AspectRatio>
  );
}`;

const overflowCode = `import { AspectRatio } from "@infinity/ui";

export function AspectRatioOverflow() {
  return (
    <>
      <AspectRatio ratio="square" overflow="hidden">
        Content clipped inside the container
      </AspectRatio>

      <AspectRatio ratio="square" overflow="visible">
        Content can extend outside the container
      </AspectRatio>

      <AspectRatio ratio="square" overflow="auto">
        Content can scroll when necessary
      </AspectRatio>
    </>
  );
}`;

const semanticCode = `import { AspectRatio } from "@infinity/ui";

export function SemanticAspectRatio() {
  return (
    <AspectRatio as="section" ratio="wide">
      <h2>Featured content</h2>
      <p>Content inside a semantic section element.</p>
    </AspectRatio>
  );
}`;

function DemoContent({
  label,
  description,
}: {
  label: string;
  description?: string;
}) {
  return (
    <div className="infinity-doc-aspect-content">
      <span>{label}</span>
      {description && <small>{description}</small>}
    </div>
  );
}

export default function AspectRatioDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Layout"
        title="Aspect Ratio"
        description="Maintain consistent width-to-height proportions for media, cards, previews, and other content containers."
        metadata={["Responsive layout primitive"]}
      />

      <DocsSection
        number="01"
        title="Presets"
        description="Choose from predefined aspect ratios for common layout and media requirements."
      >
        <DocsPreview
          title="Available presets"
          description="Each preset maintains its defined proportions as the available width changes."
        >
          <div className="infinity-doc-aspect-grid">
            <div className="infinity-doc-aspect-item">
              <AspectRatio ratio="square">
                <DemoContent label="1:1" />
              </AspectRatio>
              <span>Square</span>
              <small>1 / 1</small>
            </div>

            <div className="infinity-doc-aspect-item">
              <AspectRatio ratio="landscape">
                <DemoContent label="3:2" />
              </AspectRatio>
              <span>Landscape</span>
              <small>3 / 2</small>
            </div>

            <div className="infinity-doc-aspect-item">
              <AspectRatio ratio="standard">
                <DemoContent label="4:3" />
              </AspectRatio>
              <span>Standard</span>
              <small>4 / 3</small>
            </div>

            <div className="infinity-doc-aspect-item">
              <AspectRatio ratio="wide">
                <DemoContent label="16:9" />
              </AspectRatio>
              <span>Wide</span>
              <small>16 / 9</small>
            </div>

            <div className="infinity-doc-aspect-item">
              <AspectRatio ratio="ultrawide">
                <DemoContent label="21:9" />
              </AspectRatio>
              <span>Ultrawide</span>
              <small>21 / 9</small>
            </div>

            <div className="infinity-doc-aspect-item">
              <AspectRatio ratio="portrait">
                <DemoContent label="9:16" />
              </AspectRatio>
              <span>Portrait</span>
              <small>9 / 16</small>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Preset usage" code={presetCode} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Custom Ratios"
        description="Use a numeric value or a CSS aspect-ratio string when the built-in presets do not match your layout."
      >
        <DocsPreview
          title="Custom ratio examples"
          description="Numeric values represent width divided by height. String values support CSS aspect-ratio syntax."
        >
          <div className="infinity-doc-aspect-custom-grid">
            <div>
              <AspectRatio ratio="2 / 1">
                <DemoContent label="2:1" description="String ratio" />
              </AspectRatio>
              <span>2 / 1</span>
            </div>

            <div>
              <AspectRatio ratio={1.5}>
                <DemoContent label="1.5" description="Numeric ratio" />
              </AspectRatio>
              <span>1.5</span>
            </div>

            <div>
              <AspectRatio ratio="5 / 4">
                <DemoContent label="5:4" description="String ratio" />
              </AspectRatio>
              <span>5 / 4</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Custom ratio usage" code={customCode} />
      </DocsSection>

      <DocsSection
        number="03"
        title="Media Containers"
        description="Use AspectRatio to maintain consistent proportions around images, videos, and other media."
      >
        <DocsPreview
          title="Media container"
          description="The child media can fill the available area using width, height, and object-fit styles."
        >
          <div className="infinity-doc-aspect-media">
            <AspectRatio ratio="wide">
              <div className="infinity-doc-aspect-media-placeholder">
                <span>16:9</span>
                <small>Media preview area</small>
              </div>
            </AspectRatio>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Responsive media example" code={imageCode} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Overflow"
        description="Control how content behaves when it extends beyond the aspect-ratio container."
      >
        <DocsPreview
          title="Overflow behavior"
          description="Compare visible, hidden, and auto overflow settings."
        >
          <div className="infinity-doc-aspect-overflow-grid">
            <div>
              <AspectRatio ratio="square" overflow="visible">
                <div className="infinity-doc-aspect-overflow-content">
                  Visible content
                </div>
              </AspectRatio>
              <span>Visible</span>
            </div>

            <div>
              <AspectRatio ratio="square" overflow="hidden">
                <div className="infinity-doc-aspect-overflow-content">
                  Hidden overflow
                </div>
              </AspectRatio>
              <span>Hidden</span>
            </div>

            <div>
              <AspectRatio ratio="square" overflow="auto">
                <div className="infinity-doc-aspect-overflow-content">
                  Auto overflow content. This content is intentionally taller than the container.
                </div>
              </AspectRatio>
              <span>Auto</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock title="Overflow usage" code={overflowCode} />
      </DocsSection>

      <DocsSection
        number="05"
        title="Semantic Elements"
        description="Use the as prop to render a different HTML element while retaining the aspect-ratio behavior."
      >
        <DocsPreview
          title="Semantic wrapper"
          description="This example renders the container as a section element."
        >
          <AspectRatio
            as="section"
            ratio="wide"
            className="infinity-doc-aspect-semantic"
          >
            <DemoContent
              label="Semantic section"
              description="Rendered using the section element"
            />
          </AspectRatio>
        </DocsPreview>

        <DocsCodeBlock title="Semantic element usage" code={semanticCode} />
      </DocsSection>

      <DocsSection
        number="06"
        title="Implementation"
        description="Import AspectRatio from the Infinity UI package and wrap the content that should maintain a consistent proportion."
      >
        <DocsCodeBlock
          title="Basic implementation"
          code={`import { AspectRatio } from "@infinity/ui";

export function Example() {
  return (
    <AspectRatio ratio="wide">
      <div>
        Your content
      </div>
    </AspectRatio>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="API Reference"
        description="Available properties and their default values."
      >
        <DocsPropsTable
          props={aspectRatioProps}
          note="AspectRatio also accepts standard HTML attributes for the selected wrapper element, including id, title, role, and data attributes."
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Usage Guidelines"
        description="Recommendations for using AspectRatio consistently across interfaces."
      >
        <div className="infinity-doc-guidelines">
          <div>
            <strong>Use presets for common media</strong>
            <p>
              Prefer square, wide, landscape, or portrait for familiar image
              and video proportions.
            </p>
          </div>

          <div>
            <strong>Use custom ratios when needed</strong>
            <p>
              Use a numeric ratio or CSS ratio string for specialized
              layouts.
            </p>
          </div>

          <div>
            <strong>Choose overflow intentionally</strong>
            <p>
              Hidden is the default and is useful for media cropping. Use
              visible or auto when the content requires it.
            </p>
          </div>

          <div>
            <strong>Make media fill the container</strong>
            <p>
              For images and videos, use width and height of 100% with an
              appropriate object-fit setting when the media should fill the
              available area.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
