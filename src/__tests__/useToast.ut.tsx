import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { useToast } from '../useToast';
import { ToastProvider } from '../toasts/ToastProvider';

// Mock toast components
const SimpleToastComponent = ({ message, onClose, closable }: {
  message: string;
  onClose: () => void;
  closable: boolean;
}) => (
  <div data-testid={`toast-${message}`}>
    <span>{message}</span>
    {closable && <button onClick={onClose}>Close</button>}
  </div>
);

const ComplexToastComponent = ({ title, content, onClose, closable }: {
  title: string;
  content: string;
  onClose: () => void;
  closable: boolean;
}) => (
  <div data-testid={`toast-${title}`}>
    <h3>{title}</h3>
    <p>{content}</p>
    {closable && <button onClick={onClose}>Close</button>}
  </div>
);

function TestUseToastConsumer() {
  const toast = useToast();
  const topRightToast = useToast({ position: 'topright' });

  return (
    <div>
      <button
        data-testid="show-simple-toast"
        onClick={() => {
          toast.show(SimpleToastComponent, { message: 'Simple Toast' });
        }}
      >
        Show Simple Toast
      </button>
      <button
        data-testid="show-complex-toast"
        onClick={() => {
          toast.show(ComplexToastComponent, { title: 'Complex', content: 'Complex Toast Content' });
        }}
      >
        Show Complex Toast
      </button>
      <button
        data-testid="show-with-options"
        onClick={() => {
          toast.show(SimpleToastComponent, { message: 'Toast with Options' }, {
            position: 'bottomright',
            duration: 0,
            closable: false,
          });
        }}
      >
        Show With Options
      </button>
      <button
        data-testid="show-with-defaults"
        onClick={() => {
          topRightToast.show(SimpleToastComponent, { message: 'Default Position' });
        }}
      >
        Show With Default Position
      </button>
      <button
        data-testid="show-override-defaults"
        onClick={() => {
          topRightToast.show(SimpleToastComponent, { message: 'Override Position' }, { position: 'topleft' });
        }}
      >
        Show Override Defaults
      </button>
    </div>
  );
}

function TestWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ToastProvider>
      {children}
    </ToastProvider>
  );
}

describe('useToast', () => {
  let consoleWarnSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllTimers();
    jest.useFakeTimers();
    consoleWarnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    consoleWarnSpy.mockRestore();
    consoleErrorSpy.mockRestore();
  });

  it('should show simple toast', () => {
    render(
      <TestWrapper>
        <TestUseToastConsumer />
      </TestWrapper>
    );

    fireEvent.click(screen.getByTestId('show-simple-toast'));

    expect(screen.getByTestId('toast-Simple Toast')).toBeInTheDocument();
  });

  it('should show complex toast', () => {
    render(
      <TestWrapper>
        <TestUseToastConsumer />
      </TestWrapper>
    );

    fireEvent.click(screen.getByTestId('show-complex-toast'));

    expect(screen.getByTestId('toast-Complex')).toBeInTheDocument();
    expect(screen.getByText('Complex Toast Content')).toBeInTheDocument();
  });

  it('should handle toast with options', () => {
    render(
      <TestWrapper>
        <TestUseToastConsumer />
      </TestWrapper>
    );

    fireEvent.click(screen.getByTestId('show-with-options'));

    expect(screen.getByTestId('toast-Toast with Options')).toBeInTheDocument();
    // Should be in bottom right container
    expect(screen.getByTestId('toast-container-bottomright')).toBeInTheDocument();
  });

  it('should apply default configuration', () => {
    render(
      <TestWrapper>
        <TestUseToastConsumer />
      </TestWrapper>
    );

    fireEvent.click(screen.getByTestId('show-with-defaults'));

    expect(screen.getByTestId('toast-Default Position')).toBeInTheDocument();
    // Should be in top right container due to default config
    expect(screen.getByTestId('toast-container-topright')).toBeInTheDocument();
  });

  it('should allow overriding default configuration', () => {
    render(
      <TestWrapper>
        <TestUseToastConsumer />
      </TestWrapper>
    );

    fireEvent.click(screen.getByTestId('show-override-defaults'));

    expect(screen.getByTestId('toast-Override Position')).toBeInTheDocument();
    // Should be in top left container, overriding the default topright
    expect(screen.getByTestId('toast-container-topleft')).toBeInTheDocument();
  });
});