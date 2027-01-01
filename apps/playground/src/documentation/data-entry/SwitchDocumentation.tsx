
import { useState } from "react";
import { Switch } from "@infinity/ui";

import DocsPageHeader from "../components/DocsPageHeader";
import DocsSection from "../components/DocsSection";
import DocsPreview from "../components/DocsPreview";
import DocsCodeBlock from "../components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "../components/DocsPropsTable";

const switchProps: DocsProp[] = [
  {
    name: "label",
    type: "string",
    defaultValue: "undefined",
    description: "Main text displayed beside the switch.",
  },
  {
    name: "description",
    type: "string",
    defaultValue: "undefined",
    description: "Additional descriptive text displayed below the label.",
  },
  {
    name: "helperText",
    type: "string",
    defaultValue: "undefined",
    description: "Supporting message displayed below the switch.",
  },
  {
    name: "errorMessage",
    type: "string",
    defaultValue: "undefined",
    description: "Error message displayed below the switch and applies its error styling.",
  },
  {
    name: "size",
    type: '"sm" | "md" | "lg"',
    defaultValue: '"md"',
    description: "Controls the dimensions of the switch.",
  },
  {
    name: "checked",
    type: "boolean",
    defaultValue: "undefined",
    description: "Current checked state for controlled usage.",
  },
  {
    name: "defaultChecked",
    type: "boolean",
    defaultValue: "undefined",
    description: "Initial checked state for uncontrolled usage.",
  },
  {
    name: "onCheckedChange",
    type: "(checked: boolean) => void",
    defaultValue: "undefined",
    description: "Callback invoked with the new checked state whenever the switch changes.",
  },
  {
    name: "disabled",
    type: "boolean",
    defaultValue: "false",
    description: "Disables interaction with the switch.",
  },
  {
    name: "required",
    type: "boolean",
    defaultValue: "false",
    description: "Marks the underlying checkbox input as required and displays a required indicator beside the label.",
  },
  {
    name: "fullWidth",
    type: "boolean",
    defaultValue: "false",
    description: "Makes the switch wrapper use the available width.",
  },
  {
    name: "id",
    type: "string",
    defaultValue: "Generated ID",
    description: "Accessible identifier for the underlying checkbox input.",
  },
  {
    name: "className",
    type: "string",
    defaultValue: '""',
    description: "Additional CSS class applied to the switch wrapper.",
  },
  {
    name: "onChange",
    type: "React.ChangeEventHandler<HTMLInputElement>",
    defaultValue: "undefined",
    description: "Native checkbox change event handler.",
  },
  {
    name: "name",
    type: "string",
    defaultValue: "undefined",
    description: "Native checkbox input name.",
  },
  {
    name: "value",
    type: "string | number | readonly string[]",
    defaultValue: "undefined",
    description: "Native checkbox input value inherited from InputHTMLAttributes.",
  },
];

export default function SwitchDocumentation() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [emailUpdates, setEmailUpdates] = useState(false);

  return (
    <div className="infinity-doc-page">
      <DocsPageHeader
        category="Data Entry"
        title="Switch"
        description="A toggle control for switching between two states, such as enabled and disabled. Supports controlled and uncontrolled usage, descriptive content, validation messages, and multiple sizes."
        metadata={["Boolean Input", "Accessible Switch", "Controlled State"]}
      />

      <DocsSection
        number="01"
        title="Basic Usage"
        description="Use Switch for settings and preferences that can be turned on or off."
      >
        <DocsPreview title="Basic switch">
          <div className="infinity-doc-demo-stack">
            <Switch label="Enable notifications" />
            <Switch label="Automatic updates" defaultChecked />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="BasicSwitch.tsx"
          code={`import { Switch } from "@infinity/ui";

export function BasicSwitch() {
  return (
    <>
      <Switch label="Enable notifications" />

      <Switch
        label="Automatic updates"
        defaultChecked
      />
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Sizes"
        description="Choose between small, medium, and large switch dimensions."
      >
        <DocsPreview title="Switch sizes">
          <div className="infinity-doc-demo-stack">
            <Switch
              label="Small switch"
              size="sm"
              defaultChecked
            />
            <Switch
              label="Medium switch"
              size="md"
              defaultChecked
            />
            <Switch
              label="Large switch"
              size="lg"
              defaultChecked
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="SwitchSizes.tsx"
          code={`<Switch
  label="Small switch"
  size="sm"
  defaultChecked
/>

<Switch
  label="Medium switch"
  size="md"
  defaultChecked
/>

<Switch
  label="Large switch"
  size="lg"
  defaultChecked
/>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Label and Description"
        description="Use a label to identify the setting and a description to explain what enabling it does."
      >
        <DocsPreview title="Switch with descriptions">
          <div className="infinity-doc-demo-stack">
            <Switch
              label="Email notifications"
              description="Receive notifications about important account activity."
              defaultChecked
            />
            <Switch
              label="Automatic updates"
              description="Allow the application to install available updates automatically."
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="SwitchDescription.tsx"
          code={`<Switch
  label="Email notifications"
  description="Receive notifications about important account activity."
  defaultChecked
/>

<Switch
  label="Automatic updates"
  description="Allow the application to install available updates automatically."
/>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Helper Text and Validation"
        description="Use helperText for additional guidance and errorMessage to communicate a validation problem."
      >
        <DocsPreview title="Helper and error messages">
          <div className="infinity-doc-demo-stack">
            <Switch
              label="Marketing emails"
              helperText="You can change this preference at any time."
            />
            <Switch
              label="Accept terms"
              errorMessage="You must enable this setting to continue."
            />
            <Switch
              label="Required setting"
              required
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="SwitchValidation.tsx"
          code={`<Switch
  label="Marketing emails"
  helperText="You can change this preference at any time."
/>

<Switch
  label="Accept terms"
  errorMessage="You must enable this setting to continue."
/>

<Switch
  label="Required setting"
  required
/>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Controlled Switch"
        description="Use checked and onCheckedChange to manage the switch state through React."
      >
        <DocsPreview title="Controlled switch">
          <div className="infinity-doc-demo-stack">
            <Switch
              label="Enable notifications"
              description="This switch is controlled by React state."
              checked={notifications}
              onCheckedChange={setNotifications}
            />
            <div className="infinity-doc-api-note">
              Current state: <strong>{notifications ? "Enabled" : "Disabled"}</strong>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="ControlledSwitch.tsx"
          code={`import { useState } from "react";
import { Switch } from "@infinity/ui";

export function ControlledSwitch() {
  const [enabled, setEnabled] = useState(true);

  return (
    <Switch
      label="Enable notifications"
      checked={enabled}
      onCheckedChange={setEnabled}
    />
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="06"
        title="Uncontrolled Switch"
        description="Use defaultChecked to specify the initial state without managing it through parent React state."
      >
        <DocsPreview title="Uncontrolled switch">
          <div className="infinity-doc-demo-stack">
            <Switch
              label="Dark mode"
              defaultChecked
            />
            <Switch
              label="Email updates"
              defaultChecked={false}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="UncontrolledSwitch.tsx"
          code={`<Switch
  label="Dark mode"
  defaultChecked
/>

<Switch
  label="Email updates"
  defaultChecked={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="07"
        title="Disabled State"
        description="Use disabled to prevent users from changing a switch."
      >
        <DocsPreview title="Disabled switches">
          <div className="infinity-doc-demo-stack">
            <Switch
              label="Disabled and off"
              disabled
            />
            <Switch
              label="Disabled and on"
              disabled
              defaultChecked
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="DisabledSwitch.tsx"
          code={`<Switch
  label="Disabled and off"
  disabled
/>

<Switch
  label="Disabled and on"
  disabled
  defaultChecked
/>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="Full Width"
        description="Enable fullWidth when the switch wrapper should occupy the available width of its container."
      >
        <DocsPreview title="Width behaviour">
          <div className="infinity-doc-demo-stack">
            <Switch
              label="Full-width switch"
              description="Uses the available container width."
              fullWidth
            />
            <Switch
              label="Default-width switch"
              description="Uses its default wrapper width."
              fullWidth={false}
            />
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="SwitchWidth.tsx"
          code={`<Switch
  label="Full-width switch"
  fullWidth
/>

<Switch
  label="Default-width switch"
  fullWidth={false}
/>`}
        />
      </DocsSection>

      <DocsSection
        number="09"
        title="Settings Example"
        description="Combine multiple switches to build a settings interface with independently controlled preferences."
      >
        <DocsPreview title="Application settings">
          <div className="infinity-doc-demo-stack">
            <Switch
              label="Dark mode"
              description="Use a darker appearance throughout the application."
              checked={darkMode}
              onCheckedChange={setDarkMode}
              fullWidth
            />
            <Switch
              label="Email updates"
              description="Receive product updates and announcements by email."
              checked={emailUpdates}
              onCheckedChange={setEmailUpdates}
              fullWidth
            />
            <div className="infinity-doc-api-note">
              Appearance: <strong>{darkMode ? "Dark" : "Light"}</strong>
              <br />
              Email updates: <strong>{emailUpdates ? "Enabled" : "Disabled"}</strong>
            </div>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="SettingsExample.tsx"
          code={`import { useState } from "react";
import { Switch } from "@infinity/ui";

export function SettingsExample() {
  const [darkMode, setDarkMode] = useState(false);
  const [emailUpdates, setEmailUpdates] = useState(false);

  return (
    <>
      <Switch
        label="Dark mode"
        description="Use a darker application appearance."
        checked={darkMode}
        onCheckedChange={setDarkMode}
        fullWidth
      />

      <Switch
        label="Email updates"
        description="Receive product updates by email."
        checked={emailUpdates}
        onCheckedChange={setEmailUpdates}
        fullWidth
      />
    </>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="10"
        title="API Reference"
        description="Complete list of Switch-specific properties."
      >
        <DocsPropsTable props={switchProps} />

        <div className="infinity-doc-api-note">
          <strong>SwitchSize:</strong> "sm" | "md" | "lg"
        </div>
      </DocsSection>

      <DocsSection
        number="11"
        title="Usage Guidelines"
        description="Recommendations for using switches consistently and accessibly."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Use switches for immediate settings</strong>
            <p>Switches work well for preferences that can be enabled or disabled independently.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use clear labels</strong>
            <p>Describe the setting in a concise way so users understand what they are enabling or disabling.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Explain important settings</strong>
            <p>Use descriptions when the effect of a setting may not be obvious from its label.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use controlled state for application settings</strong>
            <p>Use checked and onCheckedChange when the switch must update application state.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Use disabled state appropriately</strong>
            <p>Disable switches when a setting is unavailable or cannot currently be changed.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Keep error messages specific</strong>
            <p>Explain why a setting needs attention rather than displaying a generic validation message.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
