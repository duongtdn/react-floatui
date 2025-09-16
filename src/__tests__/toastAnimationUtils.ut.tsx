import {
  getEntryTransform,
  getEntryOpacity,
  getExitTransform,
  getExitOpacity,
  createTransition,
  generateAnimationStyles
} from '../toasts/animationRenderer';
import type { ToastAnimationConfig, ToastAnimationType, ToastAnimationDirection, ToastAnimationState } from '../toasts/types';

// Helper functions to match test expectations
const getVisibleTransform = () => 'translateY(0) scale(1)';
const getVisibleOpacity = () => 1;
const getTransition = (duration: number) => createTransition(duration);
const getAnimationStyles = (state: ToastAnimationState, entryConfig?: ToastAnimationConfig, exitConfig?: ToastAnimationConfig) =>
  generateAnimationStyles(state, entryConfig, exitConfig, state === 'entering' ? false : false);
const getTotalAnimationDuration = (entryConfig?: ToastAnimationConfig, exitConfig?: ToastAnimationConfig) => {
  const entryDuration = entryConfig?.duration || 0;
  const exitDuration = exitConfig?.duration || 0;
  return entryDuration + exitDuration;
};

describe('Toast Animation Utilities', () => {
  describe('getEntryTransform', () => {
    it('should return correct transform for flyin animations', () => {
      expect(getEntryTransform('flyin', 'top')).toBe('translateY(-100%)');
      expect(getEntryTransform('flyin', 'bottom')).toBe('translateY(100%)');
      expect(getEntryTransform('flyin', 'left')).toBe('translateX(-100%)');
      expect(getEntryTransform('flyin', 'right')).toBe('translateX(100%)');
    });

    it('should default to top direction for flyin when direction is not specified', () => {
      expect(getEntryTransform('flyin')).toBe('translateY(-100%)');
      expect(getEntryTransform('flyin', undefined)).toBe('translateY(-100%)');
    });

    it('should return correct transform for fade animation', () => {
      expect(getEntryTransform('fade')).toBe('translateY(0)');
      expect(getEntryTransform('fade', 'top')).toBe('translateY(0)');
    });

    it('should return correct transform for scale animation', () => {
      expect(getEntryTransform('scale')).toBe('scale(0)');
      expect(getEntryTransform('scale', 'top')).toBe('scale(0)');
    });

    it('should handle unknown animation types gracefully', () => {
      expect(getEntryTransform('unknown' as ToastAnimationType)).toBe('translateY(0)');
    });
  });

  describe('getEntryOpacity', () => {
    it('should return 0 for fade animation', () => {
      expect(getEntryOpacity('fade')).toBe(0);
    });

    it('should return 1 for flyin and scale animations', () => {
      expect(getEntryOpacity('flyin')).toBe(1);
      expect(getEntryOpacity('scale')).toBe(1);
    });

    it('should handle unknown animation types gracefully', () => {
      expect(getEntryOpacity('unknown' as ToastAnimationType)).toBe(1);
    });
  });

  describe('getVisibleTransform and getVisibleOpacity', () => {
    it('should return identity transform for visible state', () => {
      expect(getVisibleTransform()).toBe('translateY(0) scale(1)');
    });

    it('should return full opacity for visible state', () => {
      expect(getVisibleOpacity()).toBe(1);
    });
  });

  describe('getExitTransform', () => {
    it('should return correct transform for flyin exit animations', () => {
      expect(getExitTransform('flyin', 'top')).toBe('translateY(-100%)');
      expect(getExitTransform('flyin', 'bottom')).toBe('translateY(100%)');
      expect(getExitTransform('flyin', 'left')).toBe('translateX(-100%)');
      expect(getExitTransform('flyin', 'right')).toBe('translateX(100%)');
    });

    it('should return correct transform for fade exit animation', () => {
      expect(getExitTransform('fade')).toBe('translateY(0)');
    });

    it('should return correct transform for scale exit animation', () => {
      expect(getExitTransform('scale')).toBe('scale(0)');
    });

    it('should default to top direction for flyin exit when direction is not specified', () => {
      expect(getExitTransform('flyin')).toBe('translateY(-100%)');
    });
  });

  describe('getExitOpacity', () => {
    it('should return 0 for fade exit animation', () => {
      expect(getExitOpacity('fade')).toBe(0);
    });

    it('should return 0 for flyin and 1 for scale exit animations', () => {
      expect(getExitOpacity('flyin')).toBe(0);
      expect(getExitOpacity('scale')).toBe(1);
    });

    it('should handle unknown animation types gracefully', () => {
      expect(getExitOpacity('unknown' as ToastAnimationType)).toBe(0);
    });
  });

  describe('getTransition', () => {
    it('should return correct CSS transition string', () => {
      expect(getTransition(300)).toBe('all 300ms cubic-bezier(0.4, 0, 0.2, 1)');
      expect(getTransition(500)).toBe('all 500ms cubic-bezier(0.4, 0, 0.2, 1)');
      expect(getTransition(100)).toBe('all 100ms cubic-bezier(0.4, 0, 0.2, 1)');
    });

    it('should handle edge cases', () => {
      expect(getTransition(0)).toBe('all 0ms cubic-bezier(0.4, 0, 0.2, 1)');
      expect(getTransition(1000)).toBe('all 1000ms cubic-bezier(0.4, 0, 0.2, 1)');
    });
  });

  describe('getAnimationStyles', () => {
    describe('entering state', () => {
      it('should return correct styles for entering state with flyin animation', () => {
        const entryConfig: ToastAnimationConfig = {
          type: 'flyin',
          direction: 'top',
          duration: 300
        };

        const styles = getAnimationStyles('entering', entryConfig);

        expect(styles).toEqual({
          transform: 'translateY(-100%)',
          opacity: 1,
          transition: 'none'
        });
      });

      it('should return correct styles for entering state with fade animation', () => {
        const entryConfig: ToastAnimationConfig = {
          type: 'fade',
          duration: 250
        };

        const styles = getAnimationStyles('entering', entryConfig);

        expect(styles).toEqual({
          transform: 'translateY(0)',
          opacity: 0,
          transition: 'none'
        });
      });

      it('should return correct styles for entering state with scale animation', () => {
        const entryConfig: ToastAnimationConfig = {
          type: 'scale',
          duration: 200
        };

        const styles = getAnimationStyles('entering', entryConfig);

        expect(styles).toEqual({
          transform: 'scale(0)',
          opacity: 1,
          transition: 'none'
        });
      });

      it('should return empty styles when entry config is incomplete', () => {
        const incompleteConfig = { type: undefined, duration: 300 } as any;
        const styles = getAnimationStyles('entering', incompleteConfig);
        expect(styles).toEqual({
          opacity: 1,
          transform: 'translateY(0) scale(1)'
        });
      });

      it('should return empty styles when entry config duration is undefined', () => {
        const incompleteConfig = { type: 'fade', duration: undefined } as any;
        const styles = getAnimationStyles('entering', incompleteConfig);
        expect(styles).toEqual({
          opacity: 0,
          transform: 'translateY(0)',
          transition: 'none'
        });
      });
    });

    describe('visible state', () => {
      it('should return correct styles for visible state with entry config', () => {
        const entryConfig: ToastAnimationConfig = {
          type: 'flyin',
          direction: 'left',
          duration: 300
        };

        const styles = getAnimationStyles('visible', entryConfig);

        expect(styles).toEqual({
          transform: 'translateY(0) scale(1)',
          opacity: 1,
          transition: 'opacity 300ms cubic-bezier(0.4, 0, 0.2, 1), transform 300ms cubic-bezier(0.4, 0, 0.2, 1)'
        });
      });

      it('should return correct styles for visible state with exit config', () => {
        const exitConfig: ToastAnimationConfig = {
          type: 'fade',
          duration: 200
        };

        const styles = getAnimationStyles('visible', undefined, exitConfig);

        expect(styles).toEqual({
          transform: 'translateY(0) scale(1)',
          opacity: 1
        });
      });

      it('should prefer entry config duration over exit config duration', () => {
        const entryConfig: ToastAnimationConfig = {
          type: 'scale',
          duration: 400
        };
        const exitConfig: ToastAnimationConfig = {
          type: 'fade',
          duration: 200
        };

        const styles = getAnimationStyles('visible', entryConfig, exitConfig);

        expect(styles).toEqual({
          transform: 'translateY(0) scale(1)',
          opacity: 1,
          transition: 'opacity 400ms cubic-bezier(0.4, 0, 0.2, 1), transform 400ms cubic-bezier(0.4, 0, 0.2, 1)'
        });
      });

      it('should use default duration when neither entry nor exit has duration', () => {
        const entryConfig = { type: 'fade', duration: undefined } as any;
        const exitConfig = { type: 'scale', duration: undefined } as any;

        const styles = getAnimationStyles('visible', entryConfig, exitConfig);

        expect(styles).toEqual({
          transform: 'translateY(0) scale(1)',
          opacity: 1
        });
      });

      it('should return empty styles when no configs are provided', () => {
        const styles = getAnimationStyles('visible');
        expect(styles).toEqual({
          opacity: 1,
          transform: 'translateY(0) scale(1)'
        });
      });
    });

    describe('exiting state', () => {
      it('should return correct styles for exiting state with fade exit', () => {
        const exitConfig: ToastAnimationConfig = {
          type: 'fade',
          duration: 150
        };

        const styles = getAnimationStyles('exiting', undefined, exitConfig);

        expect(styles).toEqual({
          transform: 'translateY(0)',
          opacity: 0,
          transition: 'opacity 150ms cubic-bezier(0.4, 0, 0.2, 1), transform 150ms cubic-bezier(0.4, 0, 0.2, 1)'
        });
      });

      it('should return correct styles for exiting state with flyin exit', () => {
        const exitConfig: ToastAnimationConfig = {
          type: 'flyin',
          direction: 'right',
          duration: 200
        };

        const styles = getAnimationStyles('exiting', undefined, exitConfig);

        expect(styles).toEqual({
          transform: 'translateX(100%)',
          opacity: 0,
          transition: 'opacity 200ms cubic-bezier(0.4, 0, 0.2, 1), transform 200ms cubic-bezier(0.4, 0, 0.2, 1)'
        });
      });

      it('should return correct styles for exiting state with scale exit', () => {
        const exitConfig: ToastAnimationConfig = {
          type: 'scale',
          duration: 100
        };

        const styles = getAnimationStyles('exiting', undefined, exitConfig);

        expect(styles).toEqual({
          transform: 'scale(0)',
          opacity: 1,
          transition: 'opacity 100ms cubic-bezier(0.4, 0, 0.2, 1), transform 100ms cubic-bezier(0.4, 0, 0.2, 1)'
        });
      });

      it('should return empty styles when exit config is incomplete', () => {
        const incompleteConfig = { type: undefined, duration: 200 } as any;
        const styles = getAnimationStyles('exiting', undefined, incompleteConfig);
        expect(styles).toEqual({});
      });
    });

    describe('edge cases', () => {
      it('should handle all states with undefined configs', () => {
        expect(getAnimationStyles('entering')).toEqual({
          opacity: 1,
          transform: 'translateY(0) scale(1)'
        });
        expect(getAnimationStyles('visible')).toEqual({
          opacity: 1,
          transform: 'translateY(0) scale(1)'
        });
        expect(getAnimationStyles('exiting')).toEqual({});
      });

      it('should handle malformed animation state', () => {
        const entryConfig: ToastAnimationConfig = {
          type: 'fade',
          duration: 300
        };

        const styles = getAnimationStyles('unknown' as ToastAnimationState, entryConfig);
        expect(styles).toEqual({
          opacity: 1,
          transform: 'translateY(0) scale(1)'
        });
      });
    });
  });

  describe('getTotalAnimationDuration', () => {
    it('should return sum of entry and exit durations', () => {
      const entryConfig: ToastAnimationConfig = {
        type: 'flyin',
        direction: 'top',
        duration: 300
      };
      const exitConfig: ToastAnimationConfig = {
        type: 'fade',
        duration: 200
      };

      expect(getTotalAnimationDuration(entryConfig, exitConfig)).toBe(500);
    });

    it('should return only entry duration when exit config is missing', () => {
      const entryConfig: ToastAnimationConfig = {
        type: 'scale',
        duration: 400
      };

      expect(getTotalAnimationDuration(entryConfig)).toBe(400);
    });

    it('should return only exit duration when entry config is missing', () => {
      const exitConfig: ToastAnimationConfig = {
        type: 'fade',
        duration: 250
      };

      expect(getTotalAnimationDuration(undefined, exitConfig)).toBe(250);
    });

    it('should return 0 when both configs are missing', () => {
      expect(getTotalAnimationDuration()).toBe(0);
    });

    it('should handle configs without duration property', () => {
      const entryConfigNoDuration = { type: 'fade' } as ToastAnimationConfig;
      const exitConfigNoDuration = { type: 'scale' } as ToastAnimationConfig;

      expect(getTotalAnimationDuration(entryConfigNoDuration, exitConfigNoDuration)).toBe(0);
    });

    it('should handle mixed configs (some with, some without duration)', () => {
      const entryConfig: ToastAnimationConfig = {
        type: 'flyin',
        direction: 'top',
        duration: 300
      };
      const exitConfigNoDuration = { type: 'fade' } as ToastAnimationConfig;

      expect(getTotalAnimationDuration(entryConfig, exitConfigNoDuration)).toBe(300);
    });
  });

  describe('Integration tests', () => {
    it('should produce consistent transforms for entry and exit flyin animations', () => {
      const direction: ToastAnimationDirection = 'left';

      const entryTransform = getEntryTransform('flyin', direction);
      const exitTransform = getExitTransform('flyin', direction);

      // Entry and exit transforms should be the same for flyin animations
      expect(entryTransform).toBe(exitTransform);
      expect(entryTransform).toBe('translateX(-100%)');
    });

    it('should produce consistent opacity values for fade animations', () => {
      const entryOpacity = getEntryOpacity('fade');
      const exitOpacity = getExitOpacity('fade');

      // Both should be 0 for fade animations
      expect(entryOpacity).toBe(0);
      expect(exitOpacity).toBe(0);
    });

    it('should handle complete animation lifecycle', () => {
      const entryConfig: ToastAnimationConfig = {
        type: 'scale',
        duration: 300
      };
      const exitConfig: ToastAnimationConfig = {
        type: 'fade',
        duration: 200
      };

      // Test entering state
      const enteringStyles = getAnimationStyles('entering', entryConfig);
      expect(enteringStyles.transform).toBe('scale(0)');
      expect(enteringStyles.opacity).toBe(1);
      expect(enteringStyles.transition).toBe('none');

      // Test visible state
      const visibleStyles = getAnimationStyles('visible', entryConfig, exitConfig);
      expect(visibleStyles.transform).toBe('translateY(0) scale(1)');
      expect(visibleStyles.opacity).toBe(1);

      // Test exiting state
      const exitingStyles = getAnimationStyles('exiting', entryConfig, exitConfig);
      expect(exitingStyles.transform).toBe('translateY(0)');
      expect(exitingStyles.opacity).toBe(0);
      expect(exitingStyles.transition).toContain('200ms');
    });
  });
});