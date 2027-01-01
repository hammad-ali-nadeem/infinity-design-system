
import {
  Component,
  type ErrorInfo,
  type ReactNode,
} from "react";

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode | ((error: Error, reset: () => void) => ReactNode);
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  onReset?: () => void;
  resetKeys?: unknown[];
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.props.onError?.(error, errorInfo);
  }

  componentDidUpdate(previousProps: ErrorBoundaryProps) {
    const { resetKeys = [] } = this.props;
    const previousKeys = previousProps.resetKeys ?? [];

    const shouldReset =
      resetKeys.length !== previousKeys.length ||
      resetKeys.some(
        (key, index) => !Object.is(key, previousKeys[index])
      );

    if (this.state.hasError && shouldReset) {
      this.reset();
    }
  }

  reset = () => {
    this.props.onReset?.();

    this.setState({
      hasError: false,
      error: null,
    });
  };

  render() {
    const { hasError, error } = this.state;
    const { fallback, children } = this.props;

    if (hasError && error) {
      if (typeof fallback === "function") {
        return fallback(error, this.reset);
      }

      if (fallback !== undefined) {
        return fallback;
      }

      return (
        <div
          role="alert"
          style={{
            padding: "24px",
            border: "1px solid var(--ds-danger, #dc2626)",
            borderRadius: "8px",
            background: "var(--ds-surface, #ffffff)",
            color: "var(--ds-text, #171717)",
          }}
        >
          <h3 style={{ margin: "0 0 8px" }}>
            Something went wrong
          </h3>

          <p style={{ margin: "0 0 16px" }}>
            This section could not be displayed. Please try again.
          </p>

          <button type="button" onClick={this.reset}>
            Try again
          </button>
        </div>
      );
    }

    return children;
  }
}

export default ErrorBoundary;
