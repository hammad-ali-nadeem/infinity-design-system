
import { useState } from "react";
import { TagsInput } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const basicExample = `import { TagsInput } from "@infinity/ui";

export function BasicTagsInput() {
  return (
    <TagsInput
      placeholder="Add a tag..."
    />
  );
}`;

const sizesExample = `import { TagsInput } from "@infinity/ui";

export function TagsInputSizes() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <TagsInput size="sm" placeholder="Small tags..." />
      <TagsInput size="md" placeholder="Medium tags..." />
      <TagsInput size="lg" placeholder="Large tags..." />
    </div>
  );
}`;

const controlledExample = `import { useState } from "react";
import { TagsInput } from "@infinity/ui";

export function ControlledTagsInput() {
  const [tags, setTags] = useState<string[]>([
    "React",
    "TypeScript",
  ]);

  return (
    <TagsInput
      value={tags}
      onValueChange={setTags}
      placeholder="Add another tag..."
    />
  );
}`;

const callbacksExample = `import { TagsInput } from "@infinity/ui";

export function TagsInputCallbacks() {
  return (
    <TagsInput
      onValueChange={(tags) => {
        console.log("Current tags:", tags);
      }}
      onTagAdd={(tag) => {
        console.log("Added:", tag);
      }}
      onTagRemove={(tag) => {
        console.log("Removed:", tag);
      }}
    />
  );
}`;

const validationExample = `import { TagsInput } from "@infinity/ui";

export function ValidatedTagsInput() {
  return (
    <TagsInput
      validateTag={(tag) => tag.length >= 3}
      placeholder="Enter tags (minimum 3 characters)..."
    />
  );
}`;

const maxTagsExample = `import { TagsInput } from "@infinity/ui";

export function LimitedTagsInput() {
  return (
    <TagsInput
      defaultValue={["React", "TypeScript"]}
      maxTags={5}
      placeholder="Add up to 5 tags..."
    />
  );
}`;

const duplicateExample = `import { TagsInput } from "@infinity/ui";

export function DuplicateTagsInput() {
  return (
    <TagsInput
      allowDuplicates
      placeholder="Duplicate tags are allowed..."
    />
  );
}`;

const separatorsExample = `import { TagsInput } from "@infinity/ui";

export function CustomSeparators() {
  return (
    <TagsInput
      separatorKeys={["Enter", ";"]}
      placeholder="Press Enter or semicolon to add..."
    />
  );
}`;

const pasteExample = `import { TagsInput } from "@infinity/ui";

export function PasteTagsInput() {
  return (
    <TagsInput
      placeholder="Paste comma-separated tags..."
    />
  );
}

// Pasting this text:
// React, TypeScript, Next.js
//
// Adds three separate tags.`;

const blurExample = `import { TagsInput } from "@infinity/ui";

export function AddOnBlurExample() {
  return (
    <TagsInput
      addOnBlur
      placeholder="Type a tag and click outside..."
    />
  );
}`;

const disabledExample = `import { TagsInput } from "@infinity/ui";

export function DisabledTagsInput() {
  return (
    <TagsInput
      disabled
      defaultValue={["React", "TypeScript"]}
    />
  );
}`;

const props: DocsProp[] = [
  {
    name: "value",
    type: "string[]",
    defaultValue: "undefined",
    description: "Controlled list of selected tags.",
  },
  {
    name: "defaultValue",
    type: "string[]",
    defaultValue: "[]",
    description: "Initial tags for uncontrolled usage.",
  },
  {
    name: "onValueChange",
    type: "(tags: string[]) => void",
    defaultValue: "undefined",
    description: "Called when the complete tag list changes.",
  },
  {
    name: "onTagAdd",
    type: "(tag: string) => void",
    defaultValue: "undefined",
    description: "Called separately for each successfully added tag.",
  },
  {
    name: "onTagRemove",
    type: "(tag: string) => void",
    defaultValue: "undefined",
    description: "Called when a tag is removed, including when all tags are cleared.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the size of the tags input.",
  },
  {
    name: "maxTags",
    type: "number",
    defaultValue: "undefined",
    description: "Maximum number of tags allowed.",
  },
  {
    name: "allowDuplicates",
    type: "boolean",
    defaultValue: "false",
    description: "Allows tags with duplicate text. Duplicate comparison is case-insensitive when disabled.",
  },
  {
    name: "addOnBlur",
    type: "boolean",
    defaultValue: "false",
    description: "Adds the current input text as a tag when the input loses focus.",
  },
  {
    name: "separatorKeys",
    type: "string[]",
    defaultValue: '["Enter", ","]',
    description: "Keyboard keys that add the current input text as a tag.",
  },
  {
    name: "validateTag",
    type: "(tag: string) => boolean",
    defaultValue: "undefined",
    description: "Optional validation function. A tag is added only when it returns true.",
  },
  {
    name: "clearable",
    type: "boolean",
    defaultValue: "true",
    description: "Displays a control to remove all tags.",
  },
  {
    name: "clearAllLabel",
    type: "string",
    defaultValue: '"Clear all tags"',
    description: "Accessible label for the clear-all button.",
  },
  {
    name: "placeholder",
    type: "string",
    defaultValue: '"Enter a value and press Enter..."',
    description: "Placeholder displayed when no tags have been entered.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables tag entry and removal.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the root element.",
  },
  {
    name: "id",
    type: "string",
    defaultValue: "generated",
    description: "ID applied to the internal input element.",
  },
  {
    name: "dropdownClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Declared in the component API; currently not applied by the implementation.",
  },
];

export default function TagsInputDocumentation() {
  const [controlledTags, setControlledTags] = useState<string[]>([
    "React",
    "TypeScript",
  ]);

  const [eventTags, setEventTags] = useState<string[]>([]);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Tags Input"
        description="A flexible input component for entering, managing, validating, and removing multiple tags within a single field."
        metadata={["Multiple values", "Keyboard support", "Tag validation"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Enter a value and press Enter or comma to create a tag. Each tag can be removed individually."
      >
        <DocsPreview title="Basic tags input">
          <TagsInput placeholder="Add a technology..." />
        </DocsPreview>
        <DocsCodeBlock title="Basic usage" code={basicExample} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Sizes"
        description="Three size options are available to match different form layouts."
      >
        <DocsPreview title="Available sizes">
          <div style={{ display: "grid", gap: 16, width: "100%", maxWidth: 520 }}>
            <TagsInput size="sm" defaultValue={["Small", "Tags"]} />
            <TagsInput size="md" defaultValue={["Medium", "Tags"]} />
            <TagsInput size="lg" defaultValue={["Large", "Tags"]} />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Size variants" code={sizesExample} />
      </DocsSection>

      <DocsSection
        number="03"
        title="Controlled Tags"
        description="Use value and onValueChange when the parent component needs to manage the selected tags."
      >
        <DocsPreview title="Controlled example">
          <div style={{ display: "grid", gap: 12, width: "100%", maxWidth: 520 }}>
            <TagsInput
              value={controlledTags}
              onValueChange={setControlledTags}
              placeholder="Add another technology..."
            />
            <div style={{ fontSize: 13 }}>
              **Current tags:** {controlledTags.length ? controlledTags.join(", ") : "None"}
            </div>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Controlled component" code={controlledExample} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Uncontrolled Tags"
        description="Use defaultValue to provide an initial tag list without managing its state externally."
      >
        <DocsPreview title="Initial tags">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <TagsInput
              defaultValue={["Frontend", "Backend", "Full Stack"]}
              placeholder="Add a skill..."
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Using defaultValue"
          code={`import { TagsInput } from "@infinity/ui";

export function InitialTags() {
  return (
    <TagsInput
      defaultValue={["Frontend", "Backend", "Full Stack"]}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Tag Events"
        description="Listen for changes to the complete tag list, individual additions, and individual removals."
      >
        <DocsPreview title="Event callbacks">
          <div style={{ display: "grid", gap: 12, width: "100%", maxWidth: 520 }}>
            <TagsInput
              value={eventTags}
              onValueChange={setEventTags}
              onTagAdd={(tag) => console.log("Added:", tag)}
              onTagRemove={(tag) => console.log("Removed:", tag)}
              placeholder="Add tags and inspect the console..."
            />
            <div style={{ fontSize: 13 }}>
              **Current tags:** {eventTags.length ? eventTags.join(", ") : "None"}
            </div>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Tag callbacks" code={callbacksExample} />
      </DocsSection>

      <DocsSection
        number="06"
        title="Tag Validation"
        description="Use validateTag to decide whether an entered tag should be accepted."
      >
        <DocsPreview title="Minimum length validation">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <TagsInput
              validateTag={(tag) => tag.length >= 3}
              placeholder="Enter at least 3 characters..."
            />
            <p style={{ fontSize: 12, marginTop: 8 }}>
              Tags shorter than 3 characters are ignored.
            </p>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Custom validation" code={validationExample} />
      </DocsSection>

      <DocsSection
        number="07"
        title="Maximum Number of Tags"
        description="Set maxTags to limit the number of tags. The input becomes disabled when the limit is reached."
      >
        <DocsPreview title="Maximum of five tags">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <TagsInput
              defaultValue={["React", "TypeScript"]}
              maxTags={5}
              placeholder="Add up to 5 tags..."
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Set a maximum" code={maxTagsExample} />
      </DocsSection>

      <DocsSection
        number="08"
        title="Duplicate Tags"
        description="Duplicates are prevented by default using case-insensitive comparison. Enable allowDuplicates to accept repeated values."
      >
        <DocsPreview title="Allow duplicate tags">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <TagsInput
              allowDuplicates
              defaultValue={["React"]}
              placeholder="You can add React again..."
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Allow duplicates" code={duplicateExample} />
      </DocsSection>

      <DocsSection
        number="09"
        title="Custom Separator Keys"
        description="Configure which keyboard keys create tags. By default, Enter and comma are used."
      >
        <DocsPreview title="Enter or semicolon">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <TagsInput
              separatorKeys={["Enter", ";"]}
              placeholder="Press Enter or semicolon..."
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Custom separators" code={separatorsExample} />
      </DocsSection>

      <DocsSection
        number="10"
        title="Paste Multiple Tags"
        description="Paste comma-, semicolon-, or newline-separated text to add multiple tags in one operation."
      >
        <DocsPreview title="Paste multiple values">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <TagsInput placeholder="Try pasting: React, TypeScript, Next.js" />
            <p style={{ fontSize: 12, marginTop: 8 }}>
              Separate pasted values with commas, semicolons, or line breaks.
            </p>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Paste multiple tags" code={pasteExample} />
      </DocsSection>

      <DocsSection
        number="11"
        title="Add Tag on Blur"
        description="Enable addOnBlur to add the current text when the input loses focus."
      >
        <DocsPreview title="Add on blur">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <TagsInput
              addOnBlur
              placeholder="Type a tag, then click outside..."
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Add on blur" code={blurExample} />
      </DocsSection>

      <DocsSection
        number="12"
        title="Clear All Tags"
        description="The clearable control removes all selected tags. Set clearable to false to hide it."
      >
        <DocsPreview title="Clear all tags">
          <div style={{ display: "grid", gap: 16, width: "100%", maxWidth: 520 }}>
            <TagsInput
              defaultValue={["React", "Next.js", "TypeScript"]}
              clearable
            />
            <TagsInput
              defaultValue={["Design", "Development"]}
              clearable={false}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock
          title="Clearable options"
          code={`import { TagsInput } from "@infinity/ui";

export function ClearableTags() {
  return (
    <>
      <TagsInput
        defaultValue={["React", "Next.js"]}
        clearable
      />

      <TagsInput
        defaultValue={["Design", "Development"]}
        clearable={false}
      />
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="13"
        title="Disabled State"
        description="Disabled mode prevents entering, adding, removing, and clearing tags."
      >
        <DocsPreview title="Disabled tags input">
          <div style={{ width: "100%", maxWidth: 520 }}>
            <TagsInput
              disabled
              defaultValue={["React", "TypeScript", "Next.js"]}
            />
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Disabled state" code={disabledExample} />
      </DocsSection>

      <DocsSection
        number="14"
        title="API Reference"
        description="Complete list of TagsInput-specific properties."
      >
        <DocsPropsTable props={props} />

        <div className="infinity-doc-api-note">
          <strong>Native input attributes</strong>
          <p>
            TagsInput also accepts standard HTML input attributes such as
            name, required, autoComplete, aria-label, and readOnly.
            The component manages its own internal text input value.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="15"
        title="Usage Guidelines"
        description="Recommendations for using TagsInput effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use controlled state when necessary</strong>
            <p>
              Use value and onValueChange when the parent needs to
              validate, submit, or synchronize the tag list.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Validate user input</strong>
            <p>
              Use validateTag to prevent invalid or unwanted values
              from being added.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Set reasonable limits</strong>
            <p>
              Use maxTags when the number of tags needs to be restricted.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Choose clear separators</strong>
            <p>
              Keep separator keys intuitive so users understand how
              to create tags.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Support accessible input</strong>
            <p>
              Provide an aria-label or an associated external label
              so users can identify the input purpose.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
