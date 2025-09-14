import { useContext, useMemo, createContext } from 'react';
import { useModalContext } from './modals';
import { ModalHandle } from './modals/types';

/**
 * Context for modal instance communication
 * Contains the modal ID for the currently rendering modal
 */
export const ModalInstanceContext = createContext<string | null>(null);

/**
 * Hook that provides modal control functions to modal components
 * @returns Handle with resolve and reject functions
 * @throws Error if used outside a modal component
 */
export function useModalInstance<T = unknown>(): ModalHandle<T> {
  const modalId = useContext(ModalInstanceContext);
  const { closeModal } = useModalContext();

  if (!modalId) {
    throw new Error('useModalInstance must be used within a modal component');
  }

  return useMemo(() => ({
    resolve: (value?: T) => {
      closeModal(modalId, value, false);
    },
    reject: (reason?: unknown) => {
      closeModal(modalId, reason, true);
    }
  }), [modalId, closeModal]);
}