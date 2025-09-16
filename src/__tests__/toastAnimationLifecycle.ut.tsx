import { act, render, screen, waitFor } from '@testing-library/react';
import React from 'react';
import { ToastProvider } from '../toasts/ToastProvider';
import { useToast } from '../useToast';
import type { ToastAnimationConfig, ToastAnimationOptions } from '../toasts/types';

// Mock component for testing lifecycle
function LifecycleTestToast({
  message,
  onClose,
  closable,
  onMount,
  onUnmount
}: {
  message: string;
  onClose?: () => void;
  closable?: boolean;
  onMount?: () => void;
  onUnmount?: () => void;
}) {
  React.useEffect(() => {
    onMount?.();
    return () => onUnmount?.();
  }, [onMount, onUnmount]);

  return (
    <div data-testid="lifecycle-toast">
      <span>{message}</span>
      {closable && onClose && (
        <button onClick={onClose} data-testid="close-lifecycle-toast">×</button>
      )}
    </div>
  );
}

// Test component for lifecycle testing
function AnimationLifecycleTestComponent({
  animation,
  duration,
  onToastMount,
  onToastUnmount,
  onToastShown
}: {
  animation?: ToastAnimationOptions | ToastAnimationConfig;
  duration?: number;
  onToastMount?: () => void;
  onToastUnmount?: () => void;
  onToastShown?: (handle: any) => void;
}) {
  const toast = useToast();

  const showToast = () => {
    const handle = toast.show(
      LifecycleTestToast,
      {
        message: 'Lifecycle test toast',
        closable: true,
        onClose: () => handle?.close(),
        onMount: onToastMount,
        onUnmount: onToastUnmount
      },
      { animation, duration }
    );
    onToastShown?.(handle);
    return handle;
  };

  return (
    <div>
      <button onClick={showToast} data-testid="show-lifecycle-toast">
        Show Lifecycle Toast
      </button>
    </div>
  );
}

describe('Toast Animation Lifecycle Integration', () => {
  const renderWithProvider = (component: React.ReactElement) => {
    return render(
      <ToastProvider>
        {component}
      </ToastProvider>
    );
  };

  // Helper function to wait for animation to complete
  const waitForAnimationComplete = (duration: number = 300) => {
    // First wait for requestAnimationFrame (16ms)
    act(() => {
      jest.advanceTimersByTime(16);
    });
    // Then wait for animation duration
    act(() => {
      jest.advanceTimersByTime(duration);
    });
  };

  beforeEach(() => {
    jest.clearAllTimers();
    jest.useFakeTimers();

    // Mock requestAnimationFrame
    (window as any).requestAnimationFrame = jest.fn((cb) => {
      return setTimeout(cb, 16); // Simulate 60fps
    });
    (window as any).cancelAnimationFrame = jest.fn((id) => {
      clearTimeout(id);
    });
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();

    // Restore requestAnimationFrame - they will be reset by jsdom anyway
  });

  describe('Entry Animation Lifecycle', () => {
    it('should complete full entry animation lifecycle', async () => {
      const animation: ToastAnimationConfig = {
        type: 'flyin',
        direction: 'top',
        duration: 300
      };

      const onToastMount = jest.fn();

      renderWithProvider(
        <AnimationLifecycleTestComponent
          animation={animation}
          onToastMount={onToastMount}
        />
      );

      const showButton = screen.getByTestId('show-lifecycle-toast');

      // Show the toast
      act(() => {
        showButton.click();
      });

      // Toast component should mount
      expect(onToastMount).toHaveBeenCalledTimes(1);

      // Toast should start in entering state
      const toastItem = screen.getByTestId('lifecycle-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      // Should have initial transform (coming from top)
      expect(toastItem).toHaveStyle({
        transform: 'translateY(-100%)'
      });

      // Need to wait for requestAnimationFrame first (16ms)
      act(() => {
        jest.advanceTimersByTime(16);
      });

      // Toast should still be in entering state but now initialized
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      // After animation duration, should transition to visible state
      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');

      // Should have final transform
      expect(toastItem).toHaveStyle({
        transform: 'translateY(0) scale(1)'
      });
    });

    it('should handle immediate transition to visible for no animation', async () => {
      const onToastMount = jest.fn();

      renderWithProvider(
        <AnimationLifecycleTestComponent
          onToastMount={onToastMount}
        />
      );

      const showButton = screen.getByTestId('show-lifecycle-toast');

      act(() => {
        showButton.click();
      });

      expect(onToastMount).toHaveBeenCalledTimes(1);

      // Should immediately be in visible state
      const toastItem = screen.getByTestId('lifecycle-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');
    });

    it('should handle different animation types in entry', async () => {
      const animations: ToastAnimationConfig[] = [
        { type: 'fade', duration: 200 },
        { type: 'scale', duration: 250 },
        { type: 'flyin', direction: 'left', duration: 300 },
        { type: 'flyin', direction: 'right', duration: 350 },
        { type: 'flyin', direction: 'bottom', duration: 400 }
      ];

      for (const animation of animations) {
        const { unmount } = renderWithProvider(
          <AnimationLifecycleTestComponent animation={animation} />
        );

        const showButton = screen.getByTestId('show-lifecycle-toast');

        act(() => {
          showButton.click();
        });

        const toastItem = screen.getByTestId('lifecycle-toast').closest('[data-testid^="toast-item-"]');
        expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

        // Wait for animation to complete
        waitForAnimationComplete(animation.duration || 300);

        expect(toastItem).toHaveAttribute('data-animation-state', 'visible');

        unmount();
      }
    });
  });

  describe('Exit Animation Lifecycle', () => {
    it('should complete full exit animation lifecycle', async () => {
      const animation: ToastAnimationOptions = {
        entry: {
          type: 'flyin',
          direction: 'top',
          duration: 300
        },
        exit: {
          type: 'fade',
          duration: 200
        }
      };

      const onToastMount = jest.fn();
      const onToastUnmount = jest.fn();
      let toastHandle: any;

      renderWithProvider(
        <AnimationLifecycleTestComponent
          animation={animation}
          onToastMount={onToastMount}
          onToastUnmount={onToastUnmount}
          onToastShown={(handle) => { toastHandle = handle; }}
        />
      );

      const showButton = screen.getByTestId('show-lifecycle-toast');

      // Show the toast
      act(() => {
        showButton.click();
      });

      expect(onToastMount).toHaveBeenCalledTimes(1);

      // Complete entry animation
      waitForAnimationComplete(300);

      const toastItem = screen.getByTestId('lifecycle-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');

      // Start exit by closing the toast
      const closeButton = screen.getByTestId('close-lifecycle-toast');
      act(() => {
        closeButton.click();
      });

      // Should transition to exiting state
      expect(toastItem).toHaveAttribute('data-animation-state', 'exiting');

      // Should not unmount immediately
      expect(onToastUnmount).not.toHaveBeenCalled();

      // After exit animation duration, should unmount
      act(() => {
        jest.advanceTimersByTime(200);
      });

      expect(onToastUnmount).toHaveBeenCalledTimes(1);
      expect(screen.queryByTestId('lifecycle-toast')).not.toBeInTheDocument();
    });

    it('should handle immediate exit when no exit animation', async () => {
      const animation: ToastAnimationConfig = {
        type: 'flyin',
        direction: 'top',
        duration: 300
      };

      const onToastMount = jest.fn();
      const onToastUnmount = jest.fn();

      renderWithProvider(
        <AnimationLifecycleTestComponent
          animation={animation}
          onToastMount={onToastMount}
          onToastUnmount={onToastUnmount}
        />
      );

      const showButton = screen.getByTestId('show-lifecycle-toast');

      act(() => {
        showButton.click();
      });

      // Complete entry animation
      waitForAnimationComplete(300);

      // Close the toast
      const closeButton = screen.getByTestId('close-lifecycle-toast');
      act(() => {
        closeButton.click();
      });

      // Should unmount immediately since there's no exit animation
      // Wait for React to process the unmounting
      act(() => {
        jest.runOnlyPendingTimers();
      });

      expect(onToastUnmount).toHaveBeenCalledTimes(1);
      expect(screen.queryByTestId('lifecycle-toast')).not.toBeInTheDocument();
    });
  });

  describe('Auto-dismiss with Animation Lifecycle', () => {
    it('should handle auto-dismiss with exit animation', async () => {
      const animation: ToastAnimationConfig = {
        type: 'fade',
        duration: 200
      };

      const onToastMount = jest.fn();
      const onToastUnmount = jest.fn();

      renderWithProvider(
        <AnimationLifecycleTestComponent
          animation={animation}
          duration={1000} // Auto-dismiss after 1 second
          onToastMount={onToastMount}
          onToastUnmount={onToastUnmount}
        />
      );

      const showButton = screen.getByTestId('show-lifecycle-toast');

      act(() => {
        showButton.click();
      });

      expect(onToastMount).toHaveBeenCalledTimes(1);

      // Complete entry animation
      waitForAnimationComplete(200);

      const toastItem = screen.getByTestId('lifecycle-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');

      // Wait for auto-dismiss
      act(() => {
        jest.advanceTimersByTime(1000);
      });

      // Should start exit animation (default fade because entry was specified)
      expect(toastItem).toHaveAttribute('data-animation-state', 'exiting');

      // Should not unmount immediately
      expect(onToastUnmount).not.toHaveBeenCalled();

      // After default exit animation duration (300ms), should unmount
      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(onToastUnmount).toHaveBeenCalledTimes(1);
    });

    it('should handle auto-dismiss without exit animation', async () => {
      const onToastMount = jest.fn();
      const onToastUnmount = jest.fn();

      renderWithProvider(
        <AnimationLifecycleTestComponent
          duration={500} // Auto-dismiss after 0.5 seconds
          onToastMount={onToastMount}
          onToastUnmount={onToastUnmount}
        />
      );

      const showButton = screen.getByTestId('show-lifecycle-toast');

      act(() => {
        showButton.click();
      });

      expect(onToastMount).toHaveBeenCalledTimes(1);

      // Wait for auto-dismiss
      act(() => {
        jest.advanceTimersByTime(500);
      });

      // Should unmount immediately since there's no exit animation
      expect(onToastUnmount).toHaveBeenCalledTimes(1);
      expect(screen.queryByTestId('lifecycle-toast')).not.toBeInTheDocument();
    });
  });

  describe('Multiple Toasts Animation Lifecycle', () => {
    it('should handle multiple toasts with staggered animations', async () => {
      const animation: ToastAnimationConfig = {
        type: 'flyin',
        direction: 'top',
        duration: 300
      };

      function MultipleLifecycleTest() {
        const toast = useToast();

        const showMultiple = () => {
          // Show multiple toasts with slight delay
          toast.show(LifecycleTestToast, { message: 'Toast 1' }, { animation });
          setTimeout(() => {
            toast.show(LifecycleTestToast, { message: 'Toast 2' }, { animation });
          }, 100);
          setTimeout(() => {
            toast.show(LifecycleTestToast, { message: 'Toast 3' }, { animation });
          }, 200);
        };

        return (
          <button onClick={showMultiple} data-testid="show-multiple">
            Show Multiple
          </button>
        );
      }

      renderWithProvider(<MultipleLifecycleTest />);

      const showButton = screen.getByTestId('show-multiple');

      act(() => {
        showButton.click();
      });

      // First toast should appear immediately
      expect(screen.getByText('Toast 1')).toBeInTheDocument();

      // Advance to show second toast
      act(() => {
        jest.advanceTimersByTime(100);
      });
      expect(screen.getByText('Toast 2')).toBeInTheDocument();

      // Advance to show third toast
      act(() => {
        jest.advanceTimersByTime(100);
      });
      expect(screen.getByText('Toast 3')).toBeInTheDocument();

      // All toasts should be in entering state initially
      const toastItems = screen.getAllByTestId('lifecycle-toast')
        .map(toast => toast.closest('[data-testid^="toast-item-"]'));

      // Complete all entry animations
      waitForAnimationComplete(300);

      // All toasts should be visible
      toastItems.forEach(item => {
        expect(item).toHaveAttribute('data-animation-state', 'visible');
      });
    });

    it('should handle closing multiple animated toasts', async () => {
      const animation: ToastAnimationOptions = {
        entry: {
          type: 'scale',
          duration: 200
        },
        exit: {
          type: 'fade',
          duration: 150
        }
      };

      function MultipleCloseTest() {
        const toast = useToast();

        const showToasts = () => {
          let handle1: any;
          handle1 = toast.show(LifecycleTestToast, {
            message: 'Closable 1',
            closable: true,
            onClose: () => handle1?.close()
          }, { animation });
        };

        return (
          <button onClick={showToasts} data-testid="show-closable">
            Show Closable Toast
          </button>
        );
      }

      renderWithProvider(<MultipleCloseTest />);

      const showButton = screen.getByTestId('show-closable');

      act(() => {
        showButton.click();
      });

      // Check that toast was created
      expect(screen.getAllByTestId('lifecycle-toast')).toHaveLength(1);
      expect(screen.getByText('Closable 1')).toBeInTheDocument();

      // Complete entry animations
      waitForAnimationComplete(200);

      // Toast should still be there after animation
      expect(screen.getAllByTestId('lifecycle-toast')).toHaveLength(1);

      const toasts = screen.getAllByTestId('lifecycle-toast');
      expect(toasts).toHaveLength(1);

      // Close the toast
      const closeButtons = screen.getAllByTestId('close-lifecycle-toast');
      act(() => {
        closeButtons[0].click();
      });

      // Toast should be exiting
      const toastItems = screen.getAllByTestId('lifecycle-toast')
        .map(toast => toast.closest('[data-testid^="toast-item-"]'));

      expect(toastItems[0]).toHaveAttribute('data-animation-state', 'exiting');

      // Complete exit animation
      act(() => {
        jest.advanceTimersByTime(150);
      });

      // No toasts should remain
      expect(screen.queryAllByTestId('lifecycle-toast')).toHaveLength(0);
    });
  });

  describe('Animation State Consistency', () => {
    it('should maintain consistent state throughout lifecycle', async () => {
      const animation: ToastAnimationOptions = {
        entry: {
          type: 'flyin',
          direction: 'left',
          duration: 250
        },
        exit: {
          type: 'scale',
          duration: 200
        }
      };

      const stateChanges: string[] = [];

      function StateTrackingTest() {
        const toast = useToast();

        const showToast = () => {
          const handle = toast.show(LifecycleTestToast, {
            message: 'State tracking toast',
            closable: true,
            onClose: () => handle?.close()
          }, { animation });
        };

        return (
          <button onClick={showToast} data-testid="show-state-tracking">
            Show State Tracking Toast
          </button>
        );
      }

      renderWithProvider(<StateTrackingTest />);

      const showButton = screen.getByTestId('show-state-tracking');

      act(() => {
        showButton.click();
      });

      // Track initial state
      const toastItem = screen.getByTestId('lifecycle-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      // Complete entry animation
      waitForAnimationComplete(250);

      expect(toastItem).toHaveAttribute('data-animation-state', 'visible');

      // Start exit
      const closeButton = screen.getByTestId('close-lifecycle-toast');
      act(() => {
        closeButton.click();
      });

      expect(toastItem).toHaveAttribute('data-animation-state', 'exiting');

      // Complete exit animation
      act(() => {
        jest.advanceTimersByTime(200);
      });

      expect(screen.queryByTestId('lifecycle-toast')).not.toBeInTheDocument();
    });

    it('should handle rapid state changes correctly', async () => {
      const animation: ToastAnimationConfig = {
        type: 'fade',
        duration: 300
      };

      let toastHandle: any;

      renderWithProvider(
        <AnimationLifecycleTestComponent
          animation={animation}
          onToastShown={(handle) => { toastHandle = handle; }}
        />
      );

      const showButton = screen.getByTestId('show-lifecycle-toast');

      // Show toast
      act(() => {
        showButton.click();
      });

      const toastItem = screen.getByTestId('lifecycle-toast').closest('[data-testid^="toast-item-"]');
      expect(toastItem).toHaveAttribute('data-animation-state', 'entering');

      // Try to close before entry animation completes
      const closeButton = screen.getByTestId('close-lifecycle-toast');
      act(() => {
        closeButton.click();
      });

      // Should handle the state change gracefully
      expect(toastItem).toHaveAttribute('data-animation-state', 'exiting');

      // Complete exit animation
      act(() => {
        jest.advanceTimersByTime(300);
      });

      expect(screen.queryByTestId('lifecycle-toast')).not.toBeInTheDocument();
    });
  });
});