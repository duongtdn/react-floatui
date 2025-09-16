import React, { useEffect, useState, useRef } from 'react';
import { createPortal } from 'react-dom';
import type { ToastInstance, ToastPosition } from './types';
import { createToastContainerStyles, TOAST_ITEM_STYLES } from './config';
import { SELECTORS } from '../modals/constants';
import { ToastAnimationRenderer, mergeWithBaseStyles } from './animationRenderer';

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
  const [isInitialized, setIsInitialized] = useState(false);
  const animationRenderer = useRef<ToastAnimationRenderer>();

  // Initialize animation system
  useEffect(() => {
    const config = toast.options.animation;
    animationRenderer.current = new ToastAnimationRenderer(
      config?.entry,
      config?.exit
    );

    if (!config?.entry) {
      // No animation, immediately set to visible
      setCurrentAnimationState('visible');
      onAnimationStateChange(toast.id, 'visible');
      setIsInitialized(true);
      return;
    }

    // Start with entering state
    setCurrentAnimationState('entering');
    onAnimationStateChange(toast.id, 'entering');

    // Use requestAnimationFrame to ensure initial styles are applied
    requestAnimationFrame(() => {
      setIsInitialized(true);

      // Then transition to visible state after the full animation duration
      const animationDuration = toast.options.animation?.entry?.duration || 300;
      const startTimer = setTimeout(() => {
        setCurrentAnimationState('visible');
        onAnimationStateChange(toast.id, 'visible');
      }, animationDuration);

      // Cleanup timer if component unmounts
      return () => clearTimeout(startTimer);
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

  // Generate animation styles using the renderer
  const animationStyles = animationRenderer.current?.getStyles(currentAnimationState, isInitialized) || {};

  // Merge with base styles
  const itemStyles = mergeWithBaseStyles(TOAST_ITEM_STYLES, animationStyles);

  return (
    <div
      style={itemStyles}
      data-testid={`toast-item-${toast.id}`}
      data-animation-state={currentAnimationState}
    >
      <Component {...toast.props} />
    </div>
  );
}