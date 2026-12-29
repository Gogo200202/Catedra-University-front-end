import { Component, type ErrorInfo, type ReactNode } from "react";

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  message: string | null;
}

/** Top-level boundary for failures that happen outside the router (providers, bootstrap). */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { message: null };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { message: error instanceof Error ? error.message : "Unexpected error" };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled application error", error, info.componentStack);
  }

  render() {
    if (this.state.message) {
      return (
        <div style={{ maxWidth: 720, margin: "0 auto", padding: "64px 16px", textAlign: "center" }}>
          <h1 style={{ color: "#0d3b66", fontSize: 32, marginBottom: 12 }}>Something went wrong</h1>
          <p style={{ color: "#555", marginBottom: 24 }}>{this.state.message}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              padding: "10px 18px",
              borderRadius: 6,
              border: 0,
              background: "#0d3b66",
              color: "#fff",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
