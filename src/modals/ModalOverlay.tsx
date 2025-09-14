import React, { useCallback, useEffect, memo } from 'react';
import { ModalInstance } from './types';
import { createModalOverlayStyles, applyBlurBackground, removeBlurBackground, preventBodyScroll, restoreBodyScroll } from './modalUtils';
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
  const Component = modal.component;

  // Handle ESC key press
  useEffect(() => {
    if (!modal.options.closeOnEsc) return;

    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose(modal.id, undefined, true);
      }
    };

    document.addEventListener('keydown', handleEscKey);
    return () => document.removeEventListener('keydown', handleEscKey);
  }, [modal.id, modal.options.closeOnEsc, onClose]);

  // Handle click outside - only when overlay is enabled
  const handleOverlayClick = useCallback((event: React.MouseEvent) => {
    if (!modal.options.closeOnClickOutside || modal.options.overlay === false) return;
    if (event.target === event.currentTarget) {
      onClose(modal.id, undefined, true);
    }
  }, [modal.id, modal.options.closeOnClickOutside, modal.options.overlay, onClose]);

  // Apply/remove blur and scroll prevention effects
  useEffect(() => {
    if (modal.options.blurBackground > 0) {
      applyBlurBackground(modal.options.blurBackground);
    }

    if (modal.options.preventScroll) {
      preventBodyScroll();
    }

    return () => {
      if (modal.options.blurBackground > 0) {
        removeBlurBackground();
      }

      if (modal.options.preventScroll) {
        restoreBodyScroll();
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
            style={modal.options.overlay === false ? { pointerEvents: 'auto' } : undefined}
          >
            <Component {...modal.params} />
          </div>
        </ModalErrorBoundary>
      </ModalInstanceContext.Provider>
    </div>
  );
});

ModalOverlay.displayName = 'ModalOverlay';