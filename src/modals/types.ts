import { ComponentType } from 'react';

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
}

/**
 * Configuration for registering a modal component
 */
export interface ModalRegistration<T = any> {
  /** Unique name identifier for the modal */
  name: string;
  /** React component to render for this modal */
  comp: ComponentType<T>;
}

/**
 * Internal representation of a modal instance
 */
export interface ModalInstance<T = any> {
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
 * API provided by the useModal hook
 */
export interface ModalAPI {
  /** Open a registered modal and return a promise that resolves when the modal is closed */
  open: <TResult = unknown, TParams = any>(
    name: string,
    params?: TParams,
    options?: ModalOptions
  ) => Promise<TResult>;
}

/**
 * Context value for modal management
 */
export interface ModalContextValue {
  /** Array of currently active modal instances */
  modals: ModalInstance[];
  /** Function to open a new modal */
  openModal: <T = any>(
    name: string,
    component: ComponentType<T>,
    params?: T,
    options?: ModalOptions
  ) => Promise<unknown>;
  /** Function to close a modal */
  closeModal: (id: string, result?: unknown, isRejection?: boolean) => void;
}