import React, { memo } from 'react';
import { createPortal } from 'react-dom';
import { ModalInstance } from './types';
import { MODAL_CONTAINER_STYLES } from './modalUtils';
import { ModalOverlay } from './ModalOverlay';

/**
 * Internal component that renders all active modals
 */
interface ModalContainerProps {
  modals: ModalInstance[];
  onClose: (id: string, result?: unknown, isRejection?: boolean) => void;
}

export const ModalContainer = memo<ModalContainerProps>(({ modals, onClose }) => {
  if (modals.length === 0) return null;

  return createPortal(
    <div style={MODAL_CONTAINER_STYLES}>
      {modals.map((modal, index) => (
        <ModalOverlay
          key={modal.id}
          modal={modal}
          stackIndex={index}
          onClose={onClose}
        />
      ))}
    </div>,
    document.body
  );
});

ModalContainer.displayName = 'ModalContainer';