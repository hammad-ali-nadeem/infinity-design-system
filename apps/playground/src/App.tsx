import { useState } from "react";
import { Button } from "@infinity/ui";

type Theme = "light" | "dark";

export default function App() {
  const [theme, setTheme] = useState<Theme>("light");

  return (
    <main
      className="playground"
      data-infinity-theme={theme}
    >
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
          <div>
            <span className="eyebrow">COMPONENT 001</span>
            <h2>Button</h2>
            <p>Interactive button styles and states.</p>
          </div>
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
            <Button fullWidth={false}>Normal width</Button>
          </div>
        </div>

        <div className="demo-group">
          <h3>Icons and content</h3>

          <div className="demo-row">
            <Button leadingIcon="+">Create project</Button>
            <Button
              variant="secondary"
              trailingIcon="→"
            >
              Continue
            </Button>
          </div>
        </div>

        <div className="demo-group">
          <h3>Full width</h3>

          <Button fullWidth>Full-width button</Button>
        </div>
      </section>

      <footer className="playground-footer">
        Infinity Solution · Design System · Version 0.1.0
      </footer>
    </main>
  );
}