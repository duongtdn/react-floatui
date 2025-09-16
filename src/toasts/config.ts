import type { ToastOptions, ToastPosition, RequiredToastOptions } from './types';
import { normalizeAnimationConfig } from './animation';

/**
 * Simplified Toast Configuration System
 * Focused only on merging toast options with defaults
 */

/**
 * Default configuration values for toasts
 */
const TOAST_DEFAULTS = {
  position: 'topcenter' as const,
  duration: 5000,
  closable: true,
  queue: true,
  animation: undefined,
} as const;

/**
 * Base z-index for toast containers
 */
export const TOAST_BASE_Z_INDEX = 2000;

/**
 * Merges user-provided toast options with defaults
 * Pure function with proper animation normalization
 */
export function mergeToastOptions(options?: ToastOptions): RequiredToastOptions {
  const normalizedAnimation = normalizeAnimationConfig(options?.animation);

  return {
    position: options?.position ?? TOAST_DEFAULTS.position,
    duration: options?.duration ?? TOAST_DEFAULTS.duration,
    closable: options?.closable ?? TOAST_DEFAULTS.closable,
    queue: options?.queue ?? TOAST_DEFAULTS.queue,
    animation: normalizedAnimation,
  };
}

/**
 * Base styles for toast containers
 */
export const TOAST_CONTAINER_STYLES: React.CSSProperties = {
  position: 'fixed',
  pointerEvents: 'none',
  zIndex: TOAST_BASE_Z_INDEX,
  display: 'flex',
  flexDirection: 'column',
  gap: '8px',
  padding: '16px',
  boxSizing: 'border-box',
  maxWidth: '90vw',
  maxHeight: '90vh',
  overflow: 'hidden',
  // Enhanced transitions for smooth queue animations - this affects the container layout
  transition: 'all 400ms cubic-bezier(0.4, 0, 0.2, 1)',
  willChange: 'height, transform',
} as const;

/**
 * Creates toast container styles based on position
 */
export function createToastContainerStyles(position: ToastPosition): React.CSSProperties {
  const baseStyles = { ...TOAST_CONTAINER_STYLES };

  switch (position) {
    case 'center':
      return {
        ...baseStyles,
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        alignItems: 'center',
      };

    case 'topcenter':
      return {
        ...baseStyles,
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        alignItems: 'center',
      };

    case 'topleft':
      return {
        ...baseStyles,
        top: '20px',
        left: '20px',
        alignItems: 'flex-start',
      };

    case 'topright':
      return {
        ...baseStyles,
        top: '20px',
        right: '20px',
        alignItems: 'flex-end',
      };

    case 'bottomcenter':
      return {
        ...baseStyles,
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        alignItems: 'center',
        flexDirection: 'column-reverse',
      };

    case 'bottomleft':
      return {
        ...baseStyles,
        bottom: '20px',
        left: '20px',
        alignItems: 'flex-start',
        flexDirection: 'column-reverse',
      };

    case 'bottomright':
      return {
        ...baseStyles,
        bottom: '20px',
        right: '20px',
        alignItems: 'flex-end',
        flexDirection: 'column-reverse',
      };

    default:
      return baseStyles;
  }
}

/**
 * Toast item wrapper styles
 */
export const TOAST_ITEM_STYLES: React.CSSProperties = {
  pointerEvents: 'auto',
  position: 'relative',
  // No default transition - will be set by animation renderer
  willChange: 'transform, opacity',
} as const;