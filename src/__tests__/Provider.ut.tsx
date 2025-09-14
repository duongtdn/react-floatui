import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { UIKitProvider, useUIKitContext } from '../Provider';

// Test component that uses the context
function TestComponent() {
  const { modals, openModal, closeModal } = useUIKitContext();

  const handleOpenModal = () => {
    openModal('test', () => React.createElement('div', null, 'Test Modal'), { message: 'Hello' });
  };

  return (
    <div>
      <button onClick={handleOpenModal}>Open Modal</button>
      <div data-testid="modal-count">{modals.length}</div>
      {modals.map(modal => (
        <div key={modal.id} data-testid={`modal-${modal.id}`}>
          {modal.name}
          <button onClick={() => closeModal(modal.id)}>Close</button>
        </div>
      ))}
    </div>
  );
}

// Test component outside provider
function TestComponentOutsideProvider() {
  try {
    useUIKitContext();
    return <div>Context available</div>;
  } catch (error) {
    return <div data-testid="error">{(error as Error).message}</div>;
  }
}

describe('UIKitProvider', () => {
  it('provides context to child components', () => {
    render(
      <UIKitProvider>
        <TestComponent />
      </UIKitProvider>
    );

    expect(screen.getByTestId('modal-count')).toHaveTextContent('0');
    expect(screen.getByText('Open Modal')).toBeInTheDocument();
  });

  it('throws error when useUIKitContext is used outside provider', () => {
    render(<TestComponentOutsideProvider />);

    expect(screen.getByTestId('error')).toHaveTextContent(
      'useUIKitContext must be used within a UIKitProvider'
    );
  });

  it('opens modal when openModal is called', async () => {
    render(
      <UIKitProvider>
        <TestComponent />
      </UIKitProvider>
    );

    expect(screen.getByTestId('modal-count')).toHaveTextContent('0');

    fireEvent.click(screen.getByText('Open Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('modal-count')).toHaveTextContent('1');
    });
  });

  it('closes modal when closeModal is called', async () => {
    render(
      <UIKitProvider>
        <TestComponent />
      </UIKitProvider>
    );

    // Open modal
    fireEvent.click(screen.getByText('Open Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('modal-count')).toHaveTextContent('1');
    });

    // Close modal
    fireEvent.click(screen.getByText('Close'));

    await waitFor(() => {
      expect(screen.getByTestId('modal-count')).toHaveTextContent('0');
    });
  });

  it('generates unique modal IDs', async () => {
    render(
      <UIKitProvider>
        <TestComponent />
      </UIKitProvider>
    );

    // Open multiple modals
    fireEvent.click(screen.getByText('Open Modal'));
    fireEvent.click(screen.getByText('Open Modal'));

    await waitFor(() => {
      expect(screen.getByTestId('modal-count')).toHaveTextContent('2');
    });

    // Check that modal IDs are different
    const modalElements = screen.getAllByTestId(/modal-modal-/);
    expect(modalElements).toHaveLength(2);
    expect(modalElements[0].getAttribute('data-testid')).not.toBe(
      modalElements[1].getAttribute('data-testid')
    );
  });
});