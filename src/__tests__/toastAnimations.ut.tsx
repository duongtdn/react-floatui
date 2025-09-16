import { act, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { ToastProvider } from '../toasts/ToastProvider';
import { useToast } from '../useToast';
import type { ToastAnimationConfig, ToastAnimationOptions } from '../toasts/types';

// Mock component for testing
function TestToast({ message, onClose, closable }: { message: string; onClose?: () => void; closable?: boolean }) {
  return (
    <div data-testid="test-toast">
      <span>{message}</span>
      {closable && onClose && (
        <button onClick={onClose} data-testid="close-button">×</button>
      )}
    </div>
  );
}

// Test component to trigger toast animations
function ToastAnimationTestComponent({
  animation,
  message = 'Test toast',
  onToastShown
}: {
  animation?: ToastAnimationOptions | ToastAnimationConfig;
  message?: string;
  onToastShown?: () => void;
}) {
  const toast = useToast();

  const showToast = () => {
    const handle = toast.show(TestToast, { message }, { animation, duration: 0, closable: true }); // Enable close button for tests
    onToastShown?.();
    return handle;
  };

  return (
    <div>
      <button onClick={showToast} data-testid="show-toast-button">
        Show Toast
      </button>
    </div>
  );
}

describe('Toast Animations', () => {
  // Helper to render component with ToastProvider
  const renderWithProvider = (component: React.ReactElement) => {
    return render(
      <ToastProvider>
        {component}
      </ToastProvider>
    );
  };

  beforeEach(() => {
    jest.clearAllTimers();
    jest.useFakeTimers();

    // Store original requestAnimationFrame
    const originalRAF = (globalThis as any).requestAnimationFrame;

    // Mock requestAnimationFrame to be synchronous for testing
    (globalThis as any).requestAnimationFrame = jest.fn(cb => {
      setTimeout(cb, 0);
      return 0;
    });

    // Store original for restoration
    (globalThis as any).__originalRAF = originalRAF;
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();

    // Restore original requestAnimationFrame
    const originalRAF = (globalThis as any).__originalRAF;
    if (originalRAF) {
      (globalThis as any).requestAnimationFrame = originalRAF;
    } else {
      delete (globalThis as any).requestAnimationFrame;
    }
    delete (globalThis as any).__originalRAF;
  });

  describe('Basic Animation Configuration', () => {
    it('should handle no animation configuration', async () => {
      renderWithProvider(
        <ToastAnimationTestComponent />
      );

      const showButton = screen.getByTestId('show-toast-button');
      act(() => {
        showButton.click();
      });

      // Toast should appear immediately without animation
      expect(screen.getByTestId('test-toast')).toBeInTheDocument();

      // Check that animation state is set to visible
      const toastItem = screen.getByTestId('test-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');
    });

    it('should handle shorthand animation config (flyin)', async () => {
      const animation: ToastAnimationConfig = {
        type: 'flyin',
        direction: 'top',
        duration: 300
      };

      renderWithProvider(
        <ToastAnimationTestComponent animation={animation} />
      );

      const showButton = screen.getByTestId('show-toast-button');
      act(() => {
        showButton.click();
      });

      // Toast should start in entering state
      const toastItem = screen.getByTestId('test-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      // After animation duration, should transition to visible
      // Need to advance timers for both requestAnimationFrame (0ms) and the animation duration (300ms)
      act(() => {
        jest.advanceTimersByTime(0); // Process requestAnimationFrame
        jest.advanceTimersByTime(300); // Process animation duration
      });

      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');
    });

    it('should handle shorthand animation config (fade)', async () => {
      const animation: ToastAnimationConfig = {
        type: 'fade',
        duration: 250
      };

      renderWithProvider(
        <ToastAnimationTestComponent animation={animation} />
      );

      const showButton = screen.getByTestId('show-toast-button');
      act(() => {
        showButton.click();
      });

      const toastItem = screen.getByTestId('test-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      act(() => {
        jest.advanceTimersByTime(0); // Process requestAnimationFrame
        jest.advanceTimersByTime(250); // Process animation duration
      });

      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');
    });

    it('should handle shorthand animation config (scale)', async () => {
      const animation: ToastAnimationConfig = {
        type: 'scale',
        duration: 200
      };

      renderWithProvider(
        <ToastAnimationTestComponent animation={animation} />
      );

      const showButton = screen.getByTestId('show-toast-button');
      act(() => {
        showButton.click();
      });

      const toastItem = screen.getByTestId('test-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      act(() => {
        jest.advanceTimersByTime(0); // Process requestAnimationFrame
        jest.advanceTimersByTime(200); // Process animation duration
      });

      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');
    });
  });

  describe('Advanced Animation Configuration', () => {
    it('should handle full animation options with entry and exit', async () => {
      const animation: ToastAnimationOptions = {
        entry: {
          type: 'flyin',
          direction: 'left',
          duration: 300
        },
        exit: {
          type: 'fade',
          duration: 200
        }
      };

      renderWithProvider(
        <ToastAnimationTestComponent animation={animation} />
      );

      const showButton = screen.getByTestId('show-toast-button');
      act(() => {
        showButton.click();
      });

      const toastItem = screen.getByTestId('test-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      // Wait for entry animation to complete
      act(() => {
        jest.advanceTimersByTime(0); // Process requestAnimationFrame
        jest.advanceTimersByTime(300); // Process animation duration
      });

      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');
    });

    it('should use default exit animation when only entry is specified', async () => {
      const animation: ToastAnimationOptions = {
        entry: {
          type: 'scale',
          duration: 300
        }
      };

      renderWithProvider(
        <ToastAnimationTestComponent animation={animation} />
      );

      const showButton = screen.getByTestId('show-toast-button');
      act(() => {
        showButton.click();
      });

      // Should start with entering state
      const toastItem = screen.getByTestId('test-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      // Entry animation should complete
      act(() => {
        jest.advanceTimersByTime(0); // Process requestAnimationFrame
        jest.advanceTimersByTime(300); // Process animation duration
      });

      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');
    });
  });

  describe('Animation Direction Support', () => {
    const directions: Array<'top' | 'left' | 'right' | 'bottom'> = ['top', 'left', 'right', 'bottom'];

    directions.forEach(direction => {
      it(`should handle flyin animation from ${direction}`, async () => {
        const animation: ToastAnimationConfig = {
          type: 'flyin',
          direction,
          duration: 300
        };

        renderWithProvider(
          <ToastAnimationTestComponent animation={animation} />
        );

        const showButton = screen.getByTestId('show-toast-button');
        act(() => {
          showButton.click();
        });

        const toastItem = screen.getByTestId('test-toast').closest('[data-testid^="toast-item-"]');
        expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

        // Wait for requestAnimationFrame and initial delay to complete
        act(() => {
          jest.advanceTimersByTime(0); // Process requestAnimationFrame
        });

        // Now check that the component has appropriate transform styles
        const computedStyle = getComputedStyle(toastItem as Element);
        expect(computedStyle.transition).toContain('300ms');

        act(() => {
          jest.advanceTimersByTime(300); // Complete animation duration
        });

        expect(toastItem).toHaveAttribute('data-animation-state', 'visible');
      });
    });
  });

  describe('Animation Duration Handling', () => {
    it('should respect custom durations', async () => {
      const animation: ToastAnimationConfig = {
        type: 'fade',
        duration: 500
      };

      renderWithProvider(
        <ToastAnimationTestComponent animation={animation} />
      );

      const showButton = screen.getByTestId('show-toast-button');
      act(() => {
        showButton.click();
      });

      const toastItem = screen.getByTestId('test-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      // Should still be entering after 300ms (shorter than the 500ms duration)
      act(() => {
        jest.advanceTimersByTime(0); // Process requestAnimationFrame
        jest.advanceTimersByTime(300); // Process partial animation duration
      });
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      // Should transition to visible after full 500ms
      act(() => {
        jest.advanceTimersByTime(200); // Complete the remaining 200ms
      });
      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');
    });

    it('should use default duration when not specified', async () => {
      const animation: ToastAnimationConfig = {
        type: 'scale'
        // No duration specified, should use default (300ms)
      };

      renderWithProvider(
        <ToastAnimationTestComponent animation={animation} />
      );

      const showButton = screen.getByTestId('show-toast-button');
      act(() => {
        showButton.click();
      });

      const toastItem = screen.getByTestId('test-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      // Should transition to visible after default 300ms
      act(() => {
        jest.advanceTimersByTime(0); // Process requestAnimationFrame
        jest.advanceTimersByTime(300); // Process default animation duration
      });
      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');
    });
  });

  describe('Exit Animation Behavior', () => {
    it('should handle exit animation on close', async () => {
      const animation: ToastAnimationOptions = {
        entry: {
          type: 'flyin',
          direction: 'top',
          duration: 200
        },
        exit: {
          type: 'fade',
          duration: 150
        }
      };

      let toastHandle: any;
      renderWithProvider(
        <ToastAnimationTestComponent
          animation={animation}
          onToastShown={() => {
            // We need to get the handle to close the toast
          }}
        />
      );

      const showButton = screen.getByTestId('show-toast-button');
      act(() => {
        showButton.click();
      });

      // Wait for entry animation
      act(() => {
        jest.advanceTimersByTime(0); // Process requestAnimationFrame
        jest.advanceTimersByTime(200); // Process entry animation duration
      });

      const toastItem = screen.getByTestId('test-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');

      // Manually close the toast to test exit animation
      const closeButton = screen.getByTestId('close-button');
      act(() => {
        closeButton.click();
      });

      // Toast should transition to exiting state
      expect(toastItem).toHaveAttribute('data-animation-state', 'exiting');

      // After exit animation duration, toast should be removed
      act(() => {
        jest.advanceTimersByTime(150); // Exit animation duration
      });

      expect(screen.queryByTestId('test-toast')).not.toBeInTheDocument();
    });

    it('should close immediately when no exit animation is specified', async () => {
      renderWithProvider(
        <ToastAnimationTestComponent />
      );

      const showButton = screen.getByTestId('show-toast-button');
      act(() => {
        showButton.click();
      });

      expect(screen.getByTestId('test-toast')).toBeInTheDocument();

      const closeButton = screen.getByTestId('close-button');
      act(() => {
        closeButton.click();
      });

      // Should be removed immediately without exit animation
      expect(screen.queryByTestId('test-toast')).not.toBeInTheDocument();
    });
  });

  describe('Multiple Toasts with Animations', () => {
    it('should handle multiple animated toasts', async () => {
      const animation: ToastAnimationConfig = {
        type: 'flyin',
        direction: 'top',
        duration: 300
      };

      function MultipleToastsTest() {
        const toast = useToast();

        const showToasts = () => {
          toast.show(TestToast, { message: 'Toast 1' }, { animation, duration: 0 });
          setTimeout(() => {
            toast.show(TestToast, { message: 'Toast 2' }, { animation, duration: 0 });
          }, 100);
        };

        return (
          <button onClick={showToasts} data-testid="show-multiple-toasts">
            Show Multiple Toasts
          </button>
        );
      }

      renderWithProvider(<MultipleToastsTest />);

      const showButton = screen.getByTestId('show-multiple-toasts');
      act(() => {
        showButton.click();
      });

      // First toast should appear
      expect(screen.getByText('Toast 1')).toBeInTheDocument();

      // Advance time to show second toast
      act(() => {
        jest.advanceTimersByTime(100);
      });

      expect(screen.getByText('Toast 2')).toBeInTheDocument();

      // Both toasts should eventually be visible
      act(() => {
        jest.advanceTimersByTime(300);
      });

      const toastItems = screen.getAllByTestId('test-toast');
      expect(toastItems).toHaveLength(2);
    });
  });

  describe('Animation Error Handling', () => {
    it('should handle malformed animation config gracefully', async () => {
      const animation = {
        type: 'invalid-type'
      } as any;

      renderWithProvider(
        <ToastAnimationTestComponent animation={animation} />
      );

      const showButton = screen.getByTestId('show-toast-button');

      // Should not throw an error
      expect(() => {
        act(() => {
          showButton.click();
        });
      }).not.toThrow();

      // Toast should still be displayed
      expect(screen.getByTestId('test-toast')).toBeInTheDocument();
    });

    it('should handle missing animation properties', async () => {
      const animation = {} as ToastAnimationConfig;

      renderWithProvider(
        <ToastAnimationTestComponent animation={animation} />
      );

      const showButton = screen.getByTestId('show-toast-button');

      expect(() => {
        act(() => {
          showButton.click();
        });
      }).not.toThrow();

      expect(screen.getByTestId('test-toast')).toBeInTheDocument();
    });
  });

  describe('Animation Integration with Other Options', () => {
    it('should work with auto-dismiss and animations', async () => {
      const animation: ToastAnimationConfig = {
        type: 'fade',
        duration: 200
      };

      function AutoDismissAnimationTest() {
        const toast = useToast();

        const showToast = () => {
          toast.show(TestToast, { message: 'Auto-dismiss toast' }, {
            animation,
            duration: 1000 // Auto dismiss after 1 second
          });
        };

        return (
          <button onClick={showToast} data-testid="show-auto-dismiss">
            Show Auto-dismiss Toast
          </button>
        );
      }

      renderWithProvider(<AutoDismissAnimationTest />);

      const showButton = screen.getByTestId('show-auto-dismiss');
      act(() => {
        showButton.click();
      });

      // Wait for entry animation
      act(() => {
        jest.advanceTimersByTime(0); // Process requestAnimationFrame
        jest.advanceTimersByTime(200); // Process entry animation duration
      });

      const toastItem = screen.getByTestId('test-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');

      // Wait for auto-dismiss
      act(() => {
        jest.advanceTimersByTime(1000);
      });

      // Toast should start exit animation (default fade since entry was specified)
      expect(toastItem).toHaveAttribute('data-animation-state', 'exiting');

      // Wait for exit animation to complete
      act(() => {
        jest.advanceTimersByTime(300); // Default exit duration
      });

      expect(screen.queryByTestId('test-toast')).not.toBeInTheDocument();
    });

    it('should work with different positions and animations', async () => {
      const animation: ToastAnimationConfig = {
        type: 'flyin',
        direction: 'right',
        duration: 300
      };

      function PositionedAnimationTest() {
        const toast = useToast();

        const showToast = () => {
          toast.show(TestToast, { message: 'Positioned toast' }, {
            animation,
            position: 'topright',
            duration: 0
          });
        };

        return (
          <button onClick={showToast} data-testid="show-positioned">
            Show Positioned Toast
          </button>
        );
      }

      renderWithProvider(<PositionedAnimationTest />);

      const showButton = screen.getByTestId('show-positioned');
      act(() => {
        showButton.click();
      });

      // Should find the toast in the correct position container
      const container = screen.getByTestId('toast-container-topright');
      expect(container).toBeInTheDocument();

      const toast = screen.getByTestId('test-toast');
      expect(toast).toBeInTheDocument();
    });
  });
});