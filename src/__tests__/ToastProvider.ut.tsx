import React from 'react';
import { render, screen, waitFor, act, fireEvent } from '@testing-library/react';
import { ToastProvider, useToastContext } from '../toasts/ToastProvider';
import { useToast } from '../useToast';

// Simple test toast component
const TestToast = ({ message, onClose, closable }: {
  message: string;
  onClose: () => void;
  closable: boolean;
}) => (
  <div data-testid={`toast-${message}`}>
    <span>{message}</span>
    {closable && <button onClick={onClose}>Close</button>}
  </div>
);

// Test component that uses the new API
function TestToastConsumer() {
  const { toasts } = useToastContext();
  const toast = useToast();

  return (
    <div>
      <div data-testid="toast-count">{toasts.length}</div>
      <button
        data-testid="show-toast"
        onClick={() => {
          toast.show(TestToast, { message: 'Test Toast' });
        }}
      >
        Show Toast
      </button>
      <button
        data-testid="show-toast-with-options"
        onClick={() => {
          toast.show(TestToast, { message: 'Test Toast Options' }, {
            position: 'topright',
            duration: 1000,
            closable: true,
            queue: false,
          });
        }}
      >
        Show Toast with Options
      </button>
      {toasts.length > 0 && (
        <button
          data-testid="close-first-toast"
          onClick={() => toasts[0].props.onClose()}
        >
          Close First Toast
        </button>
      )}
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

describe('ToastProvider', () => {
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    jest.clearAllTimers();
    jest.useFakeTimers();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    consoleErrorSpy.mockRestore();
  });

  it('should provide toast context', () => {
    render(
      <TestWrapper>
        <TestToastConsumer />
      </TestWrapper>
    );

    expect(screen.getByTestId('toast-count')).toHaveTextContent('0');
  });

  it('should show and close toasts', () => {
    render(
      <TestWrapper>
        <TestToastConsumer />
      </TestWrapper>
    );

    expect(screen.getByTestId('toast-count')).toHaveTextContent('0');

    // Show a toast
    act(() => {
      const showButton = screen.getByTestId('show-toast');
      showButton.click();
    });

    expect(screen.getByTestId('toast-count')).toHaveTextContent('1');
    expect(screen.getByTestId('toast-Test Toast')).toBeInTheDocument();

    // Close the toast
    act(() => {
      const closeButton = screen.getByTestId('close-first-toast');
      closeButton.click();
    });

    expect(screen.getByTestId('toast-count')).toHaveTextContent('0');
    expect(screen.queryByTestId('toast-Test Toast')).not.toBeInTheDocument();
  });

  it('should auto-dismiss toasts after duration', async () => {
    render(
      <TestWrapper>
        <TestToastConsumer />
      </TestWrapper>
    );

    // Show a toast with short duration
    act(() => {
      const showButton = screen.getByTestId('show-toast-with-options');
      showButton.click();
    });

    expect(screen.getByTestId('toast-count')).toHaveTextContent('1');

    // Fast-forward timers
    act(() => {
      jest.advanceTimersByTime(1000);
    });

    await waitFor(() => {
      expect(screen.getByTestId('toast-count')).toHaveTextContent('0');
    });
  });

  it('should throw error when used outside provider', () => {
    consoleErrorSpy.mockRestore();
    const testConsoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    const ComponentWithoutProvider = () => {
      try {
        useToastContext();
        return <div>Should not render</div>;
      } catch (error) {
        return <div data-testid="error">{(error as Error).message}</div>;
      }
    };

    render(<ComponentWithoutProvider />);

    expect(screen.getByTestId('error')).toHaveTextContent(
      'useToastContext must be used within a ToastProvider'
    );

    testConsoleErrorSpy.mockRestore();
  });

  it('should properly auto-dismiss multiple toasts with timers when queued', async () => {
    // Use real timers for this test since the bug occurs in real apps
    jest.useRealTimers();

    function TestMultipleToasts() {
      const { toasts } = useToastContext();
      const toast = useToast({ duration: 1000 });

      return (
        <div>
          <div data-testid="toast-count">{toasts.length}</div>
          <button
            data-testid="show-first-toast"
            onClick={() => {
              toast.show(TestToast, { message: 'First Toast' });
            }}
          >
            Show First Toast
          </button>
          <button
            data-testid="show-second-toast"
            onClick={() => {
              toast.show(TestToast, { message: 'Second Toast' });
            }}
          >
            Show Second Toast
          </button>
          <div data-testid="toast-messages">
            {toasts.map(t => t.props.message).join(', ')}
          </div>
        </div>
      );
    }

    render(
      <TestWrapper>
        <TestMultipleToasts />
      </TestWrapper>
    );

    expect(screen.getByTestId('toast-count')).toHaveTextContent('0');

    // Show first toast
    act(() => {
      screen.getByTestId('show-first-toast').click();
    });

    expect(screen.getByTestId('toast-count')).toHaveTextContent('1');
    expect(screen.getByTestId('toast-messages')).toHaveTextContent('First Toast');

    // Show second toast after 500ms
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
    });

    act(() => {
      screen.getByTestId('show-second-toast').click();
    });

    expect(screen.getByTestId('toast-count')).toHaveTextContent('2');
    expect(screen.getByTestId('toast-messages')).toHaveTextContent('Second Toast, First Toast');

    // Wait for first toast to disappear (500ms more = 1000ms total from first toast)
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
    });

    await waitFor(() => {
      expect(screen.getByTestId('toast-count')).toHaveTextContent('1');
      expect(screen.getByTestId('toast-messages')).toHaveTextContent('Second Toast');
    });

    // Wait for second toast to disappear (500ms more = 1000ms total from second toast)
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
    });

    await waitFor(() => {
      expect(screen.getByTestId('toast-count')).toHaveTextContent('0');
      expect(screen.getByTestId('toast-messages')).toHaveTextContent('');
    });

    // Restore fake timers for other tests
    jest.useFakeTimers();
  });

  it('should auto-dismiss single toast correctly', async () => {
    function TestSingleToast() {
      const { toasts } = useToastContext();
      const toast = useToast({ duration: 1000 });

      return (
        <div>
          <div data-testid="toast-count">{toasts.length}</div>
          <button
            data-testid="show-toast"
            onClick={() => {
              toast.show(TestToast, { message: 'Single Toast' });
            }}
          >
            Show Toast
          </button>
          <div data-testid="toast-messages">
            {toasts.map(t => t.props.message).join(', ')}
          </div>
        </div>
      );
    }

    render(
      <TestWrapper>
        <TestSingleToast />
      </TestWrapper>
    );

    expect(screen.getByTestId('toast-count')).toHaveTextContent('0');

    // Show toast
    act(() => {
      screen.getByTestId('show-toast').click();
    });

    expect(screen.getByTestId('toast-count')).toHaveTextContent('1');
    expect(screen.getByTestId('toast-messages')).toHaveTextContent('Single Toast');

    // Advance time to 1000ms (toast should disappear)
    act(() => {
      jest.advanceTimersByTime(1000);
    });

    await waitFor(() => {
      expect(screen.getByTestId('toast-count')).toHaveTextContent('0');
      expect(screen.getByTestId('toast-messages')).toHaveTextContent('');
    });
  });
});