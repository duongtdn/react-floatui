import type { AnimationConfig, AnimationType, FloatDirection } from './types';
import { ANIMATION_DEFAULTS, ANIMATION_TYPES, FLOAT_DIRECTIONS } from './constants';

/**
 * Animation utilities - handles keyframe generation and animation styles
 */

/**
 * Default animation configuration
 */
export const DEFAULT_ANIMATION_CONFIG: AnimationConfig = {
  type: ANIMATION_TYPES.FADE as AnimationType,
  duration: ANIMATION_DEFAULTS.DURATION,
} as const;

/**
 * Merges animation configuration with defaults
 */
export function mergeAnimationConfig(config?: AnimationConfig): AnimationConfig {
  if (!config) {
    return DEFAULT_ANIMATION_CONFIG;
  }

  const baseDefaults = { duration: ANIMATION_DEFAULTS.DURATION };
  const typeSpecificDefaults = config.type === ANIMATION_TYPES.FLOAT
    ? { direction: FLOAT_DIRECTIONS.UP as FloatDirection }
    : {};

  return { ...baseDefaults, ...typeSpecificDefaults, ...config };
}

/**
 * Animation keyframe generators
 */
const KeyframeGenerators = {
  fade: () => `
    @keyframes modalFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes modalFadeOut {
      from { opacity: 1; }
      to { opacity: 0; }
    }
  `,

  float: (direction: FloatDirection) => {
    const translateValue = direction === FLOAT_DIRECTIONS.UP
      ? ANIMATION_DEFAULTS.FLOAT_DISTANCE
      : `-${ANIMATION_DEFAULTS.FLOAT_DISTANCE}`;
    const suffix = direction === FLOAT_DIRECTIONS.UP ? 'Up' : 'Down';

    return `
      @keyframes modalFloat${suffix}In {
        from {
          opacity: 0;
          transform: translateY(${translateValue});
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      @keyframes modalFloat${suffix}Out {
        from {
          opacity: 1;
          transform: translateY(0);
        }
        to {
          opacity: 0;
          transform: translateY(${translateValue});
        }
      }
    `;
  },

  scale: () => `
    @keyframes modalScaleIn {
      from {
        opacity: 0;
        transform: scale(${ANIMATION_DEFAULTS.SCALE_FACTOR});
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
    @keyframes modalScaleOut {
      from {
        opacity: 1;
        transform: scale(1);
      }
      to {
        opacity: 0;
        transform: scale(${ANIMATION_DEFAULTS.SCALE_FACTOR});
      }
    }
  `,
};

/**
 * Injects animation keyframes into the document head
 */
export function ensureAnimationKeyframes(config: AnimationConfig): void {
  const styleId = config.type === ANIMATION_TYPES.FLOAT
    ? `modal-animation-${config.type}-${config.direction || FLOAT_DIRECTIONS.UP}`
    : `modal-animation-${config.type}`;

  if (document.getElementById(styleId)) {
    return;
  }

  const keyframes = generateKeyframes(config);
  if (!keyframes) return;

  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = keyframes;
  document.head.appendChild(style);
}

/**
 * Generates keyframes based on animation configuration
 */
function generateKeyframes(config: AnimationConfig): string | null {
  switch (config.type) {
    case ANIMATION_TYPES.FADE:
      return KeyframeGenerators.fade();
    case ANIMATION_TYPES.FLOAT:
      return KeyframeGenerators.float(config.direction || FLOAT_DIRECTIONS.UP as FloatDirection);
    case ANIMATION_TYPES.SCALE:
      return KeyframeGenerators.scale();
    default:
      console.warn(`Unknown animation type: ${(config as any).type}`);
      return null;
  }
}

/**
 * Creates animation styles for modal content
 */
export function createAnimationStyles(
  config: AnimationConfig,
  animationState: 'entering' | 'visible' | 'exiting'
): React.CSSProperties {
  if (animationState === 'visible') {
    return {};
  }

  const mergedConfig = mergeAnimationConfig(config);
  const animationName = buildAnimationName(config, animationState === 'entering');

  return {
    animation: `${animationName} ${mergedConfig.duration}ms ease-out both`,
  };
}

/**
 * Builds the animation name based on type and direction
 */
function buildAnimationName(config: AnimationConfig, isEntering: boolean): string {
  const inOutSuffix = isEntering ? 'In' : 'Out';

  if (config.type === ANIMATION_TYPES.FLOAT) {
    const direction = config.direction || FLOAT_DIRECTIONS.UP;
    const directionSuffix = direction === FLOAT_DIRECTIONS.UP ? 'Up' : 'Down';
    return `modalFloat${directionSuffix}${inOutSuffix}`;
  }

  const typeName = config.type.charAt(0).toUpperCase() + config.type.slice(1);
  return `modal${typeName}${inOutSuffix}`;
}