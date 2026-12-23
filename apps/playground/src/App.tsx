
import { useState } from "react";
import { Button, Input } from "@infinity/ui";

type Theme = "light" | "dark";

export default function App() {
  const [theme, setTheme] = useState<Theme>("light");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="playground" data-infinity-theme={theme}>
      <header className="playground-header">
        <div>
          <span className="eyebrow">INFINITY SOLUTION</span>
          <h1>Infinity UI</h1>
          <p>Component playground and design system preview.</p>
        </div>

        <Button
          variant="secondary"
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
        >
          Switch to {theme === "light" ? "dark" : "light"}
        </Button>
      </header>

      <section className="component-section">
        <div className="section-heading">
          <span className="eyebrow">COMPONENT 001</span>
          <h2>Button</h2>
          <p>Interactive button styles and states.</p>
        </div>

        <div className="demo-group">
          <h3>Variants</h3>
          <div className="demo-row">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
        </div>

        <div className="demo-group">
          <h3>Sizes</h3>
          <div className="demo-row">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </div>

        <div className="demo-group">
          <h3>States</h3>
          <div className="demo-row">
            <Button>Default</Button>
            <Button disabled>Disabled</Button>
            <Button loading>Loading</Button>
          </div>
        </div>

        <div className="demo-group">
          <h3>Icons and content</h3>
          <div className="demo-row">
            <Button leadingIcon="+">Create project</Button>
            <Button variant="secondary" trailingIcon="→">
              Continue
            </Button>
          </div>
        </div>

        <div className="demo-group">
          <h3>Full width</h3>
          <Button fullWidth>Full-width button</Button>
        </div>
      </section>

      <section className="component-section">
        <div className="section-heading">
          <span className="eyebrow">COMPONENT 002</span>
          <h2>Input</h2>
          <p>Input fields, validation, sizes and states.</p>
        </div>

        <div className="demo-grid">
          <div className="demo-group">
            <h3>Basic input</h3>
            <Input
              label="Full name"
              placeholder="Enter your full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              helperText="Enter your first and last name."
            />
            <p className="demo-value">
              Current value: {name || "Nothing entered"}
            </p>
          </div>

          <div className="demo-group">
            <h3>Email input</h3>
            <Input
              label="Email address"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="demo-group">
            <h3>Password input</h3>
            <Input
            label="Password"
            type="password"
            passwordToggle
            placeholder="Enter password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            helperText="Use the Show button to reveal your password."
            />
          </div>

          <div className="demo-group">
            <h3>Input sizes</h3>
            <div className="input-stack">
              <Input size="sm" placeholder="Small input" />
              <Input size="md" placeholder="Medium input" />
              <Input size="lg" placeholder="Large input" />
            </div>
          </div>

          <div className="demo-group">
            <h3>Validation states</h3>
            <div className="input-stack">
              <Input
                label="Error"
                status="error"
                defaultValue="invalid-email"
                errorMessage="Please enter a valid email address."
              />
              <Input
                label="Success"
                status="success"
                defaultValue="hello@example.com"
                helperText="Email address looks good."
              />
            </div>
          </div>

          <div className="demo-group">
            <h3>Disabled and read-only</h3>
            <div className="input-stack">
              <Input
                label="Disabled"
                disabled
                defaultValue="Disabled value"
              />
              <Input
                label="Read only"
                readOnly
                defaultValue="Read-only value"
              />
            </div>
          </div>

          <div className="demo-group">
            <h3>Leading and trailing content</h3>
            <div className="input-stack">
              <Input
                label="Website"
                placeholder="yourwebsite.com"
                leadingContent="https://"
              />
              <Input
                label="Amount"
                type="number"
                placeholder="0.00"
                trailingContent="USD"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="playground-footer">
        Infinity Solution · Design System · Version 0.1.0
      </footer>
    </main>
  );
}
