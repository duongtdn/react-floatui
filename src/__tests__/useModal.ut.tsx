import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { FloatUIProvider } from '../Provider';
import { useModal } from '../useModal';
import { useModalInstance } from '../useModalInstance';

// Test modal component
function TestModal({ message }: { message: string }) {
  const modal = useModalInstance();

  return (
    <div data-testid="test-modal">
      <p>{message}</p>
      <button onClick={() => modal.resolve('success')}>Close</button>
    </div>
  );
}

// Component using modal without defaults
function BasicModalComponent() {
  const modal = useModal(); // No defaults
  const [result, setResult] = React.useState<string>('');

  const handleShow = async () => {
    try {
      const res = await modal.show(TestModal, { message: 'Basic Modal Test' });
      setResult(`Resolved: ${res}`);
    } catch (error) {
      setResult(`Rejected: ${error}`);
    }
  };

  return (
    <div>
      <button onClick={handleShow} data-testid="new-api-show">
        Show Modal
      </button>
      <div data-testid="new-api-result">{result}</div>
    </div>
  );
}

// Component using modal with defaults
function ModalWithDefaultsComponent() {
  const modal = useModal({
    animation: { type: 'scale', duration: 300 },
    overlay: { opacity: 0.8 },
    closeOnEsc: false
  }); // API with defaults

  const [result, setResult] = React.useState<string>('');

  const handleShow = async (overrideOptions?: any) => {
    try {
      const res = await modal.show(
        TestModal,
        { message: 'With Defaults' },
        overrideOptions
      );
      setResult(`Resolved: ${res}`);
    } catch (error) {
      setResult(`Rejected: ${error}`);
    }
  };

  return (
    <div>
      <button onClick={() => handleShow()} data-testid="defaults-show">
        Show Modal (With Defaults)
      </button>
      <button
        onClick={() => handleShow({ closeOnEsc: true })}
        data-testid="defaults-override"
      >
        Show Modal (Override Defaults)
      </button>
      <div data-testid="defaults-result">{result}</div>
    </div>
  );
}

// Test isolation - multiple instances
function MultipleInstancesComponent() {
  const modal1 = useModal({ animation: { type: 'fade' } });
  const modal2 = useModal({ animation: { type: 'scale' } });
  const modal3 = useModal({ closeOnEsc: true });

  const [results, setResults] = React.useState<string[]>([]);

  const addResult = (result: string) => {
    setResults(prev => [...prev, result]);
  };

  return (
    <div>
      <button
        onClick={async () => {
          try {
            const res = await modal1.show(TestModal, { message: 'Fade modal' });
            addResult(`Modal1: ${res}`);
          } catch (error) {
            addResult(`Modal1 error: ${error}`);
          }
        }}
        data-testid="modal1-show"
      >
        Modal 1 (Fade)
      </button>

      <button
        onClick={async () => {
          try {
            const res = await modal2.show(TestModal, { message: 'Scale modal' });
            addResult(`Modal2: ${res}`);
          } catch (error) {
            addResult(`Modal2 error: ${error}`);
          }
        }}
        data-testid="modal2-show"
      >
        Modal 2 (Scale)
      </button>

      <button
        onClick={async () => {
          try {
            const res = await modal3.show(TestModal, { message: 'Close on ESC modal' });
            addResult(`Modal3: ${res}`);
          } catch (error) {
            addResult(`Modal3 error: ${error}`);
          }
        }}
        data-testid="modal3-open"
      >
        Modal 3 (Close on ESC)
      </button>

      <div data-testid="multiple-results">
        {results.join(', ')}
      </div>
    </div>
  );
}

describe('useModal Hook', () => {
  describe('Basic modal functionality', () => {
    it('should show modal without default options', async () => {
      render(
        <FloatUIProvider>
          <BasicModalComponent />
        </FloatUIProvider>
      );

      fireEvent.click(screen.getByTestId('new-api-show'));

      await waitFor(() => {
        expect(screen.getByTestId('test-modal')).toBeInTheDocument();
      });

      fireEvent.click(screen.getByText('Close'));

      await waitFor(() => {
        expect(screen.getByTestId('new-api-result')).toHaveTextContent('Resolved: success');
      });
    });
  });

  describe('Default configuration', () => {
    it('should apply default options', async () => {
      render(
        <FloatUIProvider>
          <ModalWithDefaultsComponent />
        </FloatUIProvider>
      );

      fireEvent.click(screen.getByTestId('defaults-show'));

      await waitFor(() => {
        expect(screen.getByTestId('test-modal')).toBeInTheDocument();
      });

      // Test that ESC doesn't close (default closeOnEsc: false)
      fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' });

      await new Promise(resolve => setTimeout(resolve, 100));
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();

      fireEvent.click(screen.getByText('Close'));

      await waitFor(() => {
        expect(screen.getByTestId('defaults-result')).toHaveTextContent('Resolved: success');
      });
    });

    it('should allow overriding defaults', async () => {
      render(
        <FloatUIProvider>
          <ModalWithDefaultsComponent />
        </FloatUIProvider>
      );

      fireEvent.click(screen.getByTestId('defaults-override'));

      await waitFor(() => {
        expect(screen.getByTestId('test-modal')).toBeInTheDocument();
      });

      // Test that ESC closes (overridden closeOnEsc: true)
      fireEvent.keyDown(document, { key: 'Escape', code: 'Escape' });

      await waitFor(() => {
        expect(screen.queryByTestId('test-modal')).not.toBeInTheDocument();
      });
    });
  });

  describe('Instance isolation', () => {
    it('should maintain separate configurations across multiple instances', async () => {
      render(
        <FloatUIProvider>
          <MultipleInstancesComponent />
        </FloatUIProvider>
      );

      // Test that all three different modal instances work independently
      fireEvent.click(screen.getByTestId('modal1-show'));

      await waitFor(() => {
        expect(screen.getByTestId('test-modal')).toBeInTheDocument();
      });

      fireEvent.click(screen.getByText('Close'));

      await waitFor(() => {
        expect(screen.getByTestId('multiple-results')).toHaveTextContent('Modal1: success');
      });

      fireEvent.click(screen.getByTestId('modal2-show'));

      await waitFor(() => {
        expect(screen.getByTestId('test-modal')).toBeInTheDocument();
      });

      fireEvent.click(screen.getByText('Close'));

      await waitFor(() => {
        expect(screen.getByTestId('multiple-results')).toHaveTextContent('Modal1: success, Modal2: success');
      });

      fireEvent.click(screen.getByTestId('modal3-open'));

      await waitFor(() => {
        expect(screen.getByTestId('test-modal')).toBeInTheDocument();
      });

      fireEvent.click(screen.getByText('Close'));

      await waitFor(() => {
        expect(screen.getByTestId('multiple-results')).toHaveTextContent('Modal1: success, Modal2: success, Modal3: success');
      });
    });
  });
});