import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { UIKitProvider } from '../Provider';
import { useModal } from '../useModal';
import { useModalInstance } from '../useModalInstance';

// Mock modal component for testing effects
function EffectsTestModal() {
  const modal = useModalInstance();

  return (
    <div data-testid="effects-modal">
      <button onClick={() => modal.resolve('closed')}>Close</button>
    </div>
  );
}

// Test wrapper for effects
function EffectsTestWrapper() {
  const modal = useModal([{ name: 'effects', comp: EffectsTestModal }]);

  return (
    <div>
      <button
        onClick={() => modal.open('effects', {}, { preventScroll: true, blurBackground: 5 })}
        data-testid="open-with-effects"
      >
        Open with effects
      </button>
      <button
        onClick={() => modal.open('effects', {}, { preventScroll: false, blurBackground: 0 })}
        data-testid="open-without-effects"
      >
        Open without effects
      </button>
    </div>
  );
}

describe('Modal Effects', () => {
  beforeEach(() => {
    // Reset document body styles before each test
    document.body.style.cssText = '';
    // Reset any other elements that might have blur applied
    const rootElement = document.querySelector('#root') || document.body.children[0];
    if (rootElement && rootElement !== document.body) {
      (rootElement as HTMLElement).style.cssText = '';
    }
  });

  afterEach(() => {
    // Clean up any applied styles after each test
    document.body.style.cssText = '';
    const rootElement = document.querySelector('#root') || document.body.children[0];
    if (rootElement && rootElement !== document.body) {
      (rootElement as HTMLElement).style.cssText = '';
    }
  });

  it('applies scroll prevention when preventScroll is true', async () => {
    render(
      <UIKitProvider>
        <EffectsTestWrapper />
      </UIKitProvider>
    );

    // Check initial state
    expect(document.body.style.overflow).toBe('');

    fireEvent.click(screen.getByTestId('open-with-effects'));

    await waitFor(() => {
      expect(screen.getByTestId('effects-modal')).toBeInTheDocument();
    });

    // Should have scroll prevention applied
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.body.style.position).toBe('fixed');

    // Close the modal
    fireEvent.click(screen.getByText('Close'));

    await waitFor(() => {
      expect(screen.queryByTestId('effects-modal')).not.toBeInTheDocument();
    });

    // Should restore scroll after closing
    expect(document.body.style.overflow).toBe('');
    expect(document.body.style.position).toBe('');
  });

  it('does not apply scroll prevention when preventScroll is false', async () => {
    render(
      <UIKitProvider>
        <EffectsTestWrapper />
      </UIKitProvider>
    );

    // Check initial state
    expect(document.body.style.overflow).toBe('');

    fireEvent.click(screen.getByTestId('open-without-effects'));

    await waitFor(() => {
      expect(screen.getByTestId('effects-modal')).toBeInTheDocument();
    });

    // Should NOT have scroll prevention applied
    expect(document.body.style.overflow).toBe('');
    expect(document.body.style.position).toBe('');
  });

  it('applies and removes blur effect correctly', async () => {
    render(
      <div id="root">
        <UIKitProvider>
          <EffectsTestWrapper />
        </UIKitProvider>
      </div>
    );

    const rootElement = document.getElementById('root');
    expect(rootElement).toBeInTheDocument();

    // Check initial state - no blur
    expect(rootElement!.style.filter).toBe('');

    fireEvent.click(screen.getByTestId('open-with-effects'));

    await waitFor(() => {
      expect(screen.getByTestId('effects-modal')).toBeInTheDocument();
    });

    // Should have blur applied
    expect(rootElement!.style.filter).toBe('blur(5px)');

    // Close the modal
    fireEvent.click(screen.getByText('Close'));

    await waitFor(() => {
      expect(screen.queryByTestId('effects-modal')).not.toBeInTheDocument();
    });

    // Should remove blur after closing
    expect(rootElement!.style.filter).toBe('');
  });

  it('does not apply blur when blurBackground is 0', async () => {
    render(
      <div id="root">
        <UIKitProvider>
          <EffectsTestWrapper />
        </UIKitProvider>
      </div>
    );

    const rootElement = document.getElementById('root');
    expect(rootElement).toBeInTheDocument();

    fireEvent.click(screen.getByTestId('open-without-effects'));

    await waitFor(() => {
      expect(screen.getByTestId('effects-modal')).toBeInTheDocument();
    });

    // Should NOT have blur applied
    expect(rootElement!.style.filter).toBe('');
  });

  it('handles multiple modals with different effects', async () => {
    const MultiModalWrapper = () => {
      const modal = useModal([{ name: 'effects', comp: EffectsTestModal }]);

      return (
        <div>
          <button
            onClick={() => modal.open('effects', {}, { preventScroll: true })}
            data-testid="open-first"
          >
            Open First
          </button>
          <button
            onClick={() => modal.open('effects', {}, { preventScroll: false })}
            data-testid="open-second"
          >
            Open Second
          </button>
        </div>
      );
    };

    render(
      <UIKitProvider>
        <MultiModalWrapper />
      </UIKitProvider>
    );

    // Open first modal with scroll prevention
    fireEvent.click(screen.getByTestId('open-first'));

    await waitFor(() => {
      expect(screen.getAllByTestId('effects-modal')).toHaveLength(1);
    });

    expect(document.body.style.overflow).toBe('hidden');

    // Open second modal without scroll prevention (should not affect the first)
    fireEvent.click(screen.getByTestId('open-second'));

    await waitFor(() => {
      expect(screen.getAllByTestId('effects-modal')).toHaveLength(2);
    });

    // Scroll should still be prevented (due to first modal)
    expect(document.body.style.overflow).toBe('hidden');
  });
});