import React, { ReactNode } from 'react';
import { ModalProvider } from './modals';
import { ToastProvider } from './toasts';

/**
 * Props for FloatUIProvider component
 */
interface FloatUIProviderProps {
  children: ReactNode;
}

/**
 * Main FloatUI provider component that coordinates all UI components
 * Provides modal and toast functionality with clean architecture for future expansion
 */
export function FloatUIProvider({ children }: FloatUIProviderProps) {
  return (
    <ModalProvider>
      <ToastProvider>
        {children}
      </ToastProvider>
    </ModalProvider>
  );
}