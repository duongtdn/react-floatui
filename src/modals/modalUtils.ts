import { ModalOptions, ModalOverlayConfig } from './types';

/**
 * Generates a unique identifier for modal instances
 * Uses crypto.randomUUID when available, falls back to timestamp + random string
 */
export function generateModalId(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `modal-${crypto.randomUUID()}`;
  }

  // Fallback for environments without crypto.randomUUID
  const timestamp = Date.now().toString(36);
  const randomStr = Math.random().toString(36).substring(2, 15);
  return `modal-${timestamp}-${randomStr}`;
}

/**
 * Default z-index for modal containers
 */
export const MODAL_BASE_Z_INDEX = 1000;

/**
 * Default overlay opacity
 */
export const DEFAULT_OVERLAY_OPACITY = 0.5;

/**
 * Default overlay color
 */
export const DEFAULT_OVERLAY_COLOR = '0, 0, 0';

/**
 * Default modal options
 */
export const DEFAULT_MODAL_OPTIONS: Required<ModalOptions> = {
  blurBackground: 0,
  overlay: true,
  preventScroll: true,
  closeOnClickOutside: false,
  closeOnEsc: false,
} as const;

/**
 * Modal container styles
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
  const { overlay } = options;

  if (overlay === false) {
    return {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: MODAL_BASE_Z_INDEX + stackIndex,
      pointerEvents: 'none',
    } as const;
  }

  const overlayConfig: ModalOverlayConfig = overlay === true
    ? { color: DEFAULT_OVERLAY_COLOR, opacity: DEFAULT_OVERLAY_OPACITY }
    : { color: DEFAULT_OVERLAY_COLOR, opacity: DEFAULT_OVERLAY_OPACITY, ...overlay };

  const backgroundColor = overlayConfig.color?.includes(',')
    ? `rgba(${overlayConfig.color}, ${overlayConfig.opacity})`
    : `${overlayConfig.color}${Math.round((overlayConfig.opacity || DEFAULT_OVERLAY_OPACITY) * 255).toString(16).padStart(2, '0')}`;

  return {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: MODAL_BASE_Z_INDEX + stackIndex,
  } as const;
}

/**
 * Applies blur background effect
 */
export function applyBlurBackground(blurAmount: number): void {
  if (blurAmount <= 0) return;

  const rootElement = document.querySelector('#root') || document.body.children[0];
  if (rootElement && rootElement !== document.body) {
    (rootElement as HTMLElement).style.filter = `blur(${blurAmount}px)`;
    (rootElement as HTMLElement).style.transition = 'filter 0.2s ease-out';
  }
}

/**
 * Removes blur background effect
 */
export function removeBlurBackground(): void {
  const rootElement = document.querySelector('#root') || document.body.children[0];
  if (rootElement && rootElement !== document.body) {
    (rootElement as HTMLElement).style.filter = '';
    (rootElement as HTMLElement).style.transition = '';
  }
}

/**
 * Prevents body scroll
 */
export function preventBodyScroll(): void {
  const body = document.body;
  const scrollY = window.scrollY;

  body.style.position = 'fixed';
  body.style.top = `-${scrollY}px`;
  body.style.width = '100%';
  body.style.overflow = 'hidden';
}

/**
 * Restores body scroll
 */
export function restoreBodyScroll(): void {
  const body = document.body;
  const scrollY = parseInt(body.style.top || '0') * -1;

  body.style.position = '';
  body.style.top = '';
  body.style.width = '';
  body.style.overflow = '';

  if (scrollY) {
    window.scrollTo(0, scrollY);
  }
}