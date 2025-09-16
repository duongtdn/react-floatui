/**
 * Toast utility functions
 */

let toastIdCounter = 0;

/**
 * Generates a unique ID for toast instances
 */
export function generateToastId(): string {
  return `toast-${++toastIdCounter}-${Date.now()}`;
}