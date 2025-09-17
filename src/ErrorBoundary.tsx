import React, { Component, ReactNode, ErrorInfo } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
  title?: string;
  description?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

/**
 * Generic error boundary component that can be used throughout the FloatUI
 * Provides default styling for modal contexts but can be customized
 */
export class FloatUIErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    const context = this.props.title || 'FloatUI';
    console.error(`${context} Error Boundary caught an error:`, error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return this.renderDefaultError();
    }

    return this.props.children;
  }

  private renderDefaultError() {
    const title = this.props.title || 'Component Error';
    const description = this.props.description || 'Something went wrong while rendering this component.';

    return (
      <div style={defaultErrorStyles.container}>
        <h3 style={defaultErrorStyles.title}>
          {title}
        </h3>
        <p style={defaultErrorStyles.description}>
          {description}
        </p>
        <details style={defaultErrorStyles.details}>
          <summary style={defaultErrorStyles.summary}>
            Error Details
          </summary>
          <pre style={defaultErrorStyles.errorText}>
            {this.state.error?.message || 'Unknown error occurred'}
          </pre>
        </details>
      </div>
    );
  }
}

/**
 * Default error styles for consistent appearance
 */
const defaultErrorStyles = {
  container: {
    padding: '20px',
    backgroundColor: '#fff',
    borderRadius: '8px',
    border: '2px solid #dc3545',
    maxWidth: '400px',
    textAlign: 'center' as const,
  },
  title: {
    color: '#dc3545',
    margin: '0 0 10px 0',
  },
  description: {
    margin: '0 0 15px 0',
    color: '#666',
  },
  details: {
    textAlign: 'left' as const,
    marginTop: '10px',
  },
  summary: {
    cursor: 'pointer',
    color: '#007bff',
  },
  errorText: {
    backgroundColor: '#f8f9fa',
    padding: '10px',
    borderRadius: '4px',
    fontSize: '12px',
    overflow: 'auto' as const,
    marginTop: '5px',
  },
};

/**
 * Specialized error boundary for modal components
 */
export function ModalErrorBoundary(props: ErrorBoundaryProps) {
  return (
    <FloatUIErrorBoundary
      {...props}
      title="Modal Error"
      description="Something went wrong while rendering this modal."
    />
  );
}