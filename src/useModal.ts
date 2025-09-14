import { useCallback, useMemo } from 'react';
import { useUIKitContext } from './Provider';
import { ModalRegistration, ModalAPI } from './types';

/**
 * Hook for registering and opening modals
 * @param registrations - Array of modal registrations
 * @returns Modal API with open function
 */
export function useModal(registrations: ModalRegistration[]): ModalAPI {
  const { openModal } = useUIKitContext();

  // Create a lookup map for registered modals
  const modalMap = useMemo(() => {
    const map = new Map<string, React.ComponentType<any>>();
    registrations.forEach(reg => {
      if (!reg.name || !reg.comp) {
        console.warn('Invalid modal registration:', reg);
        return;
      }

      if (map.has(reg.name)) {
        console.warn(`Modal "${reg.name}" is already registered and will be overwritten`);
      }

      map.set(reg.name, reg.comp);
    });
    return map;
  }, [registrations]);

  const open = useCallback(<TResult = unknown, TParams = Record<string, unknown>>(
    name: string,
    params?: TParams,
    options?: Record<string, unknown>
  ): Promise<TResult> => {
    const component = modalMap.get(name);
    if (!component) {
      return Promise.reject(new Error(`Modal "${name}" is not registered`));
    }

    return openModal(name, component, params, options) as Promise<TResult>;
  }, [modalMap, openModal]);

  return { open };
}