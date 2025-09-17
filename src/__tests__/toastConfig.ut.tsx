import { mergeToastOptions, createToastContainerStyles } from '../toasts/config';
import type { ToastOptions } from '../toasts/types';
import { FloatUIProvider } from '../Provider';

describe('Toast Config', () => {
  describe('mergeToastOptions', () => {
    it('should return defaults when no options provided', () => {
      const result = mergeToastOptions();

      expect(result).toEqual({
        position: 'topcenter',
        duration: 5000,
        closable: true,
        queue: true,
      });
    });

    it('should merge user options with defaults', () => {
      const options: ToastOptions = {
        position: 'bottomright',
        duration: 3000,
      };

      const result = mergeToastOptions(options);

      expect(result).toEqual({
        position: 'bottomright',
        duration: 3000,
        closable: true,
        queue: true,
      });
    });

    it('should override all defaults when all options provided', () => {
      const options: ToastOptions = {
        position: 'center',
        duration: 0,
        closable: false,
        queue: false,
      };

      const result = mergeToastOptions(options);

      expect(result).toEqual({
        position: 'center',
        duration: 0,
        closable: false,
        queue: false,
      });
    });
  });

  describe('createToastContainerStyles', () => {
    it('should create styles for center position', () => {
      const styles = createToastContainerStyles('center');

      expect(styles.position).toBe('fixed');
      expect(styles.top).toBe('50%');
      expect(styles.left).toBe('50%');
      expect(styles.transform).toBe('translate(-50%, -50%)');
    });

    it('should create styles for topcenter position', () => {
      const styles = createToastContainerStyles('topcenter');

      expect(styles.position).toBe('fixed');
      expect(styles.top).toBe('20px');
      expect(styles.left).toBe('50%');
      expect(styles.transform).toBe('translateX(-50%)');
    });

    it('should create styles for bottomright position', () => {
      const styles = createToastContainerStyles('bottomright');

      expect(styles.position).toBe('fixed');
      expect(styles.bottom).toBe('20px');
      expect(styles.right).toBe('20px');
      expect(styles.flexDirection).toBe('column-reverse');
    });
  });
});

<FloatUIProvider>
  <div>Test Content</div>
</FloatUIProvider>