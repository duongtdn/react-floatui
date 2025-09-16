import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { ComponentType } from 'react';
import type { ToastInstance, ToastOptions, ToastContextValue, ToastHandle, ToastAPI, ToastComponentProps, ToastAnimationState } from './types';
import { mergeToastOptions } from './config';
import { generateToastId } from './utils';
import { ToastContainer } from './ToastContainer';
import { useToastTimers } from './useToastTimers';

/**
 * Context for toast management
 */
const ToastContext = createContext<ToastContextValue | null>(null);

/**
 * Props for ToastProvider component
 */
interface ToastProviderProps {
  children: ReactNode;
}

/**
 * Toast provider component that manages toast state and rendering
 */
export function ToastProvider({ children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastInstance[]>([]);
  const { createTimer, clearTimer, clearAllTimers } = useToastTimers();

  const closeToast = useCallback((id: string) => {
    // First, check if toast has exit animation
    setToasts(prev => {
      const toast = prev.find(t => t.id === id);
      if (toast?.options.animation?.exit) {
        // Start exit animation
        return prev.map(t =>
          t.id === id ? { ...t, animationState: 'exiting' as ToastAnimationState } : t
        );
      } else {
        // No exit animation, remove immediately
        clearTimer(id);
        return prev.filter(t => t.id !== id);
      }
    });
  }, [clearTimer]);

  const handleAnimationStateChange = useCallback((id: string, state: ToastAnimationState) => {
    setToasts(prev => prev.map(t =>
      t.id === id ? { ...t, animationState: state } : t
    ));
  }, []);

  const forceCloseToast = useCallback((id: string) => {
    clearTimer(id);
    setToasts(prev => prev.filter(t => t.id !== id));
  }, [clearTimer]);

  const show = useCallback(<TProps extends Record<string, unknown> = {}>(
    component: ComponentType<ToastComponentProps & TProps>,
    props: TProps = {} as TProps,
    options?: ToastOptions
  ): ToastHandle => {
    const mergedOptions = mergeToastOptions(options);
    const toastId = generateToastId();

    const closeFunction = () => closeToast(toastId);

    const toastProps: ToastComponentProps & Record<string, unknown> = {
      ...props,
      onClose: closeFunction,
      closable: mergedOptions.closable,
    };

    // Set up auto-dismiss timer if duration > 0
    let timerId: ReturnType<typeof setTimeout> | undefined;
    if (mergedOptions.duration > 0) {
      timerId = createTimer(toastId, closeFunction, mergedOptions.duration);
    }

    const toastInstance: ToastInstance = {
      id: toastId,
      component,
      props: toastProps,
      options: mergedOptions,
      createdAt: Date.now(),
      timerId,
      animationState: 'entering',
    };

    // Handle queueing logic
    setToasts(prev => {
      if (!mergedOptions.queue) {
        // Replace existing toasts with the same position
        const filtered = prev.filter(t => t.options.position !== mergedOptions.position);
        return [toastInstance, ...filtered];
      }
      return [toastInstance, ...prev];
    });

    return { close: closeFunction };
  }, [closeToast, createTimer]);

  const closeByHandle = useCallback((handle: ToastHandle) => {
    handle.close();
  }, []);

  const closeAll = useCallback(() => {
    clearAllTimers();
    setToasts([]);
  }, [clearAllTimers]);

  const api: ToastAPI = {
    show,
    close: closeByHandle,
    closeAll,
  };

  const contextValue: ToastContextValue = {
    toasts,
    api,
  };

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <ToastContainer
        toasts={toasts}
        onClose={forceCloseToast}
        onAnimationStateChange={handleAnimationStateChange}
      />
    </ToastContext.Provider>
  );
}

/**
 * Hook to access toast context
 * @throws Error if used outside ToastProvider
 */
export function useToastContext(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToastContext must be used within a ToastProvider');
  }
  return context;
}