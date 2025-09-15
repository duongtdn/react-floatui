/**
 * Modal system constants
 * Centralized configuration values to improve maintainability
 */

/** Default z-index for modal containers */
export const MODAL_BASE_Z_INDEX = 1000;

/** Default overlay styling */
export const OVERLAY_DEFAULTS = {
  OPACITY: 0.5,
  COLOR: '0, 0, 0',
} as const;

/** Animation configuration defaults */
export const ANIMATION_DEFAULTS = {
  DURATION: 200,
  FLOAT_DISTANCE: '20px',
  SCALE_FACTOR: 0.9,
} as const;

/** Modal configuration defaults */
export const MODAL_DEFAULTS = {
  BLUR_BACKGROUND: 0,
  OVERLAY_ENABLED: true,
  PREVENT_SCROLL: true,
  CLOSE_ON_CLICK_OUTSIDE: false,
  CLOSE_ON_ESC: false,
} as const;

/** Animation type constants */
export const ANIMATION_TYPES = {
  FADE: 'fade',
  FLOAT: 'float',
  SCALE: 'scale',
} as const;

/** Float direction constants */
export const FLOAT_DIRECTIONS = {
  UP: 'up',
  DOWN: 'down',
} as const;

/** CSS transition settings */
export const TRANSITIONS = {
  FILTER: 'filter 0.2s ease-out',
} as const;

/** DOM selectors for common elements */
export const SELECTORS = {
  ROOT: '#root',
} as const;