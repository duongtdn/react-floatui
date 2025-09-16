import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { ToastInstance, ToastPosition } from './types';
import { createToastContainerStyles, TOAST_ITEM_STYLES } from './config';
import { SELECTORS } from '../modals/constants';

/**
 * Props for ToastContainer component
 */
interface ToastContainerProps {
  toasts: ToastInstance[];
  onClose: (id: string) => void;
  onAnimationStateChange: (id: string, state: 'entering' | 'visible' | 'exiting') => void;
}

/**
 * Container component that renders toasts grouped by position
 */
export function ToastContainer({ toasts, onClose, onAnimationStateChange }: ToastContainerProps) {
  // Group toasts by position
  const toastsByPosition = toasts.reduce((acc, toast) => {
    const position = toast.options.position;
    if (!acc[position]) {
      acc[position] = [];
    }
    acc[position].push(toast);
    return acc;
  }, {} as Record<ToastPosition, ToastInstance[]>);

  // Find the root element for portal
  const rootElement = document.querySelector(SELECTORS.ROOT) || document.body;

  return createPortal(
    <>
      {Object.entries(toastsByPosition).map(([position, positionToasts]) => (
        <div
          key={position}
          style={createToastContainerStyles(position as ToastPosition)}
          data-testid={`toast-container-${position}`}
        >
          {positionToasts.map((toast) => (
            <ToastItem
              key={toast.id}
              toast={toast}
              onClose={onClose}
              onAnimationStateChange={onAnimationStateChange}
            />
          ))}
        </div>
      ))}
    </>,
    rootElement
  );
}

/**
 * Props for ToastItem component
 */
interface ToastItemProps {
  toast: ToastInstance;
  onClose: (id: string) => void;
  onAnimationStateChange: (id: string, state: 'entering' | 'visible' | 'exiting') => void;
}

/**
 * Individual toast item wrapper component - Focused only on rendering
 */
function ToastItem({ toast, onClose, onAnimationStateChange }: ToastItemProps) {
  const [currentAnimationState, setCurrentAnimationState] = useState(toast.animationState);
  const [shouldAnimate, setShouldAnimate] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  // Initialize animation system
  useEffect(() => {
    const config = toast.options.animation;

    if (!config?.entry) {
      // No animation, immediately set to visible
      setCurrentAnimationState('visible');
      onAnimationStateChange(toast.id, 'visible');
      return;
    }

    // Start animation by applying initial styles, then triggering animation
    setCurrentAnimationState('entering');
    onAnimationStateChange(toast.id, 'entering');

    // Use requestAnimationFrame to ensure the element is rendered with initial styles
    requestAnimationFrame(() => {
      setShouldAnimate(true);

      // After animation completes, transition to visible
      const animationDuration = config.entry?.duration || 300;
      const timer = setTimeout(() => {
        setCurrentAnimationState('visible');
        onAnimationStateChange(toast.id, 'visible');
      }, animationDuration);

      return () => clearTimeout(timer);
    });
  }, [toast.id, toast.options.animation, onAnimationStateChange]);

  // Handle exit animation
  useEffect(() => {
    if (toast.animationState === 'exiting' && currentAnimationState !== 'exiting') {
      setCurrentAnimationState('exiting');
    }
  }, [toast.animationState, currentAnimationState]);

  // Handle exit animation completion
  useEffect(() => {
    if (currentAnimationState === 'exiting') {
      const animationConfig = toast.options.animation;
      if (animationConfig?.exit) {
        // Wait for exit animation to complete before actually closing
        const exitTimer = setTimeout(() => {
          onClose(toast.id);
        }, animationConfig.exit.duration || 300);

        return () => clearTimeout(exitTimer);
      } else {
        // No exit animation, close immediately
        onClose(toast.id);
      }
    }
  }, [currentAnimationState, toast.id, toast.options.animation, onClose]);

  const Component = toast.component;

  // Generate animation styles directly based on state
  const getAnimationStyles = (): React.CSSProperties => {
    const config = toast.options.animation;

    if (currentAnimationState === 'visible' || !config?.entry) {
      return {
        opacity: 1,
        transform: getFinalTransform(config?.entry?.type || 'flyin'),
        transition: 'none'
      };
    }

    if (currentAnimationState === 'entering') {
      const duration = config.entry.duration || 300;

      if (!shouldAnimate) {
        // Initial state - apply starting position without transition
        const opacity = config.entry.type === 'fade' ? 0 : 1;
        const transform = getInitialTransform(config.entry.type || 'flyin', config.entry.direction);
        return {
          opacity,
          transform,
          transition: 'none'
        };
      } else {
        // Animate to final position
        return {
          opacity: 1,
          transform: getFinalTransform(config.entry.type || 'flyin'),
          transition: `all ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`
        };
      }
    }

    if (currentAnimationState === 'exiting' && config?.exit) {
      const duration = config.exit.duration || 300;
      const opacity = config.exit.type === 'scale' ? 1 : 0;
      const transform = getExitTransform(config.exit.type || 'fade', config.exit.direction);
      return {
        opacity,
        transform,
        transition: `all ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`
      };
    }

    return {
      opacity: 1,
      transform: getFinalTransform(config?.entry?.type || 'flyin')
    };
  };

  const getInitialTransform = (type: string, direction?: string): string => {
    switch (type) {
      case 'flyin':
        switch (direction) {
          case 'top': return 'translateY(-100%)';
          case 'bottom': return 'translateY(100%)';
          case 'left': return 'translateX(-100%)';
          case 'right': return 'translateX(100%)';
          default: return 'translateY(-100%)';
        }
      case 'scale': return 'scale(0)';
      case 'fade': return 'translateY(0)';
      default: return 'translateY(0)';
    }
  };

  const getFinalTransform = (type: string): string => {
    switch (type) {
      case 'scale': return 'scale(1)';
      case 'flyin':
      case 'fade':
      default: return 'translateY(0) scale(1)';
    }
  };

  const getExitTransform = (type: string, direction?: string): string => {
    return getInitialTransform(type, direction);
  };

  // Merge with base styles
  const itemStyles = {
    ...TOAST_ITEM_STYLES,
    ...getAnimationStyles()
  };

  return (
    <div
      ref={elementRef}
      style={itemStyles}
      data-testid={`toast-item-${toast.id}`}
      data-animation-state={currentAnimationState}
    >
      <Component {...toast.props} />
    </div>
  );
}