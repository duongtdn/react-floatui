// React FloatUI - Main Entry Point
export { FloatUI } from './FloatKit';
export { useModal } from './useModal';
export { useModalInstance } from './useModalInstance';
export { useToast } from './useToast';
export { FloatUIErrorBoundary, ModalErrorBoundary } from './ErrorBoundary';
export type {
  ModalHandle,
  ConfigurableModalAPI,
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
