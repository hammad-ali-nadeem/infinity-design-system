
import { useState } from "react";
import { ErrorBoundary } from "@infinity/ui";

import DocsPageHeader from "./components/DocsPageHeader";
import DocsSection from "./components/DocsSection";
import DocsPreview from "./components/DocsPreview";
import DocsCodeBlock from "./components/DocsCodeBlock";
import DocsPropsTable, { type DocsProp } from "./components/DocsPropsTable";

function ErrorDemoContent({
  shouldThrow,
}: {
  shouldThrow: boolean;
}) {
  if (shouldThrow) {
    throw new Error("This is a demonstration rendering error.");
  }

  return (
    <div className="infinity-doc-error-boundary-success">
      <span className="infinity-doc-error-boundary-success-icon">✓</span>
      <div>
        <strong>Component rendered successfully</strong>
        <p>The child component is working normally.</p>
      </div>
    </div>
  );
}

const errorBoundaryProps: DocsProp[] = [
  {
    name: "children",
    type: "ReactNode",
    defaultValue: "Required",
    description: "The descendant components protected by the error boundary.",
  },
  {
    name: "fallback",
    type: "ReactNode | ((error: Error, reset: () => void) => ReactNode)",
    defaultValue: "Built-in fallback",
    description: "Content displayed after an error. Can be a ReactNode or a render function receiving the error and reset callback.",
  },
  {
    name: "onError",
    type: "(error: Error, errorInfo: ErrorInfo) => void",
    defaultValue: "undefined",
    description: "Callback invoked when a descendant rendering error is caught. Receives the error and React error information.",
  },
  {
    name: "onReset",
    type: "() => void",
    defaultValue: "undefined",
    description: "Callback invoked when the error boundary is reset.",
  },
  {
    name: "resetKeys",
    type: "unknown[]",
    defaultValue: "undefined",
    description: "When the array length or any item changes according to Object.is, the boundary resets if it is currently displaying an error.",
  },
];

export default function ErrorBoundaryDocumentation() {
  const [shouldThrow, setShouldThrow] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="infinity-documentation-page">
      <DocsPageHeader
        category="Feedback"
        title="Error Boundary"
        description="ErrorBoundary catches rendering errors in descendant components and displays fallback content, helping isolate failures without crashing the entire application."
        metadata={["Error handling", "Recovery", "Feedback"]}
      />

      <DocsSection
        number="01"
        title="Overview"
        description="Wrap a component or section of your application with ErrorBoundary to provide protection against rendering errors."
      >
        <DocsPreview
          title="Basic usage"
          description="The boundary displays its children normally when no error occurs."
        >
          <div className="infinity-doc-error-boundary-preview">
            <ErrorBoundary>
              <ErrorDemoContent shouldThrow={false} />
            </ErrorBoundary>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Basic implementation"
          code={`import { ErrorBoundary } from "@infinity/ui";

function AppSection() {
  return (
    <ErrorBoundary>
      <Dashboard />
    </ErrorBoundary>
  );
}`}
        />
      </DocsSection>

      <DocsSection
        number="02"
        title="Default fallback"
        description="When a descendant throws during rendering, the boundary displays its built-in error message and a Try again button."
      >
        <DocsPreview
          title="Built-in fallback"
          description="This example intentionally triggers a rendering error."
        >
          <div className="infinity-doc-error-boundary-preview">
            <ErrorBoundary>
              <ErrorDemoContent shouldThrow={true} />
            </ErrorBoundary>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Default fallback example"
          code={`<ErrorBoundary>
  <ComponentThatMayFail />
</ErrorBoundary>`}
        />
      </DocsSection>

      <DocsSection
        number="03"
        title="Custom fallback"
        description="Provide your own fallback content to control how errors are presented."
      >
        <DocsPreview
          title="Custom fallback element"
          description="A ReactNode can be supplied directly through the fallback property."
        >
          <div className="infinity-doc-error-boundary-preview">
            <ErrorBoundary
              fallback={
                <div className="infinity-doc-error-boundary-custom-fallback">
                  <strong>Unable to load this section</strong>
                  <p>Please refresh or try again later.</p>
                </div>
              }
            >
              <ErrorDemoContent shouldThrow={true} />
            </ErrorBoundary>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Custom fallback"
          code={`<ErrorBoundary
  fallback={
    <div>
      <h3>Unable to load this section</h3>
      <p>Please try again later.</p>
    </div>
  }
>
  <Dashboard />
</ErrorBoundary>`}
        />
      </DocsSection>

      <DocsSection
        number="04"
        title="Fallback render function"
        description="Use a function when the fallback needs access to the caught error or the reset callback."
      >
        <DocsPreview
          title="Error information and recovery"
          description="The render function receives the error and a reset function."
        >
          <div className="infinity-doc-error-boundary-preview">
            <ErrorBoundary
              fallback={(error, reset) => (
                <div className="infinity-doc-error-boundary-custom-fallback">
                  <strong>Something went wrong</strong>
                  <p>{error.message}</p>
                  <button type="button" onClick={reset}>
                    Reset boundary
                  </button>
                </div>
              )}
            >
              <ErrorDemoContent shouldThrow={true} />
            </ErrorBoundary>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Render function fallback"
          code={`<ErrorBoundary
  fallback={(error, reset) => (
    <div role="alert">
      <h3>Something went wrong</h3>
      <p>{error.message}</p>

      <button type="button" onClick={reset}>
        Try again
      </button>
    </div>
  )}
>
  <Dashboard />
</ErrorBoundary>`}
        />
      </DocsSection>

      <DocsSection
        number="05"
        title="Interactive error recovery"
        description="Trigger an error and use the fallback reset callback to recover the component."
      >
        <DocsPreview
          title="Try the error boundary"
          description="Trigger a rendering error, then reset the boundary to render the child again."
        >
          <div className="infinity-doc-error-boundary-interactive">
            <div className="infinity-doc-error-boundary-controls">
              <button
                type="button"
                onClick={() => setShouldThrow(true)}
                disabled={shouldThrow}
              >
                Trigger error
              </button>

              <button
                type="button"
                onClick={() => {
                  setShouldThrow(false);
                  setResetKey((key) => key + 1);
                }}
              >
                Reset demo
              </button>
            </div>

            <ErrorBoundary
              key={resetKey}
              fallback={(error, reset) => (
                <div className="infinity-doc-error-boundary-custom-fallback">
                  <strong>Rendering error caught</strong>
                  <p>{error.message}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setShouldThrow(false);
                      reset();
                    }}
                  >
                    Try again
                  </button>
                </div>
              )}
            >
              <ErrorDemoContent shouldThrow={shouldThrow} />
            </ErrorBoundary>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Error recovery example"
          code={`import { useState } from "react";
import { ErrorBoundary } from "@infinity/ui";

function Example() {
  const [shouldThrow, setShouldThrow] = useState(false);

  function Child() {
    if (shouldThrow) {
      throw new Error("Something went wrong");
    }

    return <p>Everything is working.</p>;
  }

  return (
    <>
      <button onClick={() => setShouldThrow(true)}>
        Trigger error
      </button>

      <ErrorBoundary
        fallback={(error, reset) => (
          <div role="alert">
            <p>{error.message}</p>

            <button
              onClick={() => {
                setShouldThrow(false);
                reset();
              }}
            >
              Try again
            </button>
          </div>
        )}
      >
        <Child />
      </ErrorBoundary>
    </>
  );
}`}
        />

        <div className="infinity-doc-api-note">
          The reset callback clears the boundary's error state. It does not automatically repair the failing child component. Update the state or conditions that caused the error before resetting.
        </div>
      </DocsSection>

      <DocsSection
        number="06"
        title="Reset keys"
        description="Use resetKeys to automatically reset the boundary when a value changes while the boundary is displaying an error."
      >
        <DocsPreview
          title="Automatic reset"
          description="Changing the reset key automatically clears the caught error."
        >
          <div className="infinity-doc-error-boundary-interactive">
            <div className="infinity-doc-error-boundary-controls">
              <button
                type="button"
                onClick={() => setShouldThrow(true)}
                disabled={shouldThrow}
              >
                Trigger error
              </button>

              <button
                type="button"
                onClick={() => {
                  setShouldThrow(false);
                  setResetKey((key) => key + 1);
                }}
              >
                Change reset key
              </button>
            </div>

            <div className="infinity-doc-error-boundary-key-label">
              Current reset key: <strong>{resetKey}</strong>
            </div>

            <ErrorBoundary
              resetKeys={[resetKey]}
              fallback={
                <div className="infinity-doc-error-boundary-custom-fallback">
                  <strong>Component failed</strong>
                  <p>Change the reset key to recover this boundary.</p>
                </div>
              }
            >
              <ErrorDemoContent shouldThrow={shouldThrow} />
            </ErrorBoundary>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Reset keys example"
          code={`import { useState } from "react";
import { ErrorBoundary } from "@infinity/ui";

function Example() {
  const [userId, setUserId] = useState("user-1");

  return (
    <>
      <button onClick={() => setUserId("user-2")}>
        Change user
      </button>

      <ErrorBoundary
        resetKeys={[userId]}
        fallback={<p>Unable to load user.</p>}
      >
        <UserProfile userId={userId} />
      </ErrorBoundary>
    </>
  );
}`}
        />

        <div className="infinity-doc-api-note">
          Reset key changes are compared using Object.is. The boundary checks for changed keys when its props update and only resets automatically when it is currently in an error state.
        </div>
      </DocsSection>

      <DocsSection
        number="07"
        title="Error callbacks"
        description="Use onError for error reporting and onReset to perform additional actions when the boundary is reset."
      >
        <DocsPreview
          title="Callback example"
          description="These callbacks let the parent application integrate error logging and recovery logic."
        >
          <div className="infinity-doc-error-boundary-preview">
            <ErrorBoundary
              onError={(error, errorInfo) => {
                console.error("Caught by ErrorBoundary:", error);
                console.error("Component stack:", errorInfo.componentStack);
              }}
              onReset={() => {
                console.info("Error boundary reset.");
              }}
              fallback={
                <div className="infinity-doc-error-boundary-custom-fallback">
                  <strong>Error captured</strong>
                  <p>Check the browser console for callback output.</p>
                </div>
              }
            >
              <ErrorDemoContent shouldThrow={true} />
            </ErrorBoundary>
          </div>
        </DocsPreview>

        <DocsCodeBlock
          title="Error callbacks"
          code={`<ErrorBoundary
  onError={(error, errorInfo) => {
    console.error("Error:", error);
    console.error(
      "Component stack:",
      errorInfo.componentStack
    );

    // Send the error to your monitoring service.
  }}
  onReset={() => {
    console.log("Boundary was reset");
  }}
  fallback={<p>Something went wrong.</p>}
>
  <Dashboard />
</ErrorBoundary>`}
        />
      </DocsSection>

      <DocsSection
        number="08"
        title="API Reference"
        description="All available ErrorBoundary properties."
      >
        <DocsPropsTable props={errorBoundaryProps} />

        <div className="infinity-doc-api-note">
          ErrorBoundary is a React class component. It catches errors in descendant rendering, lifecycle methods, and constructors. It does not catch errors in event handlers, asynchronous callbacks, server-side rendering, or errors thrown by the boundary itself.
        </div>
      </DocsSection>

      <DocsSection
        number="09"
        title="Usage Guidelines"
        description="Recommendations for using error boundaries effectively."
      >
        <div className="infinity-doc-guidelines">
          <div className="infinity-doc-guideline">
            <strong>Protect meaningful application sections</strong>
            <p>Wrap independent areas such as dashboards, navigation sections, or complex widgets so one failure does not replace the entire application.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Provide useful fallback content</strong>
            <p>Explain what failed and give users a clear recovery path where possible.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Log caught errors</strong>
            <p>Use onError to send error details and component stack information to your monitoring service.</p>
          </div>

          <div className="infinity-doc-guideline">
            <strong>Reset the underlying problem</strong>
            <p>Update the failing component's state or inputs before resetting the boundary. Resetting alone does not guarantee recovery.</p>
          </div>
        </div>
      </DocsSection>
    </div>
  );
}
