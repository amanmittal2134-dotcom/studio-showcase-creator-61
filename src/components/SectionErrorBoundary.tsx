import { Component, type ReactNode } from "react";
import { devLog } from "@/lib/error-messages";

interface Props {
  /** Short label shown in the fallback, e.g. "messages". */
  label?: string;
  /** Optional retry callback wired to a "Try again" button. */
  onRetry?: () => void;
  children: ReactNode;
}

interface State {
  error: Error | null;
}

/**
 * Local render-error boundary for a single admin section. Async loader errors
 * are still handled by each section's own catch handler; this catches
 * unexpected render-time throws so one broken section can't blank the page.
 */
export class SectionErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error) {
    devLog("SectionErrorBoundary caught", error);
  }

  reset = () => {
    this.setState({ error: null });
    this.props.onRetry?.();
  };

  render() {
    if (!this.state.error) return this.props.children;
    const { label } = this.props;
    return (
      <div
        role="alert"
        className="rounded-2xl border border-destructive/40 bg-destructive/5 p-6 text-sm"
      >
        <p className="font-medium text-destructive">
          Something went wrong loading {label ?? "this section"}.
        </p>
        <p className="mt-1 text-muted-foreground">
          The rest of the page is still working. You can retry just this section.
        </p>
        <button
          type="button"
          onClick={this.reset}
          className="mt-4 rounded-full border border-border px-3 py-1.5 text-xs hover:border-foreground/40 transition"
        >
          Try again
        </button>
      </div>
    );
  }
}
