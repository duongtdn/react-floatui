import type { ModalOptions, ModalOverlayConfig } from './types';
import { MODAL_DEFAULTS, OVERLAY_DEFAULTS, MODAL_BASE_Z_INDEX } from './constants';
import { DEFAULT_ANIMATION_CONFIG } from './animation';

/**
 * Configuration utilities - handles option merging and style generation
 */

/**
 * Default modal options with proper typing
 */
export const DEFAULT_MODAL_OPTIONS: Required<ModalOptions> = {
  blurBackground: MODAL_DEFAULTS.BLUR_BACKGROUND,
  overlay: MODAL_DEFAULTS.OVERLAY_ENABLED,
  preventScroll: MODAL_DEFAULTS.PREVENT_SCROLL,
  closeOnClickOutside: MODAL_DEFAULTS.CLOSE_ON_CLICK_OUTSIDE,
  closeOnEsc: MODAL_DEFAULTS.CLOSE_ON_ESC,
  animation: DEFAULT_ANIMATION_CONFIG,
} as const;

/**
 * Modal container base styles
 */
export const MODAL_CONTAINER_STYLES: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: MODAL_BASE_Z_INDEX,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
} as const;

/**
 * Merges user options with defaults
 */
export function mergeModalOptions(options?: ModalOptions): Required<ModalOptions> {
  return {
    ...DEFAULT_MODAL_OPTIONS,
    ...options,
  };
}

/**
 * Creates overlay styles based on options and stack index
 */
export function createModalOverlayStyles(
  stackIndex: number,
  options: Required<ModalOptions>
): React.CSSProperties {
  const baseStyles: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: MODAL_BASE_Z_INDEX + stackIndex,
  };

  if (options.overlay === false) {
    return {
      ...baseStyles,
      pointerEvents: 'none',
    };
  }

  const overlayConfig = resolveOverlayConfig(options.overlay);
  const backgroundColor = createBackgroundColor(overlayConfig);

  return {
    ...baseStyles,
    backgroundColor,
  };
}

/**
 * Resolves overlay configuration from boolean or object
 */
function resolveOverlayConfig(overlay: boolean | ModalOverlayConfig): ModalOverlayConfig {
  if (overlay === true) {
    return {
      color: OVERLAY_DEFAULTS.COLOR,
      opacity: OVERLAY_DEFAULTS.OPACITY,
    };
  }

  return {
    color: OVERLAY_DEFAULTS.COLOR,
    opacity: OVERLAY_DEFAULTS.OPACITY,
    ...overlay,
  };
}

/**
 * Creates background color string from overlay configuration
 */
function createBackgroundColor(config: ModalOverlayConfig): string {
  const { color, opacity } = config;

  if (color?.includes(',')) {
    return `rgba(${color}, ${opacity})`;
  }

  const opacityHex = Math.round((opacity || OVERLAY_DEFAULTS.OPACITY) * 255)
    .toString(16)
    .padStart(2, '0');

  return `${color}${opacityHex}`;
}