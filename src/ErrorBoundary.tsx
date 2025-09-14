import React, { Component, ReactNode, ErrorInfo } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

/**
 * Error boundary component to catch and handle modal rendering errors
 */
export class ModalErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Modal Error Boundary caught an error:', error, errorInfo);
    this.props.onError?.(error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          style={{
            padding: '20px',
            backgroundColor: '#fff',
            borderRadius: '8px',
            border: '2px solid #dc3545',
            maxWidth: '400px',
            textAlign: 'center',
          }}
        >
          <h3 style={{ color: '#dc3545', margin: '0 0 10px 0' }}>
            Modal Error
          </h3>
          <p style={{ margin: '0 0 15px 0', color: '#666' }}>
            Something went wrong while rendering this modal.
          </p>
          <details style={{ textAlign: 'left', marginTop: '10px' }}>
            <summary style={{ cursor: 'pointer', color: '#007bff' }}>
              Error Details
            </summary>
            <pre
              style={{
                backgroundColor: '#f8f9fa',
                padding: '10px',
                borderRadius: '4px',
                fontSize: '12px',
                overflow: 'auto',
                marginTop: '5px',
              }}
            >
              {this.state.error?.message}
            </pre>
          </details>
        </div>
      );
    }

    return this.props.children;
  }
}