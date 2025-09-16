import { ComponentType } from 'react';

/**
 * Available animation types for modal entrance/exit
 */
export type AnimationType = 'fade' | 'float' | 'scale';

/**
 * Direction for float animation
 */
export type FloatDirection = 'up' | 'down';

/**
 * Common animation configuration options
 */
export interface BaseAnimationConfig {
  /** Animation duration in milliseconds */
  duration?: number;
}

/**
 * Configuration for fade animation
 */
export interface FadeAnimationConfig extends BaseAnimationConfig {
  type: 'fade';
}

/**
 * Configuration for float animation
 */
export interface FloatAnimationConfig extends BaseAnimationConfig {
  type: 'float';
  /** Direction of float movement */
  direction?: FloatDirection;
}

/**
 * Configuration for scale animation
 */
export interface ScaleAnimationConfig extends BaseAnimationConfig {
  type: 'scale';
}

/**
 * Union type for all animation configurations
 */
export type AnimationConfig = FadeAnimationConfig | FloatAnimationConfig | ScaleAnimationConfig;

/**
 * Overlay configuration for modals
 */
export interface ModalOverlayConfig {
  /** Background color of the overlay */
  color?: string;
  /** Opacity of the overlay (0-1) */
  opacity?: number;
}

/**
 * Configuration options for modal behavior and appearance
 */
export interface ModalOptions {
  /** Blur effect for background content in pixels */
  blurBackground?: number;
  /** Overlay configuration - false to disable, true for default, or custom config */
  overlay?: boolean | ModalOverlayConfig;
  /** Prevent body scroll when modal is open */
  preventScroll?: boolean;
  /** Close modal when clicking outside the modal content */
  closeOnClickOutside?: boolean;
  /** Close modal when pressing ESC key (default: true) */
  closeOnEsc?: boolean;
  /** Animation configuration for entrance/exit animations */
  animation?: AnimationConfig;
}

/**
 * Configuration for registering a modal component (deprecated - no longer used)
 */
export interface ModalRegistration<T = unknown> {
  /** Unique name identifier for the modal */
  name: string;
  /** React component to render for this modal */
  comp: ComponentType<T>;
}

/**
 * Internal representation of a modal instance
 */
export interface ModalInstance<T = unknown> {
  /** Unique identifier for this modal instance */
  id: string;
  /** Name of the registered modal */
  name: string;
  /** Component to render */
  component: ComponentType<T>;
  /** Props passed to the modal component */
  params: T;
  /** Modal configuration options (merged with defaults) */
  options: Required<ModalOptions>;
  /** Promise handlers for modal resolution */
  promise: {
    resolve: (value?: unknown) => void;
    reject: (reason?: unknown) => void;
  };
}

/**
 * Handle provided to modal components for controlling their lifecycle
 */
export interface ModalHandle<T = unknown> {
  /** Resolve the modal with an optional value */
  resolve: (value?: T) => void;
  /** Reject the modal with an optional reason */
  reject: (reason?: unknown) => void;
}

/**
 * Configurable modal API that applies default options
 */
export interface ConfigurableModalAPI {
  /** Show a modal with component and props, using default config */
  show: <TResult = unknown, TProps = unknown>(
    component: ComponentType<TProps>,
    props?: TProps,
    options?: ModalOptions
  ) => Promise<TResult>;
}

/**
 * Context value for modal management
 */
export interface ModalContextValue {
  /** Array of currently active modal instances */
  modals: ModalInstance<unknown>[];
  /** Function to show a modal directly without registration */
  showModal: <T = unknown>(
    component: ComponentType<T>,
    params?: T,
    options?: ModalOptions
  ) => Promise<unknown>;
  /** Function to close a modal */
  closeModal: (id: string, result?: unknown, isRejection?: boolean) => void;
}