import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  componentStack: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
    componentStack: '',
  };

  public static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught an error:', error, errorInfo);
    this.setState({
      componentStack: errorInfo.componentStack ?? '',
    });
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetAndReload = () => {
    try {
      window.localStorage.removeItem('wireless_headphones_bag_v1');
    } catch {
      // Ignore storage access errors
    }
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F7F7F8] text-[#141518] flex items-center justify-center p-6">
          <div className="w-full max-w-lg rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D92B2B]">
              Storefront Recovery
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950">
              Something interrupted the page render
            </h1>
            <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
              The Wireless Headphones storefront encountered an unexpected runtime error. You can reload the page or clear saved cart data to recover.
            </p>

            <div className="mt-5 rounded-lg border border-zinc-200 bg-[#F7F7F8] p-3.5 text-xs font-mono text-zinc-800 overflow-x-auto">
              <div className="font-semibold text-zinc-950">{this.state.errorMessage}</div>
              {this.state.componentStack && (
                <pre className="mt-2 whitespace-pre-wrap text-[11px] text-zinc-500 leading-relaxed">
                  {this.state.componentStack.trim()}
                </pre>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={this.handleReload}
                className="px-4 py-2.5 rounded-lg bg-zinc-950 text-white text-xs font-semibold hover:bg-[#D92B2B] transition-colors"
              >
                Reload Page
              </button>
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="px-4 py-2.5 rounded-lg border border-zinc-300 bg-white text-zinc-800 text-xs font-semibold hover:border-zinc-950 transition-colors"
              >
                Clear Cart &amp; Reload
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
