import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { ComponentType } from 'react';
import { ModalInstance, ModalOptions, ModalContextValue } from './types';
import { mergeModalOptions } from './config';
import { generateModalId } from './utils';
import { ModalContainer } from './ModalContainer';

/**
 * Context for modal management
 */
const ModalContext = createContext<ModalContextValue | null>(null);

/**
 * Props for ModalProvider component
 */
interface ModalProviderProps {
  children: ReactNode;
}

/**
 * Modal provider component that manages modal state and rendering
 */
export function ModalProvider({ children }: ModalProviderProps) {
  const [modals, setModals] = useState<ModalInstance<unknown>[]>([]);

  const showModal = useCallback(
    function<T = unknown>(
      component: ComponentType<T>,
      params?: T,
      options?: ModalOptions
    ): Promise<unknown> {
      return new Promise((resolve, reject) => {
        const modalInstance: ModalInstance<unknown> = {
          id: generateModalId(),
          name: `modal-${Date.now()}`, // Generate unique name for modals
          component: component as ComponentType<unknown>,
          params: params || ({} as unknown),
          options: mergeModalOptions(options),
          promise: { resolve, reject },
        };

        setModals(prev => [...prev, modalInstance]);
      });
    }
	,[]);

  const closeModal = useCallback((id: string, result?: unknown, isRejection = false) => {
    setModals(prev => {
      const modal = prev.find(m => m.id === id);
      if (modal) {
        if (isRejection) {
          modal.promise.reject(result);
        } else {
          modal.promise.resolve(result);
        }
      }
      return prev.filter(m => m.id !== id);
    });
  }, []);

  const contextValue: ModalContextValue = {
    modals,
    showModal,
    closeModal
  };

  return (
    <ModalContext.Provider value={contextValue}>
      {children}
      <ModalContainer modals={modals} onClose={closeModal} />
    </ModalContext.Provider>
  );
}

/**
 * Hook to access modal context
 * @throws Error if used outside ModalProvider
 */
export function useModalContext(): ModalContextValue {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModalContext must be used within a ModalProvider');
  }
  return context;
}