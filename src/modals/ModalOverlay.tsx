import React, { useCallback, useEffect, useState, memo, ComponentType } from 'react';
import { ModalInstance } from './types';
import { createModalOverlayStyles } from './config';
import { BlurBackgroundManager, ScrollManager } from './domEffects';
import { ensureAnimationKeyframes, createAnimationStyles, mergeAnimationConfig } from './animation';
import { ModalInstanceContext } from '../useModalInstance';
import { ModalErrorBoundary } from '../ErrorBoundary';

/**
 * Component that renders a single modal with its overlay
 */
interface ModalOverlayProps {
  modal: ModalInstance;
  stackIndex: number;
  onClose: (id: string, result?: unknown, isRejection?: boolean) => void;
}

export const ModalOverlay = memo<ModalOverlayProps>(({ modal, stackIndex, onClose }) => {
  const Component = modal.component as ComponentType<any>;
  const [animationState, setAnimationState] = useState<'entering' | 'visible' | 'exiting'>('entering');

  const animationConfig = mergeAnimationConfig(modal.options.animation);

  // Ensure animation keyframes are injected
  useEffect(() => {
    ensureAnimationKeyframes(animationConfig);
  }, [animationConfig]);

  // Handle entrance animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationState('visible');
    }, animationConfig.duration);

    return () => clearTimeout(timer);
  }, [animationConfig.duration]);

  // Handle modal close with exit animation for external triggers only
  const handleExternalClose = useCallback((result?: unknown, isRejection = false) => {
    if (animationState === 'exiting') return; // Prevent multiple triggers

    setAnimationState('exiting');

    // Wait for exit animation to complete before actually closing
    setTimeout(() => {
      onClose(modal.id, result, isRejection);
    }, animationConfig.duration);
  }, [modal.id, onClose, animationConfig.duration, animationState]);

  // Handle ESC key press
  useEffect(() => {
    if (!modal.options.closeOnEsc || animationState === 'exiting') return;

    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleExternalClose(undefined, true);
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => document.removeEventListener('keydown', handleEscKey);
  }, [modal.options.closeOnEsc, handleExternalClose, animationState]);

  // Handle click outside - only when overlay is enabled
  const handleOverlayClick = useCallback((event: React.MouseEvent) => {
    if (!modal.options.closeOnClickOutside || modal.options.overlay === false || animationState === 'exiting') return;
    if (event.target === event.currentTarget) {
      handleExternalClose(undefined, true);
    }
  }, [modal.options.closeOnClickOutside, modal.options.overlay, handleExternalClose, animationState]);

  // Apply/remove blur and scroll prevention effects
  useEffect(() => {
    if (modal.options.blurBackground > 0) {
      BlurBackgroundManager.apply(modal.options.blurBackground);
    }

    if (modal.options.preventScroll) {
      ScrollManager.prevent();
    }

    return () => {
      if (modal.options.blurBackground > 0) {
        BlurBackgroundManager.remove();
      }

      if (modal.options.preventScroll) {
        ScrollManager.restore();
      }
    };
  }, [modal.options.blurBackground, modal.options.preventScroll]);

  return (
    <div
      style={createModalOverlayStyles(stackIndex, modal.options)}
      onClick={handleOverlayClick}
    >
      <ModalInstanceContext.Provider value={modal.id}>
        <ModalErrorBoundary
          onError={(error) => {
            console.error(`Error in modal "${modal.name}":`, error);
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              ...(modal.options.overlay === false ? { pointerEvents: 'auto' } : undefined),
              ...createAnimationStyles(animationConfig, animationState),
            }}
          >
            <Component {...(modal.params as any)} />
          </div>
        </ModalErrorBoundary>
      </ModalInstanceContext.Provider>
    </div>
  );
});

ModalOverlay.displayName = 'ModalOverlay';