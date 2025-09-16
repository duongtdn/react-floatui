import type { ToastComponentProps } from './toasts/types';

/**
 * Hook for toast components to access their props
 * This is mainly for completeness - toast components receive onClose directly as props
 * 
 * @deprecated Use props directly instead: `function MyToast({ onClose, closable }) { ... }`
 */
export function useToastInstance(): Pick<ToastComponentProps, 'onClose' | 'closable'> {
  // This hook is deprecated - components should use props directly
  // We keep it for backward compatibility but recommend direct prop usage
  console.warn('useToastInstance is deprecated. Use props directly: function MyToast({ onClose, closable }) { ... }');
  
  return {
    onClose: () => {
      console.warn('useToastInstance.onClose() called - use the onClose prop passed to your component instead');
    },
    closable: true,
  };
}