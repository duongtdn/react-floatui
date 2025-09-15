import React, { ReactNode } from 'react';
import { ModalProvider } from './modals';

/**
 * Props for UIKitProvider component
 */
interface UIKitProviderProps {
  children: ReactNode;
}

/**
 * Main UIKit provider component that coordinates all UI components
 * Currently focused on modals, with a clean architecture for future expansion
 */
export function UIKitProvider({ children }: UIKitProviderProps) {
  return (
    <ModalProvider>
      {children}
    </ModalProvider>
  );
}