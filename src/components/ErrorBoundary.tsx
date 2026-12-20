import { Component, ErrorInfo, ReactNode } from 'react';
import { ctaBase, ctaSolid, focusRing } from './ui/styles';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-dark-bg text-white px-4 md:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-black tracking-tighter uppercase text-white mb-4 break-words">
            Oops, something went wrong.
          </h1>
          <p className="text-base md:text-xl text-zinc-400 mb-8 max-w-2xl">
            An unexpected error occurred.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className={`${ctaBase} ${ctaSolid} ${focusRing}`}
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
