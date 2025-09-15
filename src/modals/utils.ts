/**
 * Utility functions for modal system
 */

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