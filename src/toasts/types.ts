import { ComponentType } from 'react';

/**
 * Toast position on screen
 */
export type ToastPosition =
  | 'center'
  | 'topcenter'
  | 'topleft'
  | 'topright'
  | 'bottomcenter'
  | 'bottomleft'
  | 'bottomright';

/**
 * Animation types for toast entry and exit
 */
export type ToastAnimationType = 'flyin' | 'fade' | 'scale';

/**
 * Direction for fly-in animations
 */
export type ToastAnimationDirection = 'top' | 'left' | 'right' | 'bottom';

/**
 * Animation lifecycle states
 */
export type ToastAnimationState = 'entering' | 'visible' | 'exiting';

/**
 * Configuration for toast animations
 */
export interface ToastAnimationConfig {
  /** Animation type @default undefined (no animation) */
  type?: ToastAnimationType;
  /** Direction for flyin animations @default 'top' */
  direction?: ToastAnimationDirection;
  /** Animation duration in milliseconds @default 300 */
  duration?: number;
}

/**
 * Complete animation configuration with entry and exit
 */
export interface ToastAnimationOptions {
  /** Entry animation configuration */
  entry?: ToastAnimationConfig;
  /** Exit animation configuration. Defaults to fade if entry animation is specified */
  exit?: ToastAnimationConfig;
}

/**
 * Configuration options for toast behavior and appearance
 */
export interface ToastOptions {
  /** Position where toast appears on screen @default 'topcenter' */
  position?: ToastPosition;
  /** Auto-dismiss duration in milliseconds. 0 means no auto-dismiss @default 5000 */
  duration?: number;
  /** Whether toast can be manually closed @default true */
  closable?: boolean;
  /** Whether to queue multiple toasts or replace @default true */
  queue?: boolean;
  /** Animation configuration for toast entry and exit */
  animation?: ToastAnimationOptions | ToastAnimationConfig;
}

/**
 * Required version of ToastOptions with proper animation handling
 */
export interface RequiredToastOptions {
  position: ToastPosition;
  duration: number;
  closable: boolean;
  queue: boolean;
  animation: ToastAnimationOptions | undefined;
}

/**
 * Props that every toast component receives
 */
export interface ToastComponentProps {
  /** Function to close this toast */
  onClose: () => void;
  /** Whether this toast can be manually closed */
  closable: boolean;
}

/**
 * Internal representation of a toast instance
 */
export interface ToastInstance {
  /** Unique identifier for this toast instance */
  id: string;
  /** React component to render */
  component: ComponentType<any>;
  /** Props passed to the toast component (includes onClose and closable) */
  props: ToastComponentProps & Record<string, unknown>;
  /** Toast configuration options (merged with defaults) */
  options: RequiredToastOptions;
  /** Timestamp when toast was created */
  createdAt: number;
  /** Auto-dismiss timer ID if applicable */
  timerId?: ReturnType<typeof setTimeout>;
  /** Current animation state */
  animationState: ToastAnimationState;
}

/**
 * Handle for controlling a toast instance
 */
export interface ToastHandle {
  /** Close the toast */
  close: () => void;
}

/**
 * Simple API for showing toasts without registration
 */
export interface ToastAPI {
  /** Show a toast with component and props */
  show: <TProps extends Record<string, unknown> = {}>(
    component: ComponentType<ToastComponentProps & TProps>,
    props?: TProps,
    options?: ToastOptions
  ) => ToastHandle;

  /** Close a specific toast by handle */
  close: (handle: ToastHandle) => void;

  /** Close all toasts */
  closeAll: () => void;
}

/**
 * Configurable toast API that applies default options
 */
export interface ConfigurableToastAPI {
  /** Show a toast with component and props, using default config */
  show: <TProps extends Record<string, unknown> = {}>(
    component: ComponentType<ToastComponentProps & TProps>,
    props?: TProps,
    options?: ToastOptions
  ) => ToastHandle;

  /** Close a specific toast by handle */
  close: (handle: ToastHandle) => void;

  /** Close all toasts */
  closeAll: () => void;
}

/**
 * Context value for toast management
 */
export interface ToastContextValue {
  /** Array of currently active toast instances */
  toasts: ToastInstance[];
  /** Toast API for showing/closing toasts */
  api: ToastAPI;
}