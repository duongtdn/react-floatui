import { useCallback, useMemo } from 'react';
import { useModalContext } from './modals';
import { ModalRegistration, ModalAPI, ModalOptions } from './modals/types';

/**
 * Hook for registering and opening modals
 * @param registrations - Array of modal registrations
 * @returns Modal API with open function
 */
export function useModal(registrations: ModalRegistration[]): ModalAPI {
  const { openModal } = useModalContext();

  // Create a lookup map for registered modals
  const modalMap = useMemo(() => {
    const map = new Map<string, React.ComponentType<unknown>>();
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

  const open = useCallback(<TResult = unknown, TParams = unknown>(
    name: string,
    params?: TParams,
    options?: ModalOptions
  ): Promise<TResult> => {
    const component = modalMap.get(name);
    if (!component) {
      return Promise.reject(new Error(`Modal "${name}" is not registered`));
    }

    return openModal(name, component, params, options) as Promise<TResult>;
  }, [modalMap, openModal]);

  return { open };
}