
import { InfinityIcon } from "@infinity/icons";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";

export default function IconCustomizationDocumentation() {
  return (
    <div className="icon-customization-documentation">
      <DocsPageHeader
        category="Icons"
        title="Icon Customization"
        description="Customize Infinity icons using CSS sizes, colors, classes, and inline styles."
        metadata={[
          "CSS customization",
          "Inline styling",
          "Theme integration",
        ]}
      />

      <DocsSection
        number="01"
        title="Custom sizes"
        description="Use pixel, rem, em, or other valid CSS font-size values."
      >
        <DocsPreview title="Custom size examples">
          <div className="icon-customization-size-demo">
            <div>
              <InfinityIcon
                name="infinity-star"
                size="16px"
              />
              <span>16px</span>
            </div>
            <div>
              <InfinityIcon
                name="infinity-star"
                size="24px"
              />
              <span>24px</span>
            </div>
            <div>
              <InfinityIcon
                name="infinity-star"
                size="36px"
              />
              <span>36px</span>
            </div>
            <div>
              <InfinityIcon
                name="infinity-star"
                size="3rem"
              />
              <span>3rem</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom font sizes"
          code={`<InfinityIcon name="infinity-star" size="16px" />
<InfinityIcon name="infinity-star" size="24px" />
<InfinityIcon name="infinity-star" size="36px" />
<InfinityIcon name="infinity-star" size="3rem" />`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Custom colors"
        description="Use CSS color values such as hex, RGB, HSL, or named colors."
      >
        <DocsPreview title="Color variations">
          <div className="icon-customization-color-grid">
            <InfinityIcon
              name="infinity-palette"
              size="2.5rem"
              color="#7C3AED"
            />
            <InfinityIcon
              name="infinity-palette"
              size="2.5rem"
              color="rgb(22, 163, 74)"
            />
            <InfinityIcon
              name="infinity-palette"
              size="2.5rem"
              color="hsl(200, 90%, 45%)"
            />
            <InfinityIcon
              name="infinity-palette"
              size="2.5rem"
              color="orange"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="CSS color formats"
          code={`<InfinityIcon name="infinity-palette" color="#7C3AED" />
<InfinityIcon name="infinity-palette" color="rgb(22, 163, 74)" />
<InfinityIcon name="infinity-palette" color="hsl(200, 90%, 45%)" />
<InfinityIcon name="infinity-palette" color="orange" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="CSS classes"
        description="Use className to apply reusable custom CSS rules."
      >
        <DocsPreview title="Class customization">
          <div className="icon-customization-class-demo">
            <InfinityIcon
              name="infinity-sparkles"
              className="icon-customization-highlight"
            />
            <InfinityIcon
              name="infinity-heart"
              className="icon-customization-pulse"
            />
            <InfinityIcon
              name="infinity-star"
              className="icon-customization-large"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="React"
          code={`<InfinityIcon
  name="infinity-sparkles"
  className="my-highlight-icon"
/>

<InfinityIcon
  name="infinity-heart"
  className="my-heart-icon"
/>`}
        />

        <DocsCodeBlock
          title="CSS"
          code={`.my-highlight-icon {
  color: #7c3aed;
  font-size: 32px;
}

.my-heart-icon {
  color: #dc2626;
  font-size: 28px;
}`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Inline styles"
        description="Use the style property to provide additional CSSProperties. The component's size and color properties are applied after the supplied style object."
      >
        <DocsPreview title="Inline styling">
          <div className="icon-customization-inline-demo">
            <InfinityIcon
              name="infinity-sparkles"
              size="2.5rem"
              color="#7C3AED"
              style={{
                background: "#F3E8FF",
                padding: "12px",
                borderRadius: "12px",
              }}
            />

            <InfinityIcon
              name="infinity-check"
              size="2.5rem"
              color="#16A34A"
              style={{
                border: "2px solid currentColor",
                padding: "8px",
                borderRadius: "50%",
              }}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Inline styles example"
          code={`<InfinityIcon
  name="infinity-sparkles"
  size="2.5rem"
  color="#7C3AED"
  style={{
    background: "#F3E8FF",
    padding: "12px",
    borderRadius: "12px",
  }}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Theme-aware icons"
        description="Use currentColor to make icons inherit the text color from their parent. This works naturally with light and dark themes."
      >
        <DocsPreview title="Inherited colors">
          <div className="icon-customization-theme-demo">
            <div className="icon-customization-theme-light">
              <InfinityIcon
                name="infinity-sun"
                size="2rem"
              />
              <span>Light theme</span>
            </div>

            <div className="icon-customization-theme-dark">
              <InfinityIcon
                name="infinity-moon"
                size="2rem"
              />
              <span>Dark theme</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Inherit parent text color"
          code={`<div className="theme-container">
  <InfinityIcon
    name="infinity-sun"
    color="currentColor"
  />
</div>`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Combining customization options"
        description="Combine icon size, color, className, and inline styles to create the visual treatment required by your interface."
      >
        <DocsPreview title="Combined example">
          <div className="icon-customization-combined-demo">
            <InfinityIcon
              name="infinity-badge-check"
              size="42px"
              color="#15803D"
              className="icon-customization-combined"
              style={{
                background: "#DCFCE7",
                padding: "14px",
                borderRadius: "16px",
                boxShadow: "0 4px 12px rgba(21, 128, 61, 0.12)",
              }}
              label="Verified"
            />
            <div>
              <strong>Verified account</strong>
              <span>Custom size, color, background and shadow.</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Combined customization"
          code={`<InfinityIcon
  name="infinity-badge-check"
  size="42px"
  color="#15803D"
  className="verified-icon"
  style={{
    background: "#DCFCE7",
    padding: "14px",
    borderRadius: "16px",
    boxShadow: "0 4px 12px rgba(21, 128, 61, 0.12)",
  }}
  label="Verified"
/>`}
        />
      </DocsSection>
    </div>
  );
}
