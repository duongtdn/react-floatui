import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { UIKitProvider } from '../Provider';
import { useModal } from '../useModal';
import { useModalInstance } from '../useModalInstance';

// Modal component that uses useModalInstance
function TestModal({ message }: { message: string }) {
  const modal = useModalInstance();

  return (
    <div data-testid="test-modal">
      <p>{message}</p>
      <button onClick={() => modal.resolve('resolved')}>Resolve</button>
      <button onClick={() => modal.reject('rejected')}>Reject</button>
      <button onClick={() => modal.resolve()}>Resolve Without Value</button>
      <button onClick={() => modal.reject()}>Reject Without Value</button>
    </div>
  );
}

// Modal component that tests resolve with custom value
function ValueTestModal() {
  const modal = useModalInstance();

  return (
    <div data-testid="value-test-modal">
      <button onClick={() => modal.resolve({ success: true, data: 'test' })}>
        Resolve With Object
      </button>
      <button onClick={() => modal.reject(new Error('Custom error'))}>
        Reject With Error
      </button>
    </div>
  );
}

// Component outside modal context
function ComponentOutsideModal() {
  try {
    useModalInstance();
    return <div>useModalInstance worked</div>;
  } catch (error) {
    return <div data-testid="error">{(error as Error).message}</div>;
  }
}

// Component inside provider but outside modal context
function ComponentOutsideModalButInsideProvider() {
  try {
    useModalInstance();
    return <div>useModalInstance worked</div>;
  } catch (error) {
    return <div data-testid="modal-error">{(error as Error).message}</div>;
  }
}

// Test wrapper component
function TestWrapper() {
  const modal = useModal([
    { name: 'test-modal', comp: TestModal as React.ComponentType<any> },
    { name: 'value-test-modal', comp: ValueTestModal as React.ComponentType<any> }
  ]);

  const [result, setResult] = React.useState<string>('');

  const handleOpenModal = async () => {
    try {
      const res = await modal.open('test-modal', { message: 'Test Message' });
      setResult(`Resolved: ${res}`);
    } catch (error) {
      setResult(`Rejected: ${error}`);
    }
  };

  const handleOpenValueTestModal = async () => {
    try {
      const res = await modal.open('value-test-modal', {});
      setResult(`Resolved: ${JSON.stringify(res)}`);
    } catch (error) {
      if (error instanceof Error) {
        setResult(`Rejected: ${error.message}`);
      } else {
        setResult(`Rejected: ${JSON.stringify(error)}`);
      }
    }
  };

  return (
    <div>
      <button onClick={handleOpenModal}>Open Test Modal</button>
      <button onClick={handleOpenValueTestModal}>Open Value Test Modal</button>
      <div data-testid="result">{result}</div>
    </div>
  );
}

describe('useModalInstance', () => {
  it('throws error when used outside UIKitProvider', () => {
    render(<ComponentOutsideModal />);

    expect(screen.getByTestId('error')).toHaveTextContent(
      'useModalContext must be used within a ModalProvider'
    );
  });

  it('throws error when used inside provider but outside modal context', () => {
    render(
      <UIKitProvider>
        <ComponentOutsideModalButInsideProvider />
      </UIKitProvider>
    );

    expect(screen.getByTestId('modal-error')).toHaveTextContent(
      'useModalInstance must be used within a modal component'
    );
  });

  it('provides modal context inside modal component', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByText('Open Test Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
      expect(screen.getByText('Test Message')).toBeInTheDocument();
      expect(screen.getByText('Resolve')).toBeInTheDocument();
      expect(screen.getByText('Reject')).toBeInTheDocument();
    });
  });

  it('resolves modal with value', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByText('Open Test Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Resolve'));

    await waitFor(() => {
      expect(screen.getByTestId('result')).toHaveTextContent('Resolved: resolved');
      expect(screen.queryByTestId('test-modal')).not.toBeInTheDocument();
    });
  });

  it('rejects modal with value', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByText('Open Test Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Reject'));

    await waitFor(() => {
      expect(screen.getByTestId('result')).toHaveTextContent('Rejected: rejected');
      expect(screen.queryByTestId('test-modal')).not.toBeInTheDocument();
    });
  });

  it('resolves modal without value', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByText('Open Test Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Resolve Without Value'));

    await waitFor(() => {
      expect(screen.getByTestId('result')).toHaveTextContent('Resolved: undefined');
      expect(screen.queryByTestId('test-modal')).not.toBeInTheDocument();
    });
  });

  it('rejects modal without value', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByText('Open Test Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('test-modal')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Reject Without Value'));

    await waitFor(() => {
      expect(screen.getByTestId('result')).toHaveTextContent('Rejected: undefined');
      expect(screen.queryByTestId('test-modal')).not.toBeInTheDocument();
    });
  });

  it('handles complex resolve values', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByText('Open Value Test Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('value-test-modal')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Resolve With Object'));

    await waitFor(() => {
      expect(screen.getByTestId('result')).toHaveTextContent(
        'Resolved: {"success":true,"data":"test"}'
      );
      expect(screen.queryByTestId('value-test-modal')).not.toBeInTheDocument();
    });
  });

  it('handles error objects in rejection', async () => {
    render(
      <UIKitProvider>
        <TestWrapper />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByText('Open Value Test Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('value-test-modal')).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText('Reject With Error'));

    await waitFor(() => {
      expect(screen.getByTestId('result')).toHaveTextContent('Rejected: Custom error');
      expect(screen.queryByTestId('value-test-modal')).not.toBeInTheDocument();
    });
  });
});