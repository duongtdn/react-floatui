// React UIKit - Main Entry Point
export { UIKit } from './UIKit';
export { useModal } from './useModal';
export { useModalInstance } from './useModalInstance';
export { useToast } from './useToast';
export { useToastInstance } from './useToastInstance';
export { UIKitErrorBoundary, ModalErrorBoundary } from './ErrorBoundary';
export type {
  ModalRegistration,
  ModalHandle,
  ModalAPI,
  ModalOptions,
  ModalOverlayConfig,
  AnimationType,
  AnimationConfig,
  FadeAnimationConfig,
  FloatAnimationConfig,
  ScaleAnimationConfig,
  FloatDirection
} from './modals/types';
export type {
  ToastHandle,
  ToastAPI,
  ConfigurableToastAPI,
  ToastOptions,
  ToastPosition,
  ToastComponentProps,
  ToastAnimationType,
  ToastAnimationDirection,
  ToastAnimationConfig,
  ToastAnimationOptions,
  ToastAnimationState
} from './toasts/types';
