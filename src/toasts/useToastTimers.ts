import { useRef, useCallback, useEffect } from 'react';

/**
 * Custom hook for managing toast timers
 * Provides proper cleanup and prevents memory leaks
 */
export function useToastTimers() {
  const timersRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());

  const createTimer = useCallback((
    id: string,
    callback: () => void,
    duration: number
  ): ReturnType<typeof setTimeout> => {
    // Clear any existing timer for this ID
    const existingTimer = timersRef.current.get(id);
    if (existingTimer) {
      clearTimeout(existingTimer);
    }

    // Create new timer
    const timer = setTimeout(callback, duration);
    timersRef.current.set(id, timer);

    return timer;
  }, []);

  const clearTimer = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
  }, []);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach(timer => clearTimeout(timer));
    timersRef.current.clear();
  }, []);

  // Cleanup all timers on unmount
  useEffect(() => {
    return () => {
      timersRef.current.forEach(timer => clearTimeout(timer));
      timersRef.current.clear();
    };
  }, []);

  return {
    createTimer,
    clearTimer,
    clearAllTimers,
  };
}