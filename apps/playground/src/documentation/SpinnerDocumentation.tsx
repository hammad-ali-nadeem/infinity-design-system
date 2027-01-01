
import { Spinner } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

const spinnerProps: DocsProp[] = [
  {
    name: "size",
    type: '"sm" | "md" | "lg" | "xl"',
    defaultValue: '"md"',
    description: "Controls the overall spinner dimensions.",
  },
  {
    name: "variant",
    type: '"primary" | "current" | "white"',
    defaultValue: '"primary"',
    description: "Controls the spinner color style.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: '"Loading"',
    description: "Accessible label announced by assistive technology.",
  },
  {
    name: "thickness",
    type: "number",
    defaultValue: "3",
    description: "Controls the SVG circle stroke thickness.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class names.",
  },
];

export default function SpinnerDocumentation() {
  return (
    <div className="infinity-component-doc">
      <DocsPageHeader
        category="Feedback"
        title="Spinner"
        description="Indicate ongoing activity and loading operations with a lightweight animated circular indicator."
        metadata={["4 sizes", "3 variants", "Custom thickness"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Spinner provides a visual loading indicator for operations where the completion time is unknown."
      >
        <DocsPreview
          title="Basic spinner"
          description="The default spinner uses medium size and the primary color variant."
        >
          <div className="infinity-doc-spinner-row">
            <Spinner />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic usage"
          code={`import { Spinner } from "@infinity/ui";

<Spinner />`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Sizes"
        description="Choose from four sizes to fit different interface contexts."
      >
        <DocsPreview
          title="Available sizes"
          description="Small, medium, large, and extra-large spinners."
        >
          <div className="infinity-doc-spinner-row infinity-doc-spinner-sizes">
            <div className="infinity-doc-spinner-item">
              <Spinner size="sm" />
              <span>Small</span>
            </div>

            <div className="infinity-doc-spinner-item">
              <Spinner size="md" />
              <span>Medium</span>
            </div>

            <div className="infinity-doc-spinner-item">
              <Spinner size="lg" />
              <span>Large</span>
            </div>

            <div className="infinity-doc-spinner-item">
              <Spinner size="xl" />
              <span>Extra Large</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Size examples"
          code={`<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />
<Spinner size="xl" />`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Color variants"
        description="Use the available variants to adapt the spinner to different backgrounds and visual contexts."
      >
        <DocsPreview
          title="Available variants"
          description="Primary, current, and white color treatments."
        >
          <div className="infinity-doc-spinner-variants">
            <div className="infinity-doc-spinner-variant">
              <Spinner variant="primary" size="lg" />
              <span>Primary</span>
            </div>

            <div className="infinity-doc-spinner-variant">
              <Spinner variant="current" size="lg" />
              <span>Current</span>
            </div>

            <div className="infinity-doc-spinner-variant infinity-doc-spinner-dark">
              <Spinner variant="white" size="lg" />
              <span>White</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Variant examples"
          code={`<Spinner variant="primary" />
<Spinner variant="current" />
<Spinner variant="white" />`}
        />

        <div className="infinity-doc-api-note">
          The white variant is best suited to dark backgrounds where
          a white loading indicator provides sufficient contrast.
        </div>
      </DocsSection>

      <DocsSection
        number="04"
        title="Custom thickness"
        description="Adjust the spinner stroke thickness to change the visual weight of the circular indicator."
      >
        <DocsPreview
          title="Thickness variations"
          description="Compare different SVG stroke thickness values."
        >
          <div className="infinity-doc-spinner-row infinity-doc-spinner-sizes">
            <div className="infinity-doc-spinner-item">
              <Spinner size="xl" thickness={1.5} />
              <span>1.5</span>
            </div>

            <div className="infinity-doc-spinner-item">
              <Spinner size="xl" thickness={2} />
              <span>2</span>
            </div>

            <div className="infinity-doc-spinner-item">
              <Spinner size="xl" thickness={3} />
              <span>3</span>
            </div>

            <div className="infinity-doc-spinner-item">
              <Spinner size="xl" thickness={5} />
              <span>5</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Thickness examples"
          code={`<Spinner size="xl" thickness={1.5} />
<Spinner size="xl" thickness={2} />
<Spinner size="xl" thickness={3} />
<Spinner size="xl" thickness={5} />`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Custom accessibility label"
        description="Provide a meaningful label to describe the loading operation to assistive technology."
      >
        <DocsPreview
          title="Loading labels"
          description="The label is used as the accessible status name."
        >
          <div className="infinity-doc-spinner-list">
            <div className="infinity-doc-spinner-example">
              <Spinner label="Loading dashboard" />
              <span>Loading dashboard</span>
            </div>

            <div className="infinity-doc-spinner-example">
              <Spinner label="Saving changes" />
              <span>Saving changes</span>
            </div>

            <div className="infinity-doc-spinner-example">
              <Spinner label="Uploading files" />
              <span>Uploading files</span>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom label example"
          code={`<Spinner label="Loading dashboard" />

<Spinner label="Saving changes" />

<Spinner label="Uploading files" />`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Combining properties"
        description="Combine size, variant, thickness, and label to suit a specific loading context."
      >
        <DocsPreview
          title="Custom configuration"
          description="A larger spinner with a thicker stroke and descriptive label."
        >
          <div className="infinity-doc-spinner-row">
            <Spinner
              size="xl"
              variant="primary"
              thickness={4}
              label="Loading application"
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Combined properties"
          code={`<Spinner
  size="xl"
  variant="primary"
  thickness={4}
  label="Loading application"
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="API reference"
        description="Properties supported by the Spinner component."
      >
        <DocsPropsTable props={spinnerProps} />

        <div className="infinity-doc-api-note">
          Spinner also supports standard HTML span attributes through
          HTMLAttributes&lt;HTMLSpanElement&gt;.
        </div>
      </DocsSection>

      <DocsSection
        number="08"
        title="Usage guidelines"
        description="Recommendations for using loading indicators effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use for ongoing operations</strong>
            <p>
              Use Spinner when an operation is in progress and its
              completion percentage is unknown.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Choose an appropriate size</strong>
            <p>
              Use smaller spinners for compact controls and larger
              spinners for prominent loading areas.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide descriptive labels</strong>
            <p>
              Describe the loading operation with the label property
              so assistive technology can communicate its purpose.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Maintain sufficient contrast</strong>
            <p>
              Choose a variant that remains visible against its
              background.
            </p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Avoid unnecessary loading indicators</strong>
            <p>
              Show a spinner only when users need feedback that an
              operation is actually taking place.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
