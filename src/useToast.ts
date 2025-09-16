import { useMemo } from 'react';
import { useToastContext } from './toasts';
import type { ToastOptions, ConfigurableToastAPI } from './toasts/types';

/**
 * Hook to access the toast API with optional default configuration
 *
 * @param defaultConfig - Default options to apply to all toasts shown via this hook
 *
 * @example
 * ```tsx
 * // Without defaults (same as before)
 * const toast = useToast();
 * toast.show(SuccessToast, { message: 'Success!' });
 *
 * // With default position
 * const topRightToast = useToast({ position: 'topright' });
 * topRightToast.show(SuccessToast, { message: 'Success!' }); // shows at topright
 * topRightToast.show(ErrorToast, { message: 'Error!' }, { position: 'topleft' }); // overrides to topleft
 *
 * // With multiple defaults
 * const customToast = useToast({
 *   position: 'bottomright',
 *   duration: 3000,
 *   closable: false
 * });
 * ```
 */
export function useToast(defaultConfig?: ToastOptions): ConfigurableToastAPI {
  const { api } = useToastContext();

  const configurableAPI = useMemo<ConfigurableToastAPI>(() => ({
    show: (component, props, options) => {
      // Merge default config with per-call options (per-call takes precedence)
      const mergedOptions = defaultConfig
        ? { ...defaultConfig, ...options }
        : options;

      return api.show(component, props, mergedOptions);
    },

    close: api.close,
    closeAll: api.closeAll,
  }), [api, defaultConfig]);

  return configurableAPI;
}