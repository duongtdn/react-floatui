import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { UIKitProvider } from '../Provider';
import { useModal } from '../useModal';
import { useModalInstance } from '../useModalInstance';

// Mock modal component for testing
function TestModal({ message }: { message: string }) {
  const modal = useModalInstance();

  return (
    <div data-testid="test-modal">
      <p>{message}</p>
      <button onClick={() => modal.resolve('success')}>Close</button>
    </div>
  );
}

// Test wrapper component
function TestWrapper() {
  const modal = useModal([{ name: 'test', comp: TestModal as React.ComponentType<any> }]);
  const [result, setResult] = React.useState<string>('');

  const openModalWithOptions = async (options: any) => {
    try {
      const res = await modal.open('test', { message: 'Test message' }, options);
      setResult(`Resolved: ${res}`);
    } catch (error) {
      setResult(`Rejected: ${error}`);
    }
  };

  return (
    <div>
      <button
        onClick={() => openModalWithOptions({})}
        data-testid="open-default"
      >
        Open with defaults
      </button>
      <button
        onClick={() => openModalWithOptions({ closeOnEsc: false })}
        data-testid="open-no-esc"
      >
        Open without ESC close
      </button>
      <button
        onClick={() => openModalWithOptions({ closeOnClickOutside: false })}
        data-testid="open-no-outside-click"
      >
        Open without outside click
      </button>
      <button
        onClick={() => openModalWithOptions({ overlay: false })}
        data-testid="open-no-overlay"
      >
        Open without overlay
      </button>
      <button
        onClick={() => openModalWithOptions({
          overlay: { color: '255, 0, 0', opacity: 0.8 }
        })}
        data-testid="open-custom-overlay"
      >
        Open with custom overlay
      </button>
      <button
        onClick={() => openModalWithOptions({ blurBackground: 5 })}
        data-testid="open-with-blur"
      >
        Open with blur
      </button>
      <button
        onClick={() => openModalWithOptions({ preventScroll: false })}
        data-testid="open-allow-scroll"
      >
        Open allowing scroll
      </button>
      <div data-testid="result">{result}</div>
    </div>
  );
}

describe('Modal Options', () => {
  beforeEach(() => {
    // Reset document body styles before each test
    document.body.style.cssText = '';
  });

  afterEach(() => {
    // Clean up any applied styles after each test
    document.body.style.cssText = '';
    const rootElement = document.querySelector('#root') || document.body.children[0];
    if (rootElement && rootElement !== document.body) {
      (rootElement as HTMLElement).style.cssText = '';
    }
  });

  it('applies default options when none specified', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByTestId('open-default'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    // Should NOT close on ESC by default (changed from true to false)
    fireEvent.keyDown(document, { key: 'Escape' });

    // Wait a bit to ensure it doesn't close
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    expect(screen.getByTestId('result')).toHaveTextContent('');
  });  it('respects closeOnEsc: false option', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByTestId('open-no-esc'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    // Should NOT close on ESC
    fireEvent.keyDown(document, { key: 'Escape' });

    // Wait a bit to ensure it doesn't close
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    expect(screen.getByTestId('result')).toHaveTextContent('');
  });

  it('respects closeOnClickOutside: false option', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByTestId('open-no-outside-click'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    // Find the overlay div (should be the parent of the modal content wrapper)
    const modalContent = screen.getByTestId('test-modal');
    // Navigate up: test-modal -> div (stopPropagation wrapper) -> div (overlay with onClick)
    const overlay = modalContent.parentElement?.parentElement;

    if (overlay) {
      fireEvent.click(overlay);
    }

    // Wait a bit to ensure it doesn't close
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    expect(screen.getByTestId('result')).toHaveTextContent('');
  });

  it('does not close on outside click by default', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByTestId('open-default'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    // Find the overlay div (should be the parent of the modal content wrapper)
    const modalContent = screen.getByTestId('test-modal');
    // Navigate up: test-modal -> div (stopPropagation wrapper) -> div (overlay with onClick)
    const overlay = modalContent.parentElement?.parentElement;

    if (overlay) {
      fireEvent.click(overlay);
    }

    // Wait a bit to ensure it doesn't close (changed default behavior)
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    expect(screen.getByTestId('result')).toHaveTextContent('');
  });  it('renders without overlay when overlay: false', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByTestId('open-no-overlay'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    // Check that the overlay has no background color
    const modalOverlay = screen.getByTestId('test-modal').closest('div');
    expect(modalOverlay).toHaveStyle({ backgroundColor: '' });
  });

  it('allows modal to be closed via button', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByTestId('open-default'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Close'));

    await waitFor(() => {
      expect(screen.getByTestId('result')).toHaveTextContent('Resolved: success');
    });
  });

  it('prevents event propagation on modal content click', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByTestId('open-default'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    // Click on the modal content (should not close)
    fireEvent.click(screen.getByTestId('test-modal'));

    // Wait a bit to ensure it doesn't close
    await new Promise(resolve => setTimeout(resolve, 100));

    expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    expect(screen.getByTestId('result')).toHaveTextContent('');
  });

  it('closes on ESC when explicitly enabled', async () => {
    const TestWrapperWithEsc = () => {
      const modal = useModal([{ name: 'test', comp: TestModal as React.ComponentType<any> }]);
      const [result, setResult] = React.useState<string>('');

      const openModalWithEsc = async () => {
        try {
          const res = await modal.open('test', { message: 'Test message' }, { closeOnEsc: true });
          setResult(`Resolved: ${res}`);
        } catch (error) {
          setResult(`Rejected: ${error}`);
        }
      };

      return (
        <div>
          <button onClick={openModalWithEsc} data-testid="open-with-esc">
            Open with ESC
          </button>
          <div data-testid="result">{result}</div>
        </div>
      );
    };

    render(
      <UIKitProvider>
        <TestWrapperWithEsc />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByTestId('open-with-esc'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    fireEvent.keyDown(document, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.getByTestId('result')).toHaveTextContent('Rejected: undefined');
    });
  });

  it('closes on outside click when explicitly enabled', async () => {
    const TestWrapperWithOutsideClick = () => {
      const modal = useModal([{ name: 'test', comp: TestModal as React.ComponentType<any> }]);
      const [result, setResult] = React.useState<string>('');

      const openModalWithOutsideClick = async () => {
        try {
          const res = await modal.open('test', { message: 'Test message' }, { closeOnClickOutside: true });
          setResult(`Resolved: ${res}`);
        } catch (error) {
          setResult(`Rejected: ${error}`);
        }
      };

      return (
        <div>
          <button onClick={openModalWithOutsideClick} data-testid="open-with-outside-click">
            Open with outside click
          </button>
          <div data-testid="result">{result}</div>
        </div>
      );
    };

    render(
      <UIKitProvider>
        <TestWrapperWithOutsideClick />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByTestId('open-with-outside-click'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    // Find the overlay div and click it
    const modalContent = screen.getByTestId('test-modal');
    const overlay = modalContent.parentElement?.parentElement;

    if (overlay) {
      fireEvent.click(overlay);
    }

    await waitFor(() => {
      expect(screen.getByTestId('result')).toHaveTextContent('Rejected: undefined');
    });
  });
});