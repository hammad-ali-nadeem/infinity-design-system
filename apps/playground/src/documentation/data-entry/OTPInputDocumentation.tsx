
import { useState } from "react";
import { OTPInput } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const basicExample = `import { OTPInput } from "@infinity/ui";

export function BasicOTPInput() {
  return (
    <OTPInput />
  );
}`;

const lengthExample = `import { OTPInput } from "@infinity/ui";

export function CustomLengthOTP() {
  return (
    <>
      <OTPInput length={4} />
      <OTPInput length={6} />
      <OTPInput length={8} />
    </>
  );
}`;

const sizesExample = `import { OTPInput } from "@infinity/ui";

export function OTPSizes() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <OTPInput size="sm" />
      <OTPInput size="md" />
      <OTPInput size="lg" />
    </div>
  );
}`;

const controlledExample = `import { useState } from "react";
import { OTPInput } from "@infinity/ui";

export function ControlledOTP() {
  const [code, setCode] = useState("");

  return (
    <OTPInput
      value={code}
      onValueChange={setCode}
      length={6}
    />
  );
}`;

const completionExample = `import { OTPInput } from "@infinity/ui";

export function OTPCompletion() {
  return (
    <OTPInput
      length={6}
      onValueChange={(value) => {
        console.log("Current code:", value);
      }}
      onComplete={(value) => {
        console.log("Complete code:", value);
      }}
    />
  );
}`;

const alphanumericExample = `import { OTPInput } from "@infinity/ui";

export function AlphanumericOTP() {
  return (
    <OTPInput
      length={6}
      inputType="alphanumeric"
    />
  );
}`;

const maskExample = `import { OTPInput } from "@infinity/ui";

export function MaskedOTP() {
  return (
    <OTPInput
      length={6}
      mask
    />
  );
}`;

const separatorExample = `import { OTPInput } from "@infinity/ui";

export function OTPWithSeparator() {
  return (
    <OTPInput
      length={6}
      separator={3}
    />
  );
}`;

const disabledExample = `import { OTPInput } from "@infinity/ui";

export function DisabledOTP() {
  return (
    <OTPInput
      defaultValue="123456"
      disabled
    />
  );
}`;

const readonlyExample = `import { OTPInput } from "@infinity/ui";

export function ReadOnlyOTP() {
  return (
    <OTPInput
      value="123456"
      readOnly
    />
  );
}`;

const autofocusExample = `import { OTPInput } from "@infinity/ui";

export function AutoFocusOTP() {
  return (
    <OTPInput
      autoFocus
      length={6}
    />
  );
}`;

const props: DocsProp[] = [
  {
    name: "length",
    type: "number",
    defaultValue: "6",
    description: "Number of individual character input fields. Values are normalized to a minimum of one whole character.",
  },
  {
    name: "value",
    type: "string",
    defaultValue: "undefined",
    description: "Controlled OTP value.",
  },
  {
    name: "defaultValue",
    type: "string",
    defaultValue: '""',
    description: "Initial value for uncontrolled usage.",
  },
  {
    name: "onValueChange",
    type: "(value: string) => void",
    defaultValue: "undefined",
    description: "Called whenever the OTP value changes.",
  },
  {
    name: "onComplete",
    type: "(value: string) => void",
    defaultValue: "undefined",
    description: "Called when an update produces a value containing the configured number of valid characters.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the size of the individual input fields.",
  },
  {
    name: "inputType",
    type: '"numeric" | "alphanumeric"',
    defaultValue: '"numeric"',
    description: "Restricts input to digits or letters and digits.",
  },
  {
    name: "mask",
    type: "boolean",
    defaultValue: "false",
    description: "Displays each character using a password input.",
  },
  {
    name: "separator",
    type: "number",
    defaultValue: "undefined",
    description: "When greater than zero, displays a character-count label. The numeric value does not determine separator placement.",
  },
  {
    name: "containerClassName",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the outer container.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables all character inputs.",
  },
  {
    name: "readOnly",
    type: "boolean",
    defaultValue: "false",
    description: "Prevents editing the OTP value.",
  },
  {
    name: "autoFocus",
    type: "boolean",
    defaultValue: "false",
    description: "Focuses the first character input when enabled and not disabled.",
  },
  {
    name: "id",
    type: "string",
    defaultValue: "undefined",
    description: "Base ID used to generate individual input IDs with a one-based suffix.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: "undefined",
    description: "Additional class name applied to the OTP fields wrapper.",
  },
];

export default function OTPInputDocumentation() {
  const [controlledCode, setControlledCode] = useState("");
  const [completedCode, setCompletedCode] = useState("");

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="OTP Input"
        description="A segmented input component for entering one-time passwords, verification codes, and other short character sequences."
        metadata={["Segmented input", "Numeric and alphanumeric", "Paste support"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="The default OTP input provides six individual character fields and accepts numeric input."
      >
        <DocsPreview title="Basic OTP input">
          <OTPInput />
        </DocsPreview>
        <DocsCodeBlock title="Basic usage" code={basicExample} />
      </DocsSection>

      <DocsSection
        number="02"
        title="Custom Length"
        description="Set the length property to control how many character fields are displayed."
      >
        <DocsPreview title="Different OTP lengths">
          <div style={{ display: "grid", gap: 20 }}>
            <div>
              <p style={{ fontSize: 13, marginBottom: 8 }}>4 characters</p>
              <OTPInput length={4} />
            </div>
            <div>
              <p style={{ fontSize: 13, marginBottom: 8 }}>6 characters</p>
              <OTPInput length={6} />
            </div>
            <div>
              <p style={{ fontSize: 13, marginBottom: 8 }}>8 characters</p>
              <OTPInput length={8} />
            </div>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Custom length" code={lengthExample} />
      </DocsSection>

      <DocsSection
        number="03"
        title="Sizes"
        description="Choose between small, medium, and large input fields."
      >
        <DocsPreview title="Available sizes">
          <div style={{ display: "grid", gap: 20 }}>
            <div>
              <p style={{ fontSize: 13, marginBottom: 8 }}>Small</p>
              <OTPInput size="sm" />
            </div>
            <div>
              <p style={{ fontSize: 13, marginBottom: 8 }}>Medium</p>
              <OTPInput size="md" />
            </div>
            <div>
              <p style={{ fontSize: 13, marginBottom: 8 }}>Large</p>
              <OTPInput size="lg" />
            </div>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Size variants" code={sizesExample} />
      </DocsSection>

      <DocsSection
        number="04"
        title="Controlled OTP"
        description="Use value and onValueChange to manage the OTP value through React state."
      >
        <DocsPreview title="Controlled input">
          <div style={{ display: "grid", gap: 12 }}>
            <OTPInput
              value={controlledCode}
              onValueChange={setControlledCode}
              length={6}
            />
            <p style={{ fontSize: 13 }}>
              **Current value:** {controlledCode || "No code entered"}
            </p>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Controlled component" code={controlledExample} />
      </DocsSection>

      <DocsSection
        number="05"
        title="Completion Callback"
        description="Use onComplete to receive the value when an update fills all configured character positions."
      >
        <DocsPreview title="Completion feedback">
          <div style={{ display: "grid", gap: 12 }}>
            <OTPInput
              length={6}
              onValueChange={() => setCompletedCode("")}
              onComplete={setCompletedCode}
            />
            <p style={{ fontSize: 13 }}>
              **Completed code:** {completedCode || "Enter all 6 characters"}
            </p>
          </div>
        </DocsPreview>
        <DocsCodeBlock title="Completion callback" code={completionExample} />
      </DocsSection>

      <DocsSection
        number="06"
        title="Alphanumeric Input"
        description="Set inputType to alphanumeric to accept letters and numbers. Other characters are removed."
      >
        <DocsPreview title="Alphanumeric code">
          <OTPInput
            length={6}
            inputType="alphanumeric"
          />
        </DocsPreview>
        <DocsCodeBlock title="Alphanumeric input" code={alphanumericExample} />
      </DocsSection>

      <DocsSection
        number="07"
        title="Masked Input"
        description="Enable mask to display entered characters as password fields."
      >
        <DocsPreview title="Masked OTP">
          <OTPInput
            length={6}
            mask
          />
        </DocsPreview>
        <DocsCodeBlock title="Masked characters" code={maskExample} />
      </DocsSection>

      <DocsSection
        number="08"
        title="Character Count"
        description="When separator is a positive number, the component displays the current number of characters and the configured length."
      >
        <DocsPreview title="Character count">
          <OTPInput
            length={6}
            separator={3}
          />
        </DocsPreview>
        <DocsCodeBlock title="Character count" code={separatorExample} />
      </DocsSection>

      <DocsSection
        number="09"
        title="Disabled State"
        description="Use disabled to prevent interaction with all character fields."
      >
        <DocsPreview title="Disabled OTP">
          <OTPInput
            defaultValue="123456"
            disabled
          />
        </DocsPreview>
        <DocsCodeBlock title="Disabled state" code={disabledExample} />
      </DocsSection>

      <DocsSection
        number="10"
        title="Read-Only State"
        description="Use readOnly to display an existing code without allowing the user to change it."
      >
        <DocsPreview title="Read-only OTP">
          <OTPInput
            value="123456"
            readOnly
          />
        </DocsPreview>
        <DocsCodeBlock title="Read-only input" code={readonlyExample} />
      </DocsSection>

      <DocsSection
        number="11"
        title="Auto Focus"
        description="Enable autoFocus to focus the first character input when the component mounts."
      >
        <DocsPreview title="Auto-focused OTP">
          <OTPInput
            autoFocus
            length={6}
          />
        </DocsPreview>
        <DocsCodeBlock title="Auto focus" code={autofocusExample} />
      </DocsSection>

      <DocsSection
        number="12"
        title="Keyboard and Paste Support"
        description="The component supports keyboard navigation, deletion, and pasting multiple characters."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Arrow keys</strong>
            <p>Use Left and Right Arrow keys to move between character fields.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Backspace</strong>
            <p>Removes the current character, or the previous character when the current field is empty.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Delete</strong>
            <p>Removes the character in the currently focused field.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Paste</strong>
            <p>Paste a code to fill consecutive fields, starting from the focused position.</p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Automatic focus movement</strong>
            <p>Entering characters moves focus forward while there are remaining positions.</p>
          </div>
        </div>
      </DocsSection>

      <DocsSection
        number="13"
        title="API Reference"
        description="Complete list of OTPInput-specific properties."
      >
        <DocsPropsTable props={props} />

        <div className="infinity-doc-api-note">
          <strong>Native input attributes</strong>
          <p>
            OTPInput also accepts standard HTML input attributes such as
            name, required, aria-describedby, and input-related accessibility
            attributes. These are spread onto each individual character input.
          </p>
        </div>
      </DocsSection>

      <DocsSection
        number="14"
        title="Usage Guidelines"
        description="Recommendations for using OTPInput effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Choose an appropriate length</strong>
            <p>
              Match the configured length to the verification code
              format used by your application.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Use numeric input when possible</strong>
            <p>
              Numeric input is suitable for common SMS and email
              verification codes.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Handle completion carefully</strong>
            <p>
              Use onComplete to trigger verification after the
              configured number of characters has been entered.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Support paste</strong>
            <p>
              Allow users to paste verification codes rather than
              requiring manual character-by-character entry.
            </p>
          </div>
          <div className="infinity-doc-guideline">
            <strong>Provide accessible context</strong>
            <p>
              The component provides an accessible group label and
              individual character labels. Add surrounding instructions
              when users need additional context.
            </p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
