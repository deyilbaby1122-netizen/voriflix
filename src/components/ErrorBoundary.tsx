import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected error occurred.',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application Error:', error, info);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#08080A] px-6 text-center text-white">
          <p className="font-display text-2xl font-extrabold tracking-tight text-[#E50914]">
            VELORASTREAM
          </p>
          <h1 className="mt-4 font-display text-2xl font-bold">
            Something went wrong
          </h1>
          <p className="mt-2 max-w-md text-sm text-zinc-400">
            We encountered an unexpected application error. Please reload to continue streaming.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 cursor-pointer rounded-md bg-[#E50914] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#F40612]"
          >
            Reload VeloraStream
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
