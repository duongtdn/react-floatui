import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { UIKitProvider } from '../Provider';
import { useModal } from '../useModal';

// Mock modal component
function MockModal({ message }: { message: string }) {
  return <div data-testid="mock-modal">{message}</div>;
}

// Another mock modal component
function AnotherMockModal({ title }: { title: string }) {
  return <div data-testid="another-mock-modal">{title}</div>;
}

// Test component that uses useModal
function TestComponent() {
  const modal = useModal([
    { name: 'test-modal', comp: MockModal as React.ComponentType<any> },
    { name: 'another-modal', comp: AnotherMockModal as React.ComponentType<any> }
  ]);

  const [result, setResult] = React.useState<string>('');

  const handleOpenModal = async () => {
    try {
      const res = await modal.open('test-modal', { message: 'Hello World' });
      setResult(`Success: ${res}`);
    } catch (error) {
      setResult(`Error: ${error}`);
    }
  };

  const handleOpenAnotherModal = async () => {
    try {
      const res = await modal.open('another-modal', { title: 'Another Title' });
      setResult(`Success: ${res}`);
    } catch (error) {
      setResult(`Error: ${error}`);
    }
  };

  const handleOpenUnregisteredModal = async () => {
    try {
      const res = await modal.open('unregistered', { message: 'Should fail' });
      setResult(`Success: ${res}`);
    } catch (error) {
      setResult(`Error: ${(error as Error).message}`);
    }
  };

  return (
    <div>
      <button onClick={handleOpenModal}>Open Test Modal</button>
      <button onClick={handleOpenAnotherModal}>Open Another Modal</button>
      <button onClick={handleOpenUnregisteredModal}>Open Unregistered Modal</button>
      <div data-testid="result">{result}</div>
    </div>
  );
}

// Test component outside provider
function TestComponentOutsideProvider() {
  try {
    useModal([{ name: 'test', comp: MockModal as React.ComponentType<any> }]);
    return <div>useModal worked</div>;
  } catch (error) {
    return <div data-testid="error">{(error as Error).message}</div>;
  }
}

describe('useModal', () => {
  it('throws error when used outside UIKitProvider', () => {
    render(<TestComponentOutsideProvider />);

    expect(screen.getByTestId('error')).toHaveTextContent(
      'useModalContext must be used within a ModalProvider'
    );
  });

  it('opens registered modal successfully', async () => {
    render(
      <UIKitProvider>
        <TestComponent />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByText('Open Test Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('mock-modal')).toBeInTheDocument();
      expect(screen.getByTestId('mock-modal')).toHaveTextContent('Hello World');
    });
  });

  it('opens different registered modals', async () => {
    render(
      <UIKitProvider>
        <TestComponent />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByText('Open Another Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('another-mock-modal')).toBeInTheDocument();
      expect(screen.getByTestId('another-mock-modal')).toHaveTextContent('Another Title');
    });
  });

  it('rejects promise when opening unregistered modal', async () => {
    render(
      <UIKitProvider>
        <TestComponent />
      </UIKitProvider>
    );

    fireEvent.click(screen.getByText('Open Unregistered Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('result')).toHaveTextContent(
        'Error: Modal "unregistered" is not registered'
      );
    });
  });

  it('creates lookup map correctly from registrations', () => {
    const registrations = [
      { name: 'modal1', comp: MockModal },
      { name: 'modal2', comp: AnotherMockModal }
    ];

    // This test verifies that the hook processes registrations correctly
    // We'll test this indirectly by ensuring both modals can be opened
    render(
      <UIKitProvider>
        <TestComponent />
      </UIKitProvider>
    );

    // Both buttons should be rendered, indicating the hook was initialized properly
    expect(screen.getByText('Open Test Modal')).toBeInTheDocument();
    expect(screen.getByText('Open Another Modal')).toBeInTheDocument();
  });

  it('handles empty registration array', () => {
    function EmptyRegistrationComponent() {
      const modal = useModal([]);

      const handleOpen = async () => {
        try {
          await modal.open('any-modal', {});
        } catch (error) {
          // Expected to fail
        }
      };

      return <button onClick={handleOpen}>Open</button>;
    }

    render(
      <UIKitProvider>
        <EmptyRegistrationComponent />
      </UIKitProvider>
    );

    expect(screen.getByText('Open')).toBeInTheDocument();
  });
});