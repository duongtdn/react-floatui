import React, { createContext, useContext, useState, ReactNode, useCallback, memo } from 'react';
import { createPortal } from 'react-dom';
import { UIKitContextValue, ModalInstance } from './types';
import { ModalInstanceContext } from './useModalInstance';
import { generateModalId, MODAL_CONTAINER_STYLES, createModalOverlayStyles } from './utils';
import { ModalErrorBoundary } from './ErrorBoundary';

const UIKitContext = createContext<UIKitContextValue | null>(null);

interface UIKitProviderProps {
  children: ReactNode;
}

/**
 * UIKit Provider component that manages modal state and provides context
 */
export function UIKitProvider({ children }: UIKitProviderProps) {
  const [modals, setModals] = useState<ModalInstance[]>([]);

  const openModal = useCallback(
		function<T = any>(
			name: string,
			component: React.ComponentType<T>,
			params?: T,
			options?: Record<string, unknown>
		): Promise<unknown> {
			return new Promise((resolve, reject) => {
				const id = generateModalId();

				const modalInstance: ModalInstance<T> = {
					id,
					name,
					component,
					params: params || ({} as T),
					options: options || {},
					promise: { resolve, reject }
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

  const contextValue: UIKitContextValue = {
    modals,
    openModal,
    closeModal
  };

  return (
    <UIKitContext.Provider value={contextValue}>
      {children}
      <ModalContainer />
    </UIKitContext.Provider>
  );
}

/**
 * Internal component that renders all active modals
 */
const ModalContainer = memo(() => {
  const context = useContext(UIKitContext);
  if (!context) return null;

  const { modals } = context;

  if (modals.length === 0) return null;

  return createPortal(
    <div style={MODAL_CONTAINER_STYLES}>
      {modals.map((modal, index) => (
        <ModalOverlay key={modal.id} modal={modal} stackIndex={index} />
      ))}
    </div>,
    document.body
  );
});

ModalContainer.displayName = 'ModalContainer';

/**
 * Component that renders a single modal with its overlay
 */
interface ModalOverlayProps {
  modal: ModalInstance;
  stackIndex: number;
}

const ModalOverlay = memo<ModalOverlayProps>(({ modal, stackIndex }) => {
  const Component = modal.component;

  return (
    <div style={createModalOverlayStyles(stackIndex)}>
      <ModalInstanceContext.Provider value={modal.id}>
        <ModalErrorBoundary
          onError={(error) => {
            console.error(`Error in modal "${modal.name}":`, error);
          }}
        >
          <Component {...modal.params} />
        </ModalErrorBoundary>
      </ModalInstanceContext.Provider>
    </div>
  );
});

ModalOverlay.displayName = 'ModalOverlay';

/**
 * Hook to access UIKit context
 * @throws Error if used outside UIKitProvider
 */
export function useUIKitContext(): UIKitContextValue {
  const context = useContext(UIKitContext);
  if (!context) {
    throw new Error('useUIKitContext must be used within a UIKitProvider');
  }
  return context;
}