import React, { ReactNode } from 'react';
import { ModalProvider } from './modals';
import { ToastProvider } from './toasts';

/**
 * Props for UIKitProvider component
 */
interface UIKitProviderProps {
  children: ReactNode;
}

/**
 * Main UIKit provider component that coordinates all UI components
 * Provides modal and toast functionality with clean architecture for future expansion
 */
export function UIKitProvider({ children }: UIKitProviderProps) {
  return (
    <ModalProvider>
      <ToastProvider>
        {children}
      </ToastProvider>
    </ModalProvider>
  );
}