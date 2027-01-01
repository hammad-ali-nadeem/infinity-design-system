
import { Image } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const sampleImage =
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900";

const imageProps: DocsProp[] = [
  {
    name: "src",
    type: "string",
    defaultValue: "undefined",
    description: "Image source URL. Inherited from the native img element.",
  },
  {
    name: "alt",
    type: "string",
    defaultValue: '""',
    description: "Alternative text describing the image.",
  },
  {
    name: "aspectRatio",
    type: "number | string",
    defaultValue: "undefined",
    description: "Sets the aspect ratio of the image wrapper.",
  },
  {
    name: "fit",
    type: '"cover" | "contain" | "fill" | "none" | "scale-down"',
    defaultValue: '"cover"',
    description: "Controls how the image fits inside its wrapper.",
  },
  {
    name: "radius",
    type: '"none" | "sm" | "md" | "lg" | "xl" | "full" | number | string',
    defaultValue: '"md"',
    description: "Controls wrapper border radius. Numbers are interpreted as pixels.",
  },
  {
    name: "fallback",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Custom content displayed when the image fails to load.",
  },
  {
    name: "placeholder",
    type: "ReactNode",
    defaultValue: "undefined",
    description: "Custom content displayed while the image is loading.",
  },
  {
    name: "showLoading",
    type: "boolean",
    defaultValue: "true",
    description: "Controls whether the loading placeholder is displayed.",
  },
  {
    name: "wrapperClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class applied to the image wrapper.",
  },
  {
    name: "wrapperStyle",
    type: "CSSProperties",
    defaultValue: "undefined",
    description: "Inline styles applied to the image wrapper.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional CSS class applied to the img element.",
  },
  {
    name: "style",
    type: "CSSProperties",
    defaultValue: "undefined",
    description: "Inline styles applied to the img element.",
  },
  {
    name: "loading",
    type: '"eager" | "lazy"',
    defaultValue: '"lazy"',
    description: "Native browser image loading behavior.",
  },
  {
    name: "onLoad",
    type: "ReactEventHandler<HTMLImageElement>",
    defaultValue: "undefined",
    description: "Native image load event callback.",
  },
  {
    name: "onError",
    type: "ReactEventHandler<HTMLImageElement>",
    defaultValue: "undefined",
    description: "Native image error event callback.",
  },
];

export default function ImageDocumentation() {
  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Display"
        title="Image"
        description="A flexible image component with configurable sizing, fitting, rounded corners, loading placeholders, and error fallbacks."
        metadata={["Responsive", "Loading State", "Error Handling"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Render an image with a source URL and alternative text. The component uses lazy loading by default."
      >
        <DocsPreview title="Basic image">
          <div className="infinity-doc-image-basic">
            <Image
              src={sampleImage}
              alt="Mountain landscape beside a lake"
              aspectRatio="16 / 9"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic Image"
          code={`import { Image } from "@infinity/ui";

export function ImageExample() {
  return (
    <Image
      src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900"
      alt="Mountain landscape beside a lake"
      aspectRatio="16 / 9"
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Image Fit"
        description="Use the fit property to control how an image is displayed inside its wrapper."
      >
        <DocsPreview title="Available fit modes">
          <div className="infinity-doc-image-fit-grid">
            {(
              [
                "cover",
                "contain",
                "fill",
                "none",
                "scale-down",
              ] as const
            ).map((fit) => (
              <div className="infinity-doc-image-demo" key={fit}>
                <Image
                  src={sampleImage}
                  alt={`Image using ${fit} fit`}
                  aspectRatio="4 / 3"
                  fit={fit}
                  radius="md"
                />
                <span>{fit}</span>
              </div>
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Fit Options"
          code={`<Image src={imageUrl} alt="Landscape" fit="cover" />

<Image src={imageUrl} alt="Landscape" fit="contain" />

<Image src={imageUrl} alt="Landscape" fit="fill" />

<Image src={imageUrl} alt="Landscape" fit="none" />

<Image src={imageUrl} alt="Landscape" fit="scale-down" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Aspect Ratio"
        description="Set a consistent wrapper ratio for thumbnails, banners, cards, and other image layouts."
      >
        <DocsPreview title="Aspect ratio examples">
          <div className="infinity-doc-image-ratio-grid">
            {[
              { ratio: "1 / 1", label: "Square" },
              { ratio: "4 / 3", label: "Standard" },
              { ratio: "16 / 9", label: "Widescreen" },
              { ratio: "3 / 2", label: "Landscape" },
            ].map((item) => (
              <div key={item.ratio} className="infinity-doc-image-demo">
                <Image
                  src={sampleImage}
                  alt={`${item.label} image`}
                  aspectRatio={item.ratio}
                />
                <span>
                  {item.label} ({item.ratio})
                </span>
              </div>
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Aspect Ratio"
          code={`<Image
  src={imageUrl}
  alt="Square image"
  aspectRatio="1 / 1"
/>

<Image
  src={imageUrl}
  alt="Widescreen image"
  aspectRatio="16 / 9"
/>

// Numeric ratios are also supported.
<Image
  src={imageUrl}
  alt="Landscape image"
  aspectRatio={1.5}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Border Radius"
        description="Choose a predefined radius or provide a custom radius value."
      >
        <DocsPreview title="Radius options">
          <div className="infinity-doc-image-radius-grid">
            {(
              [
                "none",
                "sm",
                "md",
                "lg",
                "xl",
                "full",
              ] as const
            ).map((radius) => (
              <div className="infinity-doc-image-demo" key={radius}>
                <Image
                  src={sampleImage}
                  alt={`Image with ${radius} radius`}
                  aspectRatio="1 / 1"
                  radius={radius}
                />
                <span>{radius}</span>
              </div>
            ))}
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Radius Examples"
          code={`<Image src={imageUrl} alt="Image" radius="none" />

<Image src={imageUrl} alt="Image" radius="sm" />

<Image src={imageUrl} alt="Image" radius="md" />

<Image src={imageUrl} alt="Image" radius="lg" />

<Image src={imageUrl} alt="Image" radius="xl" />

<Image src={imageUrl} alt="Image" radius="full" />

// Custom radius in pixels
<Image src={imageUrl} alt="Image" radius={24} />

// Custom CSS radius
<Image src={imageUrl} alt="Image" radius="20px" />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Loading Placeholder"
        description="The component displays a skeleton placeholder while an image is loading. You can also provide custom placeholder content or disable the loading state."
      >
        <DocsPreview title="Default loading behavior">
          <div className="infinity-doc-image-basic">
            <Image
              src={sampleImage}
              alt="Landscape with loading placeholder"
              aspectRatio="16 / 9"
            />
          </div>
        </DocsPreview>

        <DocsPreview title="Custom placeholder">
          <div className="infinity-doc-image-basic">
            <Image
              src={sampleImage}
              alt="Landscape with custom placeholder"
              aspectRatio="16 / 9"
              placeholder={
                <div className="infinity-doc-image-custom-placeholder">
                  Loading image...
                </div>
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Loading Options"
          code={`// Default skeleton placeholder
<Image
  src={imageUrl}
  alt="Landscape"
/>

// Custom placeholder
<Image
  src={imageUrl}
  alt="Landscape"
  placeholder={<div>Loading image...</div>}
/>

// Disable loading placeholder
<Image
  src={imageUrl}
  alt="Landscape"
  showLoading={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Error Fallback"
        description="When an image fails to load, the component displays a default unavailable state. Provide your own fallback when needed."
      >
        <DocsPreview title="Default fallback">
          <div className="infinity-doc-image-basic">
            <Image
              src="https://example.invalid/non-existent-image.jpg"
              alt="Unavailable image"
              aspectRatio="16 / 9"
            />
          </div>
        </DocsPreview>

        <DocsPreview title="Custom fallback">
          <div className="infinity-doc-image-basic">
            <Image
              src="https://example.invalid/custom-fallback.jpg"
              alt="Unavailable product image"
              aspectRatio="16 / 9"
              fallback={
                <div className="infinity-doc-image-custom-fallback">
                  <strong>Product image unavailable</strong>
                  <span>Please try again later.</span>
                </div>
              }
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Fallback Examples"
          code={`// Default error fallback
<Image
  src="/images/missing-image.jpg"
  alt="Product image"
/>

// Custom error fallback
<Image
  src="/images/missing-image.jpg"
  alt="Product image"
  fallback={
    <div>
      <strong>Image unavailable</strong>
      <span>Please try again later.</span>
    </div>
  }
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Wrapper Styling"
        description="Use wrapperClassName and wrapperStyle to customize the outer image container independently of the image element."
      >
        <DocsPreview title="Custom wrapper styling">
          <div className="infinity-doc-image-basic">
            <Image
              src={sampleImage}
              alt="Landscape with custom wrapper styling"
              aspectRatio="16 / 9"
              wrapperStyle={{
                border: "4px solid var(--infinity-color-border, #d1d5db)",
                padding: "6px",
                background: "#ffffff",
              }}
              wrapperClassName="infinity-doc-image-custom-wrapper"
              radius="lg"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Wrapper Styling"
          code={`<Image
  src={imageUrl}
  alt="Landscape"
  aspectRatio="16 / 9"
  wrapperClassName="custom-image-wrapper"
  wrapperStyle={{
    border: "4px solid #d1d5db",
    padding: "6px",
    background: "#ffffff",
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Image Element Styling"
        description="The className and style properties apply directly to the underlying img element. Native image attributes and event handlers are also supported."
      >
        <DocsPreview title="Custom image styling">
          <div className="infinity-doc-image-basic">
            <Image
              src={sampleImage}
              alt="Landscape with image styling"
              aspectRatio="16 / 9"
              className="infinity-doc-image-element-custom"
              style={{
                objectPosition: "center 60%",
              }}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Image Styling and Attributes"
          code={`<Image
  src={imageUrl}
  alt="Landscape"
  aspectRatio="16 / 9"
  className="my-image"
  style={{
    objectPosition: "center 60%",
  }}
  loading="eager"
  onLoad={() => console.log("Image loaded")}
  onError={() => console.log("Image failed")}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="API Reference"
        description="Properties supported by the Image component."
      >
        <DocsPropsTable props={imageProps} />

        <div className="infinity-doc-api-note">
          <strong>Native HTML image attributes</strong>
          <p>
            ImageProps extends the native image attributes, except width and
            height. Properties such as srcSet, sizes, decoding, crossOrigin,
            referrerPolicy, and event handlers are also supported.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="10"
        title="Usage Guidelines"
        description="Recommended practices when using images throughout your application."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Provide meaningful alternative text</strong>
            <p>
              Use descriptive alt text for informative images. Use an empty
              alt value for purely decorative images.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use aspect ratios consistently</strong>
            <p>
              Define aspect ratios when displaying images in grids, cards,
              galleries, and product listings.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use lazy loading where appropriate</strong>
            <p>
              Lazy loading is enabled by default. Use loading="eager" for
              images that need to load immediately.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide useful fallbacks</strong>
            <p>
              Consider custom fallback content for product images, avatars,
              and other important visual content.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use fit according to the content</strong>
            <p>
              Cover works well for visual cards, while contain is useful
              when the entire image must remain visible.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
