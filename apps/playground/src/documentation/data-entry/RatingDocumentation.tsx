
import { useState } from "react";
import { Rating } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const basicExample = `import { Rating } from "@infinity/ui";

export function BasicRating() {
  return <Rating />;
}`;

const controlledExample = `import { useState } from "react";
import { Rating } from "@infinity/ui";

export function ControlledRating() {
  const [rating, setRating] = useState(3);

  return (
    <Rating
      value={rating}
      onChange={setRating}
      showValue
    />
  );
}`;

const sizesExample = `import { Rating } from "@infinity/ui";

export function RatingSizes() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <Rating size="sm" defaultValue={3} />
      <Rating size="md" defaultValue={4} />
      <Rating size="lg" defaultValue={5} />
    </div>
  );
}`;

const maxExample = `import { Rating } from "@infinity/ui";

export function CustomRatingScale() {
  return (
    <Rating
      max={10}
      defaultValue={7}
      showValue
    />
  );
}`;

const halfExample = `import { Rating } from "@infinity/ui";

export function HalfRating() {
  return (
    <Rating
      allowHalf
      defaultValue={3.5}
      showValue
    />
  );
}`;

const readonlyExample = `import { Rating } from "@infinity/ui";

export function ReadOnlyRating() {
  return (
    <Rating
      value={4.5}
      allowHalf
      readOnly
      showValue
    />
  );
}`;

const disabledExample = `import { Rating } from "@infinity/ui";

export function DisabledRating() {
  return (
    <Rating
      defaultValue={3}
      disabled
      showValue
    />
  );
}`;

const clearExample = `import { Rating } from "@infinity/ui";

export function ClearableRating() {
  return (
    <Rating
      defaultValue={3}
      allowClear
      showValue
    />
  );
}`;

const valueExample = `import { Rating } from "@infinity/ui";

export function RatingWithValue() {
  return (
    <Rating
      defaultValue={4}
      showValue
      precision={1}
    />
  );
}`;

const colorExample = `import { Rating } from "@infinity/ui";

export function CustomRatingColor() {
  return (
    <Rating
      defaultValue={4}
      color="#16A34A"
      showValue
    />
  );
}`;

const labelsExample = `import { Rating } from "@infinity/ui";

export function RatingWithDescription() {
  return (
    <Rating
      label="Product quality"
      description="How would you rate the quality of this product?"
      helperText="Select a rating from 1 to 5 stars."
      defaultValue={4}
      showValue
    />
  );
}`;

const precisionExample = `import { Rating } from "@infinity/ui";

export function RatingPrecision() {
  return (
    <Rating
      value={3.456}
      precision={2}
      readOnly
      showValue
    />
  );
}`;

const props: DocsProp[] = [
  {
    name: "value",
    type: "number",
    defaultValue: "undefined",
    description: "Controlled rating value.",
  },
  {
    name: "defaultValue",
    type: "number",
    defaultValue: "0",
    description: "Initial rating for uncontrolled usage.",
  },
  {
    name: "onChange",
    type: "(value: number) => void",
    defaultValue: "undefined",
    description: "Called when the selected rating changes.",
  },
  {
    name: "max",
    type: "number",
    defaultValue: "5",
    description: "Maximum number of rating stars. Normalized to a whole number of at least one.",
  },
  {
    name: "allowHalf",
    type: "boolean",
    defaultValue: "false",
    description: "Allows pointer-based half-star selection.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents rating changes while keeping the current rating visible.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables rating interaction.",
  },
  {
    name: "allowClear",
    type: "boolean",
    defaultValue: "false",
    description: "Clicking the currently selected rating resets it to zero.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the visual size of the rating stars.",
  },
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Optional label displayed above the rating.",
  },
  {
    name: "description",
    type: "string",
    defaultValue: "undefined",
    description: "Optional descriptive text displayed below the label.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "undefined",
    description: "Optional helper text displayed below the rating.",
  },
  {
    name: "showValue",
    type: "boolean",
    defaultValue: "false",
    description: "Displays the current rating and maximum value.",
  },
  {
    name: "precision",
    type: "number",
    defaultValue: "1",
    description: "Number of decimal places displayed when showValue is enabled. Limited to 0–20.",
  },
  {
    name: "color",
    type: "string",
    defaultValue: '"#F59E0B"',
    description: "Custom color used for the filled stars.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the root element.",
  },
];

export default function RatingDocumentation() {
  const [rating, setRating] = useState(3);
  const [feedbackRating, setFeedbackRating] = useState(0);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Rating"
        description="A star-based rating component for collecting feedback, displaying scores, and allowing users to evaluate products or services."
        metadata={["Star rating", "Half-star support", "Custom colors"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="The default rating displays five interactive stars and starts with no selected rating."
      >
        <DocsPreview title="Basic rating">
          <Rating />
        </DocsPreview>
        <DocsCodeBlock title="Basic usage" code={basicExample} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Controlled Rating"
        description="Use value and onChange to manage the selected rating through React state."
      >
        <DocsPreview title="Controlled rating">
          <div style={{ display: "grid", gap: 12 }}>
            <Rating
              value={rating}
              onChange={setRating}
              showValue
            />
            <p style={{ fontSize: 13 }}>
              **Selected rating:** {rating} / 5
            </p>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Controlled component" code={controlledExample} />
      </DocsSection>

      <DocsSection
        number="03"
        title="Sizes"
        description="Three size options are available for different interface layouts."
      >
        <DocsPreview title="Available sizes">
          <div style={{ display: "grid", gap: 20 }}>
            <div>
              <p style={{ fontSize: 13, marginBottom: 8 }}>Small</p>
              <Rating size="sm" defaultValue={3} />
            </div>
            <div>
              <p style={{ fontSize: 13, marginBottom: 8 }}>Medium</p>
              <Rating size="md" defaultValue={4} />
            </div>
            <div>
              <p style={{ fontSize: 13, marginBottom: 8 }}>Large</p>
              <Rating size="lg" defaultValue={5} />
            </div>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Size variants" code={sizesExample} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Custom Maximum Rating"
        description="Use max to change the total number of stars."
      >
        <DocsPreview title="Ten-star rating">
          <Rating
            max={10}
            defaultValue={7}
            showValue
          />
        </DocsPreview>
        <DocsCodeBlock title="Custom maximum" code={maxExample} />
      </DocsSection>

      <DocsSection
        number="05"
        title="Half-Star Ratings"
        description="Enable allowHalf to select half-star values using pointer position."
      >
        <DocsPreview title="Half-star rating">
          <div style={{ display: "grid", gap: 16 }}>
            <Rating
              allowHalf
              defaultValue={3.5}
              showValue
            />
            <Rating
              allowHalf
              defaultValue={4.5}
              showValue
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Half-star support" code={halfExample} />
      </DocsSection>

      <DocsSection
        number="06"
        title="Read-Only Rating"
        description="Use readOnly to display a rating without allowing users to change it."
      >
        <DocsPreview title="Read-only examples">
          <div style={{ display: "grid", gap: 16 }}>
            <Rating
              value={4.5}
              allowHalf
              readOnly
              showValue
            />
            <Rating
              value={3}
              readOnly
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Read-only rating" code={readonlyExample} />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled State"
        description="Use disabled to prevent interaction with the rating component."
      >
        <DocsPreview title="Disabled rating">
          <Rating
            defaultValue={3}
            disabled
            showValue
          />
        </DocsPreview>
        <DocsCodeBlock title="Disabled rating" code={disabledExample} />
      </DocsSection>

      <DocsSection
        number="08"
        title="Clearable Rating"
        description="Enable allowClear to reset the rating to zero by clicking the currently selected value again."
      >
        <DocsPreview title="Click selected rating again to clear">
          <Rating
            defaultValue={3}
            allowClear
            showValue
          />
        </DocsPreview>
        <DocsCodeBlock title="Allow clearing" code={clearExample} />
      </DocsSection>

      <DocsSection
        number="09"
        title="Display Rating Value"
        description="Enable showValue to display the current rating alongside the maximum value."
      >
        <DocsPreview title="Rating with value">
          <div style={{ display: "grid", gap: 16 }}>
            <Rating
              defaultValue={4}
              showValue
            />
            <Rating
              defaultValue={2}
              showValue
              precision={0}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Show rating value" code={valueExample} />
      </DocsSection>

      <DocsSection
        number="10"
        title="Custom Rating Color"
        description="Use color to customize the fill color of the rating stars."
      >
        <DocsPreview title="Different rating colors">
          <div style={{ display: "grid", gap: 16 }}>
            <Rating defaultValue={4} color="#16A34A" />
            <Rating defaultValue={3} color="#2563EB" />
            <Rating defaultValue={5} color="#DB2777" />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Custom color" code={colorExample} />
      </DocsSection>

      <DocsSection
        number="11"
        title="Labels and Helper Text"
        description="Add context and instructions to help users understand what they are rating."
      >
        <DocsPreview title="Rating with description">
          <Rating
            label="Product quality"
            description="How would you rate the quality of this product?"
            helperText="Select a rating from 1 to 5 stars."
            defaultValue={4}
            showValue
          />
        </DocsPreview>
        <DocsCodeBlock title="Rating labels" code={labelsExample} />
      </DocsSection>

      <DocsSection
        number="12"
        title="Value Precision"
        description="Use precision to control the number of decimal places displayed with showValue."
      >
        <DocsPreview title="Different precision values">
          <div style={{ display: "grid", gap: 16 }}>
            <Rating
              value={3.456}
              precision={0}
              readOnly
              showValue
            />
            <Rating
              value={3.456}
              precision={1}
              readOnly
              showValue
            />
            <Rating
              value={3.456}
              precision={2}
              readOnly
              showValue
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Value precision" code={precisionExample} />
      </DocsSection>

      <DocsSection
        number="13"
        title="Interactive Feedback Example"
        description="A practical example of collecting a user's rating."
      >
        <DocsPreview title="Submit a rating">
          <div style={{ display: "grid", gap: 12 }}>
            <p style={{ fontSize: 14 }}>
              How would you rate your experience?
            </p>
            <Rating
              value={feedbackRating}
              onChange={setFeedbackRating}
              showValue
              allowClear
            />
            <p style={{ fontSize: 13 }}>
              {feedbackRating > 0
                ? `You selected ${feedbackRating} out of 5 stars.`
                : "Please select a rating."}
            </p>
          </div>
        </DocsPreview>
      </DocsSection>

      <DocsSection
        number="14"
        title="API Reference"
        description="Complete list of Rating properties."
      >
        <DocsPropsTable props={props} />
      </DocsSection>

      <DocsSection
        number="15"
        title="Usage Guidelines"
        description="Recommendations for using the Rating component effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Choose a suitable rating scale</strong>
            <p>
              Use the default five-star scale for familiar feedback
              experiences or configure max for other scoring systems.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use half-star support when needed</strong>
            <p>
              Enable allowHalf when more granular ratings are useful.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Distinguish read-only and disabled states</strong>
            <p>
              Use readOnly for displaying existing ratings and disabled
              when the component should be unavailable for interaction.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Provide clear rating context</strong>
            <p>
              Use label and description to explain what users are
              evaluating.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Keep color readable</strong>
            <p>
              Choose a color that remains visible against the
              component background.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
