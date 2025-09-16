import { useMemo } from 'react';
import { ComponentType } from 'react';
import { useModalContext } from './modals';
import { ModalOptions, ConfigurableModalAPI } from './modals/types';

/**
 * Hook for showing modals with optional default configuration
 *
 * @param defaultConfig - Default options to apply to all modals shown via this hook
 *
 * @example
 * ```tsx
 * // Without defaults
 * const modal = useModal();
 * modal.show(ConfirmModal, { message: 'Are you sure?' });
 *
 * // With default configuration
 * const animatedModal = useModal({
 *   animation: { type: 'scale', duration: 300 },
 *   overlay: { opacity: 0.8 }
 * });
 * animatedModal.show(ConfirmModal, { message: 'Are you sure?' }); // uses default animation
 * animatedModal.show(InfoModal, { message: 'Info' }, { animation: { type: 'fade' } }); // overrides animation
 * ```
 */
export function useModal(defaultConfig?: ModalOptions): ConfigurableModalAPI {
  const { showModal } = useModalContext();

  const configurableAPI = useMemo<ConfigurableModalAPI>(() => ({
    show: <TResult = unknown, TProps = unknown>(
      component: ComponentType<TProps>,
      props?: TProps,
      options?: ModalOptions
    ): Promise<TResult> => {
      // Merge default config with per-call options (per-call takes precedence)
      const mergedOptions = defaultConfig
        ? { ...defaultConfig, ...options }
        : options;

      return showModal(component, props, mergedOptions) as Promise<TResult>;
    },
  }), [showModal, defaultConfig]);

  return configurableAPI;
}