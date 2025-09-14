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
 * Modal overlay styles factory
 */
export function createModalOverlayStyles(stackIndex: number): React.CSSProperties {
  return {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: `rgba(0, 0, 0, ${DEFAULT_OVERLAY_OPACITY})`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: MODAL_BASE_Z_INDEX + stackIndex,
  } as const;
}